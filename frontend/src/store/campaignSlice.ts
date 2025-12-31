import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { campaignApi } from '../services/api';
import type { Campaign, Insight, Template, RemixHistory } from '../types/campaign.types';

interface CampaignState {
  // Current campaign being created/edited
  currentCampaign: Campaign | null;

  // AI creation state
  aiCreation: {
    status: 'idle' | 'loading' | 'success' | 'error';
    progress: string;
    error: string | null;
  };

  // Brand application state
  brandApplication: {
    status: 'idle' | 'loading' | 'success' | 'error';
    error: string | null;
  };

  // Remix state
  remix: {
    status: 'idle' | 'loading' | 'success' | 'error';
    history: RemixHistory[];
    count: number;
    maxCount: number;
    error: string | null;
  };

  // Selected insight and template
  selectedInsight: Insight | null;
  selectedTemplate: Template | null;

  // Demo data
  insights: Insight[];
  templates: Template[];
}

const initialState: CampaignState = {
  currentCampaign: null,
  aiCreation: {
    status: 'idle',
    progress: '',
    error: null,
  },
  brandApplication: {
    status: 'idle',
    error: null,
  },
  remix: {
    status: 'idle',
    history: [],
    count: 0,
    maxCount: 10,
    error: null,
  },
  selectedInsight: null,
  selectedTemplate: null,
  insights: [],
  templates: [],
};

// Async thunks
export const createAICampaign = createAsyncThunk(
  'campaign/createAI',
  async (
    { insightId, venueId }: { insightId: number; venueId: number },
    { dispatch, rejectWithValue }
  ) => {
    try {
      // Update progress as we go
      dispatch(setAIProgress('Analysing campaign strategy...'));
      await new Promise((r) => setTimeout(r, 1000));

      dispatch(setAIProgress('Selecting template...'));
      await new Promise((r) => setTimeout(r, 1000));

      dispatch(setAIProgress('Generating content...'));
      await new Promise((r) => setTimeout(r, 2000));

      dispatch(setAIProgress('Applying your brand...'));
      await new Promise((r) => setTimeout(r, 1500));

      dispatch(setAIProgress('Finalising campaign...'));

      const result = await campaignApi.createAICampaign(insightId, venueId);
      return result;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to create campaign'
      );
    }
  }
);

export const applyBrand = createAsyncThunk(
  'campaign/applyBrand',
  async (
    { templateId, venueId }: { templateId: number; venueId: number },
    { rejectWithValue }
  ) => {
    try {
      const result = await campaignApi.applyBrand(templateId, venueId);
      return result;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to apply brand'
      );
    }
  }
);

export const remixCampaign = createAsyncThunk(
  'campaign/remix',
  async (
    {
      campaignId,
      prompt,
      type,
    }: { campaignId: number; prompt: string; type: 'content' | 'structure' },
    { rejectWithValue }
  ) => {
    try {
      const result = await campaignApi.remixCampaign(campaignId, prompt, type);
      return result;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to remix campaign'
      );
    }
  }
);

const campaignSlice = createSlice({
  name: 'campaign',
  initialState,
  reducers: {
    setSelectedInsight: (state, action: PayloadAction<Insight | null>) => {
      state.selectedInsight = action.payload;
    },
    setSelectedTemplate: (state, action: PayloadAction<Template | null>) => {
      state.selectedTemplate = action.payload;
    },
    setCurrentCampaign: (state, action: PayloadAction<Campaign | null>) => {
      state.currentCampaign = action.payload;
    },
    setAIProgress: (state, action: PayloadAction<string>) => {
      state.aiCreation.progress = action.payload;
    },
    resetAICreation: (state) => {
      state.aiCreation = initialState.aiCreation;
    },
    resetRemix: (state) => {
      state.remix = initialState.remix;
    },
    setInsights: (state, action: PayloadAction<Insight[]>) => {
      state.insights = action.payload;
    },
    setTemplates: (state, action: PayloadAction<Template[]>) => {
      state.templates = action.payload;
    },
  },
  extraReducers: (builder) => {
    // AI Campaign Creation
    builder
      .addCase(createAICampaign.pending, (state) => {
        state.aiCreation.status = 'loading';
        state.aiCreation.error = null;
      })
      .addCase(createAICampaign.fulfilled, (state, action) => {
        state.aiCreation.status = 'success';
        state.currentCampaign = action.payload;
      })
      .addCase(createAICampaign.rejected, (state, action) => {
        state.aiCreation.status = 'error';
        state.aiCreation.error = action.payload as string;
      });

    // Brand Application
    builder
      .addCase(applyBrand.pending, (state) => {
        state.brandApplication.status = 'loading';
        state.brandApplication.error = null;
      })
      .addCase(applyBrand.fulfilled, (state, action) => {
        state.brandApplication.status = 'success';
        if (state.selectedTemplate) {
          state.selectedTemplate = {
            ...state.selectedTemplate,
            html: action.payload.html,
            css: action.payload.css,
          };
        }
      })
      .addCase(applyBrand.rejected, (state, action) => {
        state.brandApplication.status = 'error';
        state.brandApplication.error = action.payload as string;
      });

    // Remix
    builder
      .addCase(remixCampaign.pending, (state) => {
        state.remix.status = 'loading';
        state.remix.error = null;
      })
      .addCase(remixCampaign.fulfilled, (state, action) => {
        state.remix.status = 'success';
        state.remix.count += 1;
        state.remix.history.push({
          timestamp: new Date().toISOString(),
          prompt: action.meta.arg.prompt,
          changes: action.payload.changes,
        });
        if (state.currentCampaign) {
          state.currentCampaign = {
            ...state.currentCampaign,
            html: action.payload.html,
            css: action.payload.css,
          };
        }
      })
      .addCase(remixCampaign.rejected, (state, action) => {
        state.remix.status = 'error';
        state.remix.error = action.payload as string;
      });
  },
});

export const {
  setSelectedInsight,
  setSelectedTemplate,
  setCurrentCampaign,
  setAIProgress,
  resetAICreation,
  resetRemix,
  setInsights,
  setTemplates,
} = campaignSlice.actions;

export default campaignSlice.reducer;
