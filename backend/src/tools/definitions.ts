import Anthropic from '@anthropic-ai/sdk';

// Tool definitions for the Campaign V3 agent
// These tools are what the AI agent uses to gather context and perform actions

export const toolDefinitions: Anthropic.Tool[] = [
  // Context Tools
  {
    name: 'get_venue_context',
    description: 'Retrieves the venue communication context including name, description, tone of voice, and factual information. Use this to understand how to write content for this venue.',
    input_schema: {
      type: 'object' as const,
      properties: {
        venue_id: {
          type: 'string',
          description: 'The venue identifier (optional, defaults to current venue)',
        },
      },
      required: [],
    },
  },
  {
    name: 'get_venue_brand',
    description: 'Retrieves the venue brand identity including colors, fonts, and logo URL. Use this to apply branding to email templates.',
    input_schema: {
      type: 'object' as const,
      properties: {
        venue_id: {
          type: 'string',
          description: 'The venue identifier (optional, defaults to current venue)',
        },
      },
      required: [],
    },
  },
  {
    name: 'get_link_settings',
    description: 'Retrieves the venue link settings including booking URL, website, menu, events, and social media links. Use this to populate links in email templates.',
    input_schema: {
      type: 'object' as const,
      properties: {
        venue_id: {
          type: 'string',
          description: 'The venue identifier (optional, defaults to current venue)',
        },
      },
      required: [],
    },
  },
  {
    name: 'get_campaign_insight',
    description: 'Retrieves a specific campaign insight including strategy, target audience, and suggested content. Use this when creating a campaign from an insight.',
    input_schema: {
      type: 'object' as const,
      properties: {
        insight_id: {
          type: 'string',
          description: 'The insight identifier',
        },
      },
      required: ['insight_id'],
    },
  },

  // Template Tools
  {
    name: 'search_templates',
    description: 'Searches for email templates by keywords, tags, or category. Returns a list of matching templates.',
    input_schema: {
      type: 'object' as const,
      properties: {
        query: {
          type: 'string',
          description: 'Search query to find templates (can be keywords, tags, or category)',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_template',
    description: 'Retrieves a specific email template including its HTML content.',
    input_schema: {
      type: 'object' as const,
      properties: {
        template_id: {
          type: 'string',
          description: 'The template identifier',
        },
      },
      required: ['template_id'],
    },
  },

  // Content Generation Tools
  {
    name: 'generate_email_subject',
    description: 'Generates an engaging email subject line based on the campaign context and insight. Returns a subject line optimized for open rates.',
    input_schema: {
      type: 'object' as const,
      properties: {
        insight_summary: {
          type: 'string',
          description: 'Summary of the campaign insight and goals',
        },
        tone: {
          type: 'string',
          description: 'The tone of voice to use (from venue context)',
        },
        max_length: {
          type: 'number',
          description: 'Maximum character length for the subject line (default: 60)',
        },
      },
      required: ['insight_summary', 'tone'],
    },
  },
  {
    name: 'generate_email_content',
    description: 'Generates email body content based on the campaign insight and venue context. Returns structured content sections.',
    input_schema: {
      type: 'object' as const,
      properties: {
        insight_id: {
          type: 'string',
          description: 'The insight identifier to base content on',
        },
        sections: {
          type: 'array',
          items: { type: 'string' },
          description: 'The sections to generate content for (e.g., headline, intro, body, cta)',
        },
      },
      required: ['insight_id', 'sections'],
    },
  },

  // Brand Application Tools
  {
    name: 'apply_brand_colors',
    description: 'Applies the venue brand colors to an email template HTML. Replaces placeholder colors with brand colors.',
    input_schema: {
      type: 'object' as const,
      properties: {
        html_content: {
          type: 'string',
          description: 'The email template HTML content',
        },
        brand: {
          type: 'object',
          properties: {
            primaryColor: { type: 'string' },
            secondaryColor: { type: 'string' },
            accentColor: { type: 'string' },
          },
          description: 'The brand colors to apply',
        },
      },
      required: ['html_content', 'brand'],
    },
  },
  {
    name: 'apply_brand_fonts',
    description: 'Updates font references in the email template to use the venue brand fonts.',
    input_schema: {
      type: 'object' as const,
      properties: {
        html_content: {
          type: 'string',
          description: 'The email template HTML content',
        },
        fonts: {
          type: 'object',
          properties: {
            fontHeading: { type: 'string' },
            fontBody: { type: 'string' },
          },
          description: 'The brand fonts to apply',
        },
      },
      required: ['html_content', 'fonts'],
    },
  },
  {
    name: 'insert_logo',
    description: 'Inserts the venue logo into the email template header.',
    input_schema: {
      type: 'object' as const,
      properties: {
        html_content: {
          type: 'string',
          description: 'The email template HTML content',
        },
        logo_url: {
          type: 'string',
          description: 'URL of the venue logo',
        },
        venue_name: {
          type: 'string',
          description: 'Name of the venue for alt text',
        },
      },
      required: ['html_content', 'logo_url', 'venue_name'],
    },
  },

  // Remix Tools
  {
    name: 'remix_content',
    description: 'Modifies existing email content based on a user prompt. Can adjust tone, length, add urgency, etc.',
    input_schema: {
      type: 'object' as const,
      properties: {
        current_content: {
          type: 'string',
          description: 'The current email content to modify',
        },
        user_prompt: {
          type: 'string',
          description: 'The user\'s instruction for how to remix the content',
        },
        venue_tone: {
          type: 'string',
          description: 'The venue tone of voice to maintain',
        },
      },
      required: ['current_content', 'user_prompt', 'venue_tone'],
    },
  },

  // Validation Tools
  {
    name: 'validate_stripo_html',
    description: 'Validates that the email HTML is compatible with Stripo editor format. Returns any issues found.',
    input_schema: {
      type: 'object' as const,
      properties: {
        html_content: {
          type: 'string',
          description: 'The email HTML content to validate',
        },
      },
      required: ['html_content'],
    },
  },
];

export default toolDefinitions;
