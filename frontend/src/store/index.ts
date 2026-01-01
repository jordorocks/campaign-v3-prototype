import { create } from 'zustand';

// Agent tool call type
export interface ToolCall {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  duration?: number;
  result?: unknown;
  error?: string;
  timestamp: number;
}

// Campaign insight type
export interface CampaignInsight {
  id: string;
  name: string;
  description: string;
  type: string;
  campaignType: 'announcement' | 'ongoing' | 'automation';
  timing?: string;
  tags?: string[];
  imageUrl?: string;
}

// Email template type
export interface EmailTemplate {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  tags: string[];
  category: string;
  htmlContent?: string;
}

// Venue brand type
export interface VenueBrand {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  logoUrl?: string;
}

// Venue context type
export interface VenueContext {
  name: string;
  description: string;
  tone: string;
  factualInfo: string[];
}

// Campaign state
interface CampaignState {
  // Current campaign being created
  currentCampaign: {
    insight?: CampaignInsight;
    template?: EmailTemplate;
    subject?: string;
    previewText?: string;
    htmlContent?: string;
    sendDate?: string;
    sendTime?: string;
    recipients?: string[];
  };

  // Agent activity
  agentToolCalls: ToolCall[];
  isAgentRunning: boolean;

  // API key for Anthropic (optional - demo mode if not provided)
  apiKey: string | null;

  // UI state
  currentStep: number;
  isInsightDrawerOpen: boolean;
  isTemplateDrawerOpen: boolean;
  selectedInsight: CampaignInsight | null;
  selectedTemplate: EmailTemplate | null;

  // Actions
  setCurrentStep: (step: number) => void;
  setInsightDrawerOpen: (open: boolean) => void;
  setTemplateDrawerOpen: (open: boolean) => void;
  setSelectedInsight: (insight: CampaignInsight | null) => void;
  setSelectedTemplate: (template: EmailTemplate | null) => void;
  addToolCall: (toolCall: ToolCall) => void;
  updateToolCall: (id: string, updates: Partial<ToolCall>) => void;
  clearToolCalls: () => void;
  setAgentRunning: (running: boolean) => void;
  updateCampaign: (updates: Partial<CampaignState['currentCampaign']>) => void;
  resetCampaign: () => void;
  setApiKey: (key: string | null) => void;
}

export const useCampaignStore = create<CampaignState>((set) => ({
  // Initial state
  currentCampaign: {},
  agentToolCalls: [],
  isAgentRunning: false,
  apiKey: null, // Demo mode by default - set API key to use real Anthropic API
  currentStep: 1,
  isInsightDrawerOpen: false,
  isTemplateDrawerOpen: false,
  selectedInsight: null,
  selectedTemplate: null,

  // Actions
  setCurrentStep: (step) => set({ currentStep: step }),
  setInsightDrawerOpen: (open) => set({ isInsightDrawerOpen: open }),
  setTemplateDrawerOpen: (open) => set({ isTemplateDrawerOpen: open }),
  setSelectedInsight: (insight) => set({ selectedInsight: insight }),
  setSelectedTemplate: (template) => set({ selectedTemplate: template }),

  addToolCall: (toolCall) =>
    set((state) => ({
      agentToolCalls: [...state.agentToolCalls, toolCall],
    })),

  updateToolCall: (id, updates) =>
    set((state) => ({
      agentToolCalls: state.agentToolCalls.map((tc) =>
        tc.id === id ? { ...tc, ...updates } : tc
      ),
    })),

  clearToolCalls: () => set({ agentToolCalls: [] }),

  setAgentRunning: (running) => set({ isAgentRunning: running }),

  updateCampaign: (updates) =>
    set((state) => ({
      currentCampaign: { ...state.currentCampaign, ...updates },
    })),

  resetCampaign: () =>
    set({
      currentCampaign: {},
      agentToolCalls: [],
      isAgentRunning: false,
      currentStep: 1,
      selectedInsight: null,
      selectedTemplate: null,
    }),

  setApiKey: (key) => set({ apiKey: key }),
}));

export default useCampaignStore;
