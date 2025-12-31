import axios from 'axios';
import type {
  Campaign,
  AICreateResponse,
  ApplyBrandResponse,
  RemixResponse,
  Insight,
  Template,
  VenueBrand,
} from '../types/campaign.types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const campaignApi = {
  // AI Campaign Creation
  async createAICampaign(
    insightId: number,
    venueId: number
  ): Promise<Campaign> {
    const response = await api.post<AICreateResponse>('/campaigns/ai-create', {
      insightId,
      venueId,
    });
    return response.data.campaign;
  },

  // Apply Brand to Template
  async applyBrand(
    templateId: number,
    venueId: number
  ): Promise<ApplyBrandResponse> {
    const response = await api.post<ApplyBrandResponse>(
      `/templates/${templateId}/apply-brand`,
      { venueId }
    );
    return response.data;
  },

  // Remix Campaign
  async remixCampaign(
    campaignId: number,
    prompt: string,
    type: 'content' | 'structure'
  ): Promise<RemixResponse> {
    const response = await api.post<RemixResponse>(
      `/campaigns/${campaignId}/remix`,
      { prompt, type }
    );
    return response.data;
  },

  // Get Insights
  async getInsights(venueId: number): Promise<Insight[]> {
    const response = await api.get<{ insights: Insight[] }>(
      `/venues/${venueId}/insights`
    );
    return response.data.insights;
  },

  // Get Templates
  async getTemplates(): Promise<Template[]> {
    const response = await api.get<{ templates: Template[] }>('/templates');
    return response.data.templates;
  },

  // Get Venue Brand
  async getVenueBrand(venueId: number): Promise<VenueBrand | null> {
    try {
      const response = await api.get<{ brand: VenueBrand }>(
        `/venues/${venueId}/brand`
      );
      return response.data.brand;
    } catch {
      return null;
    }
  },

  // Check if venue has brand
  async hasBrand(venueId: number): Promise<boolean> {
    const brand = await this.getVenueBrand(venueId);
    return brand !== null && brand.primaryColour !== null;
  },
};

// Mock API for demo purposes (will be used when backend is not available)
export const mockApi = {
  async createAICampaign(
    insightId: number,
    _venueId: number
  ): Promise<Campaign> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 5000));

    return {
      id: Date.now(),
      name: 'Autumn Orchard Campaign',
      subject: 'Fresh seasonal flavours await at The Orchard',
      previewText:
        'Discover our new autumn menu featuring locally sourced ingredients',
      html: getMockEmailHtml(),
      css: '',
      status: 'draft',
      templateId: 1,
      insightId,
      venueId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },

  async applyBrand(
    _templateId: number,
    _venueId: number
  ): Promise<ApplyBrandResponse> {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return {
      success: true,
      html: getMockEmailHtml(),
      css: '',
      appliedBrand: {
        primaryColour: '#ea00cf',
        secondaryColour: '#333333',
        headingFont: 'Playfair Display',
        bodyFont: 'Inter',
        logoApplied: true,
      },
    };
  },

  async remixCampaign(
    _campaignId: number,
    prompt: string,
    _type: 'content' | 'structure'
  ): Promise<RemixResponse> {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return {
      success: true,
      html: getMockEmailHtml(),
      css: '',
      changes: [`Applied modification: "${prompt}"`],
      remixCount: 1,
    };
  },
};

// Mock email HTML for demo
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

          <!-- Header -->
          <tr>
            <td align="center" style="background-color: #1a1a1a; padding: 30px;">
              <img src="https://placehold.co/200x60/1a1a1a/ea00cf?text=VENUE+LOGO" alt="Venue Logo" style="max-width: 200px; height: auto;">
            </td>
          </tr>

          <!-- Hero Image -->
          <tr>
            <td>
              <img src="https://placehold.co/600x300/ea00cf/ffffff?text=Hero+Image" alt="Autumn Menu" style="width: 100%; height: auto; display: block;">
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h1 style="margin: 0 0 20px; font-size: 28px; color: #1a1a1a; font-family: 'Playfair Display', Georgia, serif;">Fresh Seasonal Flavours Await</h1>
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                As the leaves turn golden, so does our menu. We're thrilled to introduce our new autumn collection, featuring the finest locally sourced ingredients.
              </p>
              <p style="margin: 0 0 30px; font-size: 16px; line-height: 1.6; color: #333333;">
                From hearty roasted root vegetables to delicate pear desserts, each dish celebrates the bounty of the season.
              </p>

              <!-- CTA Button -->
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

          <!-- Footer -->
          <tr>
            <td style="background-color: #1a1a1a; padding: 30px; text-align: center;">
              <p style="margin: 0 0 10px; font-size: 14px; color: #a0a0a0;">
                123 Restaurant Street, London
              </p>
              <p style="margin: 0 0 20px; font-size: 14px; color: #a0a0a0;">
                <a href="#" style="color: #ea00cf; text-decoration: none;">Instagram</a> |
                <a href="#" style="color: #ea00cf; text-decoration: none;">Facebook</a> |
                <a href="#" style="color: #ea00cf; text-decoration: none;">Website</a>
              </p>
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

// Export the appropriate API based on environment
export default process.env.NODE_ENV === 'development' ? mockApi : campaignApi;
