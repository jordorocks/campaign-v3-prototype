import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { serve } from '@hono/node-server';
import { CampaignOrchestrator } from './agents/campaign-orchestrator.js';
import { getVenueData, getInsight, getTemplate, searchTemplates, insights, templates } from './mock-data/index.js';

const app = new Hono();

// Middleware
app.use('*', logger());
app.use('*', cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));

// Health check
app.get('/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString() }));

// ============================================
// Mock Data Endpoints (for frontend to fetch)
// ============================================

// Get all insights
app.get('/api/insights', (c) => {
  return c.json({
    success: true,
    data: insights.map(i => ({
      id: i.id,
      name: i.name,
      description: i.description,
      type: i.type,
      campaignType: i.campaignType,
      timing: i.timing,
      tags: i.tags,
    })),
  });
});

// Get single insight
app.get('/api/insights/:id', (c) => {
  const id = c.req.param('id');
  const insight = getInsight(id);
  return c.json({ success: true, data: insight });
});

// Get all templates
app.get('/api/templates', (c) => {
  return c.json({
    success: true,
    data: templates.map(t => ({
      id: t.id,
      name: t.name,
      description: t.description,
      imageUrl: t.imageUrl,
      tags: t.tags,
      category: t.category,
    })),
  });
});

// Search templates
app.get('/api/templates/search', (c) => {
  const query = c.req.query('q') || '';
  const results = searchTemplates(query);
  return c.json({
    success: true,
    data: results.map(t => ({
      id: t.id,
      name: t.name,
      description: t.description,
      tags: t.tags,
      category: t.category,
    })),
  });
});

// Get single template
app.get('/api/templates/:id', (c) => {
  const id = c.req.param('id');
  const template = getTemplate(id);
  return c.json({ success: true, data: template });
});

// Get venue data
app.get('/api/venues/:id', (c) => {
  const id = c.req.param('id');
  const venueData = getVenueData(id);
  return c.json({ success: true, data: venueData });
});

// ============================================
// Agent Endpoints (real Anthropic API calls)
// ============================================

// Create campaign using AI agent
app.post('/api/agent/create-campaign', async (c) => {
  const apiKey = c.req.header('X-Anthropic-Key') || process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return c.json({
      success: false,
      error: 'Anthropic API key required. Set X-Anthropic-Key header or ANTHROPIC_API_KEY env var.'
    }, 401);
  }

  try {
    const body = await c.req.json();
    const { insightId, venueId = 'autumn-orchard' } = body;

    if (!insightId) {
      return c.json({ success: false, error: 'insightId is required' }, 400);
    }

    const orchestrator = new CampaignOrchestrator(apiKey);
    const result = await orchestrator.createCampaign(insightId, venueId);

    return c.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return c.json({ success: false, error: message }, 500);
  }
});

// Apply brand using AI agent
app.post('/api/agent/apply-brand', async (c) => {
  const apiKey = c.req.header('X-Anthropic-Key') || process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return c.json({
      success: false,
      error: 'Anthropic API key required. Set X-Anthropic-Key header or ANTHROPIC_API_KEY env var.'
    }, 401);
  }

  try {
    const body = await c.req.json();
    const { templateId, venueId = 'autumn-orchard' } = body;

    if (!templateId) {
      return c.json({ success: false, error: 'templateId is required' }, 400);
    }

    const orchestrator = new CampaignOrchestrator(apiKey);
    const result = await orchestrator.applyBrand(templateId, venueId);

    return c.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return c.json({ success: false, error: message }, 500);
  }
});

// Remix content using AI agent
app.post('/api/agent/remix', async (c) => {
  const apiKey = c.req.header('X-Anthropic-Key') || process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return c.json({
      success: false,
      error: 'Anthropic API key required. Set X-Anthropic-Key header or ANTHROPIC_API_KEY env var.'
    }, 401);
  }

  try {
    const body = await c.req.json();
    const { currentContent, userPrompt, venueId = 'autumn-orchard' } = body;

    if (!currentContent || !userPrompt) {
      return c.json({
        success: false,
        error: 'currentContent and userPrompt are required'
      }, 400);
    }

    const orchestrator = new CampaignOrchestrator(apiKey);
    const result = await orchestrator.remixContent(currentContent, userPrompt, venueId);

    return c.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return c.json({ success: false, error: message }, 500);
  }
});

// ============================================
// Streaming Agent Endpoints (for real-time updates)
// ============================================

// Stream create campaign with tool call updates
app.post('/api/agent/create-campaign/stream', async (c) => {
  const apiKey = c.req.header('X-Anthropic-Key') || process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return c.json({
      success: false,
      error: 'Anthropic API key required.'
    }, 401);
  }

  try {
    const body = await c.req.json();
    const { insightId, venueId = 'autumn-orchard' } = body;

    if (!insightId) {
      return c.json({ success: false, error: 'insightId is required' }, 400);
    }

    // Set up SSE response
    c.header('Content-Type', 'text/event-stream');
    c.header('Cache-Control', 'no-cache');
    c.header('Connection', 'keep-alive');

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();

        const sendEvent = (event: string, data: unknown) => {
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
        };

        const orchestrator = new CampaignOrchestrator(apiKey, (toolCall) => {
          sendEvent('toolCall', toolCall);
        });

        try {
          const result = await orchestrator.createCampaign(insightId, venueId);
          sendEvent('complete', result);
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Unknown error';
          sendEvent('error', { error: message });
        }

        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return c.json({ success: false, error: message }, 500);
  }
});

// Get available tools (for documentation/dev panel)
app.get('/api/agent/tools', (c) => {
  return c.json({
    success: true,
    data: {
      contextTools: [
        { name: 'get_venue_context', description: 'Retrieves venue communication context' },
        { name: 'get_venue_brand', description: 'Retrieves venue brand identity' },
        { name: 'get_link_settings', description: 'Retrieves venue link settings' },
        { name: 'get_campaign_insight', description: 'Retrieves campaign insight details' },
      ],
      templateTools: [
        { name: 'search_templates', description: 'Searches for email templates' },
        { name: 'get_template', description: 'Gets a specific template' },
      ],
      contentTools: [
        { name: 'generate_email_subject', description: 'Generates email subject line' },
        { name: 'generate_email_content', description: 'Generates email body content' },
      ],
      brandTools: [
        { name: 'apply_brand_colors', description: 'Applies brand colors to template' },
        { name: 'apply_brand_fonts', description: 'Applies brand fonts to template' },
        { name: 'insert_logo', description: 'Inserts venue logo into template' },
      ],
      remixTools: [
        { name: 'remix_content', description: 'Modifies content based on user prompt' },
      ],
      validationTools: [
        { name: 'validate_stripo_html', description: 'Validates email HTML compatibility' },
      ],
    },
  });
});

const port = parseInt(process.env.PORT || '3001');
console.log(`Campaign V3 API server starting on port ${port}...`);

serve({
  fetch: app.fetch,
  port,
}, (info) => {
  console.log(`Server running on http://localhost:${info.port}`);
  console.log('');
  console.log('Available endpoints:');
  console.log('  GET  /health              - Health check');
  console.log('  GET  /api/insights        - List insights');
  console.log('  GET  /api/templates       - List templates');
  console.log('  GET  /api/venues/:id      - Get venue data');
  console.log('  POST /api/agent/create-campaign  - Create campaign with AI');
  console.log('  POST /api/agent/apply-brand      - Apply brand to template');
  console.log('  POST /api/agent/remix            - Remix content');
  console.log('');
});
