// Campaign types for Campaign V3 prototype

export interface Campaign {
  id: number;
  name: string;
  subject: string;
  previewText: string;
  html: string;
  css: string;
  status: 'draft' | 'scheduled' | 'sent';
  templateId: number;
  insightId?: number;
  venueId: number;
  createdAt: string;
  updatedAt: string;
}

export interface Insight {
  id: number;
  title: string;
  description: string;
  strategy: string;
  keyMessages: string[];
  suggestedAudience: string;
  suggestedTiming: string;
  keywords: string[];
  eventDate?: string;
  status: 'active' | 'used' | 'dismissed';
}

export interface Template {
  id: number;
  name: string;
  description: string;
  html: string;
  css: string;
  thumbnailUrl: string;
  keywords: string[];
  category: string;
}

export interface VenueBrand {
  primaryColour: string;
  secondaryColour: string | null;
  backgroundColour: string | null;
  headingFont: string;
  bodyFont: string;
  logoUrl: string | null;
  logoWidth: number | null;
  confidence: number;
}

export interface VenueContext {
  tone: string;
  description: string;
  factualStatements: string[];
}

export interface LinkSettings {
  bookingUrl: string | null;
  websiteUrl: string | null;
  menuUrl: string | null;
  eventsUrl: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  tiktokUrl: string | null;
}

export interface RemixHistory {
  timestamp: string;
  prompt: string;
  changes: string[];
}

// API response types
export interface AICreateResponse {
  success: boolean;
  campaign: Campaign;
  redirectUrl: string;
  processingTime: number;
}

export interface ApplyBrandResponse {
  success: boolean;
  html: string;
  css: string;
  appliedBrand: {
    primaryColour: string;
    secondaryColour: string | null;
    headingFont: string;
    bodyFont: string;
    logoApplied: boolean;
  };
}

export interface RemixResponse {
  success: boolean;
  html: string;
  css: string;
  subject?: string;
  changes: string[];
  remixCount: number;
}

// Analysis types (for schedule page)
export interface CampaignAnalysis {
  spamScore: number;
  readability: number;
  subjectLineScore: number;
  linksValid: boolean;
  totalRecipients: number;
}
