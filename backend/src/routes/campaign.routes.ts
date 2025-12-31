import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { runCampaignOrchestrator } from '../agents/campaign-orchestrator';
import { runRemixHandler } from '../agents/remix-handler';
import { sanitizeUserPrompt } from '../utils/sanitizer';
import { config } from '../config';
import { mockCampaignCreate, mockRemix } from '../mock-data/campaigns';

const app = new Hono();

// Rate limiting state (in-memory for prototype)
const remixCounts = new Map<number, number>();
const MAX_REMIX_PER_CAMPAIGN = 10;

// AI Campaign Creation
const aiCreateSchema = z.object({
  insightId: z.number(),
  venueId: z.number(),
});

app.post('/ai-create', zValidator('json', aiCreateSchema), async (c) => {
  const { insightId, venueId } = c.req.valid('json');
  const runId = `run-${Date.now()}`;

  console.log(`[${runId}] Starting AI campaign creation`, { insightId, venueId });

  try {
    // Use mock mode if no API key
    if (config.useMockMode) {
      console.log(`[${runId}] Using mock mode`);
      const result = await mockCampaignCreate(insightId, venueId);
      return c.json({
        success: true,
        campaign: result,
        redirectUrl: `/campaigns/${result.id}/schedule`,
        processingTime: 5000,
      });
    }

    // Run the campaign orchestrator agent
    const result = await runCampaignOrchestrator({
      insightId,
      venueId,
      runId,
    });

    console.log(`[${runId}] Campaign created successfully`, {
      duration: result.duration,
      toolCalls: result.toolCalls,
    });

    return c.json({
      success: true,
      campaign: {
        id: Date.now(),
        name: 'AI Generated Campaign',
        subject: result.subject,
        previewText: result.previewText,
        html: result.html,
        css: result.css,
        status: 'draft',
        templateId: result.templateId,
        insightId,
        venueId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      redirectUrl: `/campaigns/${Date.now()}/schedule`,
      processingTime: result.duration,
    });
  } catch (error) {
    console.error(`[${runId}] Campaign creation failed:`, error);

    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';

    // Handle specific errors
    if (errorMessage.includes('BRAND_REQUIRED')) {
      return c.json(
        {
          error: 'BRAND_REQUIRED',
          message: 'Please set up your brand before using AI campaign creation',
          setupUrl: '/settings/brand',
        },
        400
      );
    }

    return c.json(
      {
        error: 'AI_GENERATION_FAILED',
        message: 'Could not generate campaign. Please try again.',
        fallbackUrl: '/campaigns/create',
      },
      500
    );
  }
});

// Remix Campaign
const remixSchema = z.object({
  prompt: z.string().min(1).max(500),
  type: z.enum(['content', 'structure']),
  quickAction: z
    .enum(['shorter', 'casual', 'urgent', 'testimonial', 'event-details'])
    .optional(),
});

app.post('/:id/remix', zValidator('json', remixSchema), async (c) => {
  const campaignId = parseInt(c.req.param('id'), 10);
  const { prompt, type, quickAction } = c.req.valid('json');

  // Check remix limit
  const currentCount = remixCounts.get(campaignId) || 0;
  if (currentCount >= MAX_REMIX_PER_CAMPAIGN) {
    return c.json(
      {
        error: 'REMIX_LIMIT_REACHED',
        message: `Maximum remix limit (${MAX_REMIX_PER_CAMPAIGN}) reached for this campaign`,
      },
      429
    );
  }

  // Sanitize user prompt
  const { sanitized, wasModified, blockedPatterns } = sanitizeUserPrompt(prompt);

  if (blockedPatterns.length > 0) {
    console.warn('Blocked patterns detected in prompt:', blockedPatterns);
  }

  if (wasModified) {
    console.log('Prompt was sanitized:', { original: prompt, sanitized });
  }

  console.log(`Remixing campaign ${campaignId}`, {
    type,
    quickAction,
    promptLength: sanitized.length,
  });

  try {
    // Use mock mode if no API key
    if (config.useMockMode) {
      const result = await mockRemix(campaignId, sanitized, type);
      remixCounts.set(campaignId, currentCount + 1);

      return c.json({
        success: true,
        html: result.html,
        css: result.css,
        changes: result.changes,
        remixCount: currentCount + 1,
      });
    }

    // Run the remix handler agent
    const result = await runRemixHandler({
      campaignId,
      prompt: sanitized,
      type,
      quickAction,
    });

    remixCounts.set(campaignId, currentCount + 1);

    return c.json({
      success: true,
      html: result.html,
      css: result.css,
      subject: result.subject,
      changes: result.changes,
      remixCount: currentCount + 1,
    });
  } catch (error) {
    console.error('Remix failed:', error);

    return c.json(
      {
        error: 'REMIX_FAILED',
        message: 'Could not apply changes. Please try again.',
      },
      500
    );
  }
});

// Get campaign (for demo)
app.get('/:id', async (c) => {
  const campaignId = c.req.param('id');

  // Return mock campaign for demo
  return c.json({
    id: parseInt(campaignId, 10),
    name: 'Demo Campaign',
    subject: 'Fresh seasonal flavours await at The Orchard',
    previewText: 'Discover our new autumn menu',
    html: getMockEmailHtml(),
    css: '',
    status: 'draft',
    templateId: 1,
    venueId: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
});

function getMockEmailHtml(): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #f5f5f5; font-family: 'Inter', Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden;">
          <tr>
            <td align="center" style="background-color: #1a1a1a; padding: 30px;">
              <img src="https://placehold.co/200x60/1a1a1a/ea00cf?text=VENUE+LOGO" alt="Venue Logo" style="max-width: 200px; height: auto;">
            </td>
          </tr>
          <tr>
            <td>
              <img src="https://placehold.co/600x300/ea00cf/ffffff?text=Hero+Image" alt="Autumn Menu" style="width: 100%; height: auto; display: block;">
            </td>
          </tr>
          <tr>
            <td style="padding: 40px 30px;">
              <h1 style="margin: 0 0 20px; font-size: 28px; color: #1a1a1a;">Fresh Seasonal Flavours Await</h1>
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                As the leaves turn golden, so does our menu. We're thrilled to introduce our new autumn collection.
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="background-color: #ea00cf; border-radius: 6px;">
                    <a href="#" style="display: inline-block; padding: 14px 30px; font-size: 16px; font-weight: 600; color: #ffffff; text-decoration: none;">
                      Reserve Your Table
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #1a1a1a; padding: 30px; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #666666;">
                <a href="#" style="color: #666666; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

export const campaignRoutes = app;
