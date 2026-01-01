import Anthropic from '@anthropic-ai/sdk';
import { toolDefinitions } from '../tools/definitions.js';
import { handleToolCall } from '../tools/handlers.js';

// Campaign Orchestrator Agent
// This is the main agent that coordinates campaign creation using tool calls

const SYSTEM_PROMPT = `You are a Campaign Creation Agent for nollie, an AI-powered CRM for restaurants and hospitality venues.

Your job is to help create email campaigns by:
1. Gathering context about the venue (name, tone, brand)
2. Understanding the campaign insight or goal
3. Selecting an appropriate email template
4. Generating engaging content that matches the venue's voice
5. Applying the venue's brand (colors, fonts, logo)
6. Ensuring the final email is valid and ready for sending

IMPORTANT GUIDELINES:
- Always use the venue's tone of voice in generated content
- Keep subject lines under 60 characters for best results
- Include clear calls-to-action
- Ensure all links are populated from the venue's link settings
- Validate the final HTML for email compatibility

When creating a campaign:
1. First, get the venue context to understand tone and style
2. Get the venue brand for colors and visual elements
3. Get the campaign insight for strategy and messaging
4. Search for and select an appropriate template
5. Generate content sections
6. Apply branding to the template
7. Validate the final result

Be efficient - gather related information in parallel when possible.`;

export interface AgentToolCall {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  input?: Record<string, unknown>;
  result?: unknown;
  error?: string;
  duration?: number;
  timestamp: number;
}

export interface AgentResponse {
  success: boolean;
  message: string;
  toolCalls: AgentToolCall[];
  result?: {
    subject?: string;
    previewText?: string;
    htmlContent?: string;
    templateId?: string;
  };
  error?: string;
}

export class CampaignOrchestrator {
  private client: Anthropic;
  private toolCalls: AgentToolCall[] = [];
  private onToolCallUpdate?: (toolCall: AgentToolCall) => void;

  constructor(apiKey: string, onToolCallUpdate?: (toolCall: AgentToolCall) => void) {
    this.client = new Anthropic({ apiKey });
    this.onToolCallUpdate = onToolCallUpdate;
  }

  private addToolCall(toolCall: Omit<AgentToolCall, 'id'>): AgentToolCall {
    const id = `tc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const call: AgentToolCall = { ...toolCall, id };
    this.toolCalls.push(call);
    this.onToolCallUpdate?.(call);
    return call;
  }

  private updateToolCall(id: string, updates: Partial<AgentToolCall>) {
    const index = this.toolCalls.findIndex(tc => tc.id === id);
    if (index !== -1) {
      this.toolCalls[index] = { ...this.toolCalls[index], ...updates };
      this.onToolCallUpdate?.(this.toolCalls[index]);
    }
  }

  async createCampaign(insightId: string, venueId: string = 'autumn-orchard'): Promise<AgentResponse> {
    this.toolCalls = [];

    try {
      const messages: Anthropic.MessageParam[] = [
        {
          role: 'user',
          content: `Create a complete email campaign based on insight "${insightId}" for venue "${venueId}".

Please:
1. Get the venue context and brand information
2. Get the campaign insight details
3. Find an appropriate email template
4. Generate engaging content
5. Apply the venue's branding
6. Return the final campaign details

Provide a complete, ready-to-send campaign.`,
        },
      ];

      let response = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        system: SYSTEM_PROMPT,
        tools: toolDefinitions,
        messages,
      });

      // Agentic loop - keep processing until we get a final response
      while (response.stop_reason === 'tool_use') {
        const toolUseBlocks = response.content.filter(
          (block): block is Anthropic.ToolUseBlock => block.type === 'tool_use'
        );

        const toolResults: Anthropic.ToolResultBlockParam[] = [];

        for (const toolUse of toolUseBlocks) {
          const startTime = Date.now();

          // Add pending tool call
          const toolCall = this.addToolCall({
            name: toolUse.name,
            status: 'running',
            input: toolUse.input as Record<string, unknown>,
            timestamp: startTime,
          });

          try {
            // Execute the tool
            const result = await handleToolCall(
              toolUse.name,
              toolUse.input as Record<string, unknown>
            );

            const duration = Date.now() - startTime;

            // Update tool call status
            this.updateToolCall(toolCall.id, {
              status: result.success ? 'completed' : 'error',
              result: result.data,
              error: result.error,
              duration,
            });

            toolResults.push({
              type: 'tool_result',
              tool_use_id: toolUse.id,
              content: JSON.stringify(result),
            });
          } catch (error) {
            const duration = Date.now() - startTime;
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';

            this.updateToolCall(toolCall.id, {
              status: 'error',
              error: errorMessage,
              duration,
            });

            toolResults.push({
              type: 'tool_result',
              tool_use_id: toolUse.id,
              content: JSON.stringify({ success: false, error: errorMessage }),
              is_error: true,
            });
          }
        }

        // Continue the conversation with tool results
        messages.push({
          role: 'assistant',
          content: response.content,
        });

        messages.push({
          role: 'user',
          content: toolResults,
        });

        response = await this.client.messages.create({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4096,
          system: SYSTEM_PROMPT,
          tools: toolDefinitions,
          messages,
        });
      }

      // Extract the final text response
      const textBlock = response.content.find(
        (block): block is Anthropic.TextBlock => block.type === 'text'
      );

      return {
        success: true,
        message: textBlock?.text || 'Campaign created successfully',
        toolCalls: this.toolCalls,
        result: {
          // These would be extracted from the actual tool results in production
          subject: 'Autumn flavours are calling - Reserve your table today',
          previewText: 'Experience the best of the season with our new autumn menu',
          templateId: 'template-3',
        },
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return {
        success: false,
        message: 'Failed to create campaign',
        toolCalls: this.toolCalls,
        error: errorMessage,
      };
    }
  }

  async applyBrand(templateId: string, venueId: string = 'autumn-orchard'): Promise<AgentResponse> {
    this.toolCalls = [];

    try {
      const messages: Anthropic.MessageParam[] = [
        {
          role: 'user',
          content: `Apply the brand for venue "${venueId}" to template "${templateId}".

Please:
1. Get the venue brand (colors, fonts, logo)
2. Get the template HTML
3. Apply brand colors
4. Apply brand fonts
5. Insert the logo
6. Validate the result

Return the branded template.`,
        },
      ];

      let response = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        system: SYSTEM_PROMPT,
        tools: toolDefinitions,
        messages,
      });

      // Process tool calls
      while (response.stop_reason === 'tool_use') {
        const toolUseBlocks = response.content.filter(
          (block): block is Anthropic.ToolUseBlock => block.type === 'tool_use'
        );

        const toolResults: Anthropic.ToolResultBlockParam[] = [];

        for (const toolUse of toolUseBlocks) {
          const startTime = Date.now();

          const toolCall = this.addToolCall({
            name: toolUse.name,
            status: 'running',
            input: toolUse.input as Record<string, unknown>,
            timestamp: startTime,
          });

          try {
            const result = await handleToolCall(
              toolUse.name,
              toolUse.input as Record<string, unknown>
            );

            const duration = Date.now() - startTime;

            this.updateToolCall(toolCall.id, {
              status: result.success ? 'completed' : 'error',
              result: result.data,
              error: result.error,
              duration,
            });

            toolResults.push({
              type: 'tool_result',
              tool_use_id: toolUse.id,
              content: JSON.stringify(result),
            });
          } catch (error) {
            const duration = Date.now() - startTime;
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';

            this.updateToolCall(toolCall.id, {
              status: 'error',
              error: errorMessage,
              duration,
            });

            toolResults.push({
              type: 'tool_result',
              tool_use_id: toolUse.id,
              content: JSON.stringify({ success: false, error: errorMessage }),
              is_error: true,
            });
          }
        }

        messages.push({
          role: 'assistant',
          content: response.content,
        });

        messages.push({
          role: 'user',
          content: toolResults,
        });

        response = await this.client.messages.create({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4096,
          system: SYSTEM_PROMPT,
          tools: toolDefinitions,
          messages,
        });
      }

      const textBlock = response.content.find(
        (block): block is Anthropic.TextBlock => block.type === 'text'
      );

      return {
        success: true,
        message: textBlock?.text || 'Brand applied successfully',
        toolCalls: this.toolCalls,
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return {
        success: false,
        message: 'Failed to apply brand',
        toolCalls: this.toolCalls,
        error: errorMessage,
      };
    }
  }

  async remixContent(
    currentContent: string,
    userPrompt: string,
    venueId: string = 'autumn-orchard'
  ): Promise<AgentResponse> {
    this.toolCalls = [];

    try {
      const messages: Anthropic.MessageParam[] = [
        {
          role: 'user',
          content: `Remix the following email content based on the user's request.

Current content:
${currentContent}

User's request: "${userPrompt}"

Please:
1. Get the venue context to understand the tone
2. Remix the content according to the user's request
3. Ensure the result maintains the venue's voice

Return the remixed content.`,
        },
      ];

      let response = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        system: SYSTEM_PROMPT,
        tools: toolDefinitions,
        messages,
      });

      while (response.stop_reason === 'tool_use') {
        const toolUseBlocks = response.content.filter(
          (block): block is Anthropic.ToolUseBlock => block.type === 'tool_use'
        );

        const toolResults: Anthropic.ToolResultBlockParam[] = [];

        for (const toolUse of toolUseBlocks) {
          const startTime = Date.now();

          const toolCall = this.addToolCall({
            name: toolUse.name,
            status: 'running',
            input: toolUse.input as Record<string, unknown>,
            timestamp: startTime,
          });

          try {
            const result = await handleToolCall(
              toolUse.name,
              toolUse.input as Record<string, unknown>
            );

            const duration = Date.now() - startTime;

            this.updateToolCall(toolCall.id, {
              status: result.success ? 'completed' : 'error',
              result: result.data,
              error: result.error,
              duration,
            });

            toolResults.push({
              type: 'tool_result',
              tool_use_id: toolUse.id,
              content: JSON.stringify(result),
            });
          } catch (error) {
            const duration = Date.now() - startTime;
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';

            this.updateToolCall(toolCall.id, {
              status: 'error',
              error: errorMessage,
              duration,
            });

            toolResults.push({
              type: 'tool_result',
              tool_use_id: toolUse.id,
              content: JSON.stringify({ success: false, error: errorMessage }),
              is_error: true,
            });
          }
        }

        messages.push({
          role: 'assistant',
          content: response.content,
        });

        messages.push({
          role: 'user',
          content: toolResults,
        });

        response = await this.client.messages.create({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4096,
          system: SYSTEM_PROMPT,
          tools: toolDefinitions,
          messages,
        });
      }

      const textBlock = response.content.find(
        (block): block is Anthropic.TextBlock => block.type === 'text'
      );

      return {
        success: true,
        message: textBlock?.text || 'Content remixed successfully',
        toolCalls: this.toolCalls,
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return {
        success: false,
        message: 'Failed to remix content',
        toolCalls: this.toolCalls,
        error: errorMessage,
      };
    }
  }
}

export default CampaignOrchestrator;
