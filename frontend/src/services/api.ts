// API Service for Campaign V3
// Connects to the backend and handles agent API calls

const API_BASE = '/api';

export interface Insight {
  id: string;
  name: string;
  description: string;
  type: string;
  campaignType: 'announcement' | 'ongoing' | 'automation';
  timing?: string;
  tags: string[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  tags: string[];
  category: string;
  htmlContent?: string;
}

export interface VenueBrand {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  logoUrl: string;
  websiteUrl: string;
}

export interface VenueContext {
  name: string;
  description: string;
  tone: string;
  factualInfo: string[];
  cuisineType: string;
  priceRange: string;
  atmosphere: string;
}

export interface ToolCall {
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
  toolCalls: ToolCall[];
  result?: {
    subject?: string;
    previewText?: string;
    htmlContent?: string;
    templateId?: string;
  };
  error?: string;
}

// Fetch all insights
export async function fetchInsights(): Promise<Insight[]> {
  const response = await fetch(`${API_BASE}/insights`);
  const data = await response.json();
  return data.data;
}

// Fetch a single insight
export async function fetchInsight(id: string): Promise<Insight> {
  const response = await fetch(`${API_BASE}/insights/${id}`);
  const data = await response.json();
  return data.data;
}

// Fetch all templates
export async function fetchTemplates(): Promise<Template[]> {
  const response = await fetch(`${API_BASE}/templates`);
  const data = await response.json();
  return data.data;
}

// Fetch a single template
export async function fetchTemplate(id: string): Promise<Template> {
  const response = await fetch(`${API_BASE}/templates/${id}`);
  const data = await response.json();
  return data.data;
}

// Fetch venue data
export async function fetchVenue(id: string): Promise<{
  context: VenueContext;
  brand: VenueBrand;
  links: Record<string, string>;
}> {
  const response = await fetch(`${API_BASE}/venues/${id}`);
  const data = await response.json();
  return data.data;
}

// Create campaign with AI agent
export async function createCampaign(
  insightId: string,
  venueId: string = 'autumn-orchard',
  apiKey?: string
): Promise<AgentResponse> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['X-Anthropic-Key'] = apiKey;
  }

  const response = await fetch(`${API_BASE}/agent/create-campaign`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ insightId, venueId }),
  });

  return response.json();
}

// Create campaign with streaming updates
export async function createCampaignStream(
  insightId: string,
  venueId: string = 'autumn-orchard',
  apiKey: string,
  onToolCall: (toolCall: ToolCall) => void,
  onComplete: (result: AgentResponse) => void,
  onError: (error: string) => void
): Promise<void> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Anthropic-Key': apiKey,
  };

  const response = await fetch(`${API_BASE}/agent/create-campaign/stream`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ insightId, venueId }),
  });

  const reader = response.body?.getReader();
  if (!reader) {
    onError('Failed to get response reader');
    return;
  }

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (line.startsWith('event: ')) {
        const eventLine = line.split('\n')[0];
        const dataLine = line.split('\n')[1];

        const event = eventLine.replace('event: ', '');
        const data = JSON.parse(dataLine.replace('data: ', ''));

        if (event === 'toolCall') {
          onToolCall(data);
        } else if (event === 'complete') {
          onComplete(data);
        } else if (event === 'error') {
          onError(data.error);
        }
      }
    }
  }
}

// Apply brand to template with AI agent
export async function applyBrand(
  templateId: string,
  venueId: string = 'autumn-orchard',
  apiKey?: string
): Promise<AgentResponse> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['X-Anthropic-Key'] = apiKey;
  }

  const response = await fetch(`${API_BASE}/agent/apply-brand`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ templateId, venueId }),
  });

  return response.json();
}

// Remix content with AI agent
export async function remixContent(
  currentContent: string,
  userPrompt: string,
  venueId: string = 'autumn-orchard',
  apiKey?: string
): Promise<AgentResponse> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['X-Anthropic-Key'] = apiKey;
  }

  const response = await fetch(`${API_BASE}/agent/remix`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ currentContent, userPrompt, venueId }),
  });

  return response.json();
}

// Get available tools (for documentation)
export async function getAvailableTools(): Promise<Record<string, unknown>> {
  const response = await fetch(`${API_BASE}/agent/tools`);
  const data = await response.json();
  return data.data;
}
