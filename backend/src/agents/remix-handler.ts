/**
 * Remix Handler Agent
 *
 * Handles user-prompted modifications to campaign content.
 * Used for the "Remix" feature.
 */

import Anthropic from '@anthropic-ai/sdk';
import { config } from '../config';
import { createSafeRemixPrompt } from '../utils/sanitizer';
import { mockRemix } from '../mock-data/campaigns';

interface RemixParams {
  campaignId: number;
  prompt: string;
  type: 'content' | 'structure';
  quickAction?: 'shorter' | 'casual' | 'urgent' | 'testimonial' | 'event-details';
}

interface RemixResult {
  html: string;
  css: string;
  subject?: string;
  changes: string[];
}

// Quick action prompt mappings
const QUICK_ACTION_PROMPTS: Record<string, string> = {
  shorter: 'Make the email content more concise. Reduce paragraph length by approximately 30% while keeping all key messages.',
  casual: 'Make the tone more casual and friendly. Use contractions, shorter sentences, and warmer language.',
  urgent: 'Add more urgency to encourage immediate action. Emphasise limited availability or time-sensitive offers.',
  testimonial: 'Add a customer testimonial section after the main content. Include a placeholder for a quote, customer name, and context.',
  'event-details': 'Add an event details section with placeholders for date, time, location, and dress code.',
};

export async function runRemixHandler(params: RemixParams): Promise<RemixResult> {
  // Determine the actual prompt to use
  const actualPrompt = params.quickAction
    ? QUICK_ACTION_PROMPTS[params.quickAction]
    : params.prompt;

  // For prototype, use mock implementation
  if (config.useMockMode) {
    console.log('Using mock mode for remix handler');
    return await mockRemix(params.campaignId, actualPrompt, params.type);
  }

  // Real implementation with Anthropic SDK
  const anthropic = new Anthropic({
    apiKey: config.anthropicApiKey,
  });

  // Get current campaign HTML (in real implementation, fetch from DB)
  const { mockCampaignCreate } = await import('../mock-data/campaigns');
  const campaign = await mockCampaignCreate(1, 1); // Mock current campaign

  // Create safe prompt
  const safePrompt = createSafeRemixPrompt(actualPrompt, campaign.html, {
    tone: 'friendly and warm',
    venueName: 'The Autumn Orchard',
  });

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: safePrompt,
      },
    ],
  });

  // Extract HTML from response
  const textBlock = response.content.find((block) => block.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from remix agent');
  }

  // Parse the HTML from the response
  const htmlMatch = textBlock.text.match(/<html[\s\S]*<\/html>/i);
  const html = htmlMatch ? htmlMatch[0] : textBlock.text;

  return {
    html,
    css: '',
    changes: [`Applied: ${actualPrompt}`],
  };
}
