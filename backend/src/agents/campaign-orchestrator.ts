/**
 * Campaign Orchestrator Agent
 *
 * Coordinates the creation of complete email campaigns using the Anthropic Agent SDK.
 * This is the main entry point for the "Do it for me" feature.
 */

import Anthropic from '@anthropic-ai/sdk';
import { config } from '../config';
import { mockCampaignCreate } from '../mock-data/campaigns';

// Tool definitions for the campaign orchestrator
const campaignTools: Anthropic.Tool[] = [
  {
    name: 'get_venue_context',
    description:
      'Fetches the venue communication context including tone, description, and factual statements.',
    input_schema: {
      type: 'object' as const,
      properties: {
        venueId: {
          type: 'number',
          description: 'The unique identifier of the venue',
        },
      },
      required: ['venueId'],
    },
  },
  {
    name: 'get_venue_brand',
    description:
      'Fetches the venue brand identity including colours, fonts, and logo URL.',
    input_schema: {
      type: 'object' as const,
      properties: {
        venueId: {
          type: 'number',
          description: 'The unique identifier of the venue',
        },
      },
      required: ['venueId'],
    },
  },
  {
    name: 'get_campaign_insight',
    description:
      'Fetches the campaign insight/suggestion details including title, strategy, key messages.',
    input_schema: {
      type: 'object' as const,
      properties: {
        insightId: {
          type: 'number',
          description: 'The unique identifier of the campaign insight',
        },
      },
      required: ['insightId'],
    },
  },
  {
    name: 'search_templates',
    description:
      'Searches the template library for templates matching the given keywords.',
    input_schema: {
      type: 'object' as const,
      properties: {
        keywords: {
          type: 'array',
          items: { type: 'string' },
          description: 'Keywords to match against template tags',
        },
      },
      required: ['keywords'],
    },
  },
  {
    name: 'finalise_campaign',
    description:
      'Finalises the campaign and returns the complete result. Call this when all generation steps are complete.',
    input_schema: {
      type: 'object' as const,
      properties: {
        html: {
          type: 'string',
          description: 'The final HTML content',
        },
        subject: {
          type: 'string',
          description: 'The email subject line',
        },
        previewText: {
          type: 'string',
          description: 'The email preview text',
        },
        templateId: {
          type: 'number',
          description: 'The template that was used',
        },
      },
      required: ['html', 'subject', 'previewText', 'templateId'],
    },
  },
];

const SYSTEM_PROMPT = `You are the Campaign Creation Orchestrator for nollie, an AI-powered CRM for restaurants, cafes, bars, and pubs.

Your task is to create a complete, branded email campaign. You have access to tools to:
1. Fetch venue context (tone, description)
2. Fetch venue brand (colours, fonts, logo)
3. Fetch campaign insight (title, strategy, key messages)
4. Search for matching templates
5. Finalise and return the campaign

WORKFLOW:
1. First, gather all context using the tools
2. Select an appropriate template based on insight keywords
3. Generate email content that matches the venue's tone
4. Apply the venue's brand colours and fonts
5. Call finalise_campaign with the complete result

Generate email HTML that:
- Uses table-based layout for email client compatibility
- Uses inline styles (no external CSS)
- Includes header with logo, main content, and footer
- Matches the venue's communication tone
- Incorporates all key messages from the insight

Begin by calling get_venue_context, get_venue_brand, and get_campaign_insight.`;

interface OrchestratorParams {
  insightId: number;
  venueId: number;
  runId: string;
}

interface OrchestratorResult {
  html: string;
  css: string;
  subject: string;
  previewText: string;
  templateId: number;
  brandApplied: boolean;
  toolCalls: number;
  duration: number;
}

export async function runCampaignOrchestrator(
  params: OrchestratorParams
): Promise<OrchestratorResult> {
  const startTime = Date.now();

  // If no API key, use mock mode
  if (config.useMockMode) {
    console.log(`[${params.runId}] Using mock mode for campaign orchestrator`);
    const mockResult = await mockCampaignCreate(params.insightId, params.venueId);

    return {
      html: mockResult.html,
      css: mockResult.css,
      subject: mockResult.subject,
      previewText: mockResult.previewText,
      templateId: mockResult.templateId,
      brandApplied: true,
      toolCalls: 0,
      duration: Date.now() - startTime,
    };
  }

  // Real agent implementation with Anthropic SDK
  const anthropic = new Anthropic({
    apiKey: config.anthropicApiKey,
  });

  const messages: Anthropic.MessageParam[] = [
    {
      role: 'user',
      content: `Create a complete email campaign for venue ${params.venueId} based on insight ${params.insightId}.

Gather all context first, then generate a complete branded email. Call finalise_campaign when done.`,
    },
  ];

  let toolCallCount = 0;
  const MAX_ITERATIONS = 15;

  for (let iteration = 0; iteration < MAX_ITERATIONS; iteration++) {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      tools: campaignTools,
      messages,
    });

    console.log(`[${params.runId}] Iteration ${iteration + 1}:`, {
      stopReason: response.stop_reason,
      contentBlocks: response.content.length,
    });

    // Check if done
    if (response.stop_reason === 'end_turn') {
      throw new Error('Agent completed without calling finalise_campaign');
    }

    // Process tool calls
    if (response.stop_reason === 'tool_use') {
      messages.push({
        role: 'assistant',
        content: response.content,
      });

      const toolResults: Anthropic.ToolResultBlockParam[] = [];

      for (const block of response.content) {
        if (block.type === 'tool_use') {
          toolCallCount++;
          console.log(`[${params.runId}] Tool call: ${block.name}`);

          const result = await executeToolCall(
            block.name,
            block.input as Record<string, unknown>,
            params
          );

          // Check if this is finalise_campaign
          if (block.name === 'finalise_campaign') {
            const input = block.input as {
              html: string;
              subject: string;
              previewText: string;
              templateId: number;
            };

            return {
              html: input.html,
              css: '',
              subject: input.subject,
              previewText: input.previewText,
              templateId: input.templateId,
              brandApplied: true,
              toolCalls: toolCallCount,
              duration: Date.now() - startTime,
            };
          }

          toolResults.push({
            type: 'tool_result',
            tool_use_id: block.id,
            content: JSON.stringify(result),
          });
        }
      }

      messages.push({
        role: 'user',
        content: toolResults,
      });
    }
  }

  throw new Error('Campaign generation exceeded maximum iterations');
}

// Tool execution
async function executeToolCall(
  toolName: string,
  input: Record<string, unknown>,
  params: OrchestratorParams
): Promise<unknown> {
  // Import mock data
  const { mockVenues, mockInsights, mockBrands } = await import(
    '../mock-data/venues'
  );
  const { mockTemplates } = await import('../mock-data/templates');

  switch (toolName) {
    case 'get_venue_context': {
      const venueId = (input.venueId as number) || params.venueId;
      const venue = mockVenues.find((v) => v.id === venueId);
      if (!venue) return { error: 'VENUE_NOT_FOUND' };
      return {
        tone: venue.tone,
        description: venue.description,
        factualStatements: venue.factualStatements,
      };
    }

    case 'get_venue_brand': {
      const venueId = (input.venueId as number) || params.venueId;
      const brand = mockBrands.find((b) => b.venueId === venueId);
      if (!brand) return { error: 'BRAND_NOT_FOUND' };
      return brand.data;
    }

    case 'get_campaign_insight': {
      const insightId = (input.insightId as number) || params.insightId;
      const insight = mockInsights.find((i) => i.id === insightId);
      if (!insight) return { error: 'INSIGHT_NOT_FOUND' };
      return insight;
    }

    case 'search_templates': {
      const keywords = input.keywords as string[];
      const matches = mockTemplates.filter((t) =>
        t.keywords.some((k) =>
          keywords.some((kw) => k.toLowerCase().includes(kw.toLowerCase()))
        )
      );
      return {
        templates: matches.slice(0, 3),
        bestMatch: matches[0] || mockTemplates[0],
      };
    }

    case 'finalise_campaign':
      // This is handled specially in the main loop
      return { success: true };

    default:
      return { error: `Unknown tool: ${toolName}` };
  }
}
