/**
 * Mock campaign functions for Campaign V3 prototype
 */

import { mockInsights, mockBrands, mockVenues } from './venues';

export interface MockCampaign {
  id: number;
  name: string;
  subject: string;
  previewText: string;
  html: string;
  css: string;
  status: 'draft' | 'scheduled' | 'sent';
  templateId: number;
  insightId: number;
  venueId: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Mock AI campaign creation
 * Simulates the full AI generation process
 */
export async function mockCampaignCreate(
  insightId: number,
  venueId: number
): Promise<MockCampaign> {
  // Simulate processing time with progress steps
  await new Promise((resolve) => setTimeout(resolve, 5000));

  const insight = mockInsights.find((i) => i.id === insightId);
  const brand = mockBrands.find((b) => b.venueId === venueId);
  const venue = mockVenues.find((v) => v.id === venueId);

  if (!insight || !venue) {
    throw new Error('INSIGHT_OR_VENUE_NOT_FOUND');
  }

  if (!brand) {
    throw new Error('BRAND_REQUIRED');
  }

  // Generate mock campaign based on insight
  const campaign: MockCampaign = {
    id: Date.now(),
    name: insight.title,
    subject: generateSubject(insight, venue),
    previewText: generatePreviewText(insight),
    html: generateEmailHtml(insight, venue, brand.data),
    css: '',
    status: 'draft',
    templateId: 4, // Seasonal template
    insightId,
    venueId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return campaign;
}

/**
 * Mock remix function
 */
export async function mockRemix(
  _campaignId: number,
  prompt: string,
  _type: 'content' | 'structure'
): Promise<{
  html: string;
  css: string;
  changes: string[];
}> {
  // Simulate processing
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // For demo, just return modified content with the change noted
  const changes = [`Applied modification: "${prompt}"`];

  // Get base HTML and make a mock modification
  const html = generateEmailHtml(
    mockInsights[0],
    mockVenues[0],
    mockBrands[0].data
  );

  return {
    html,
    css: '',
    changes,
  };
}

function generateSubject(
  insight: typeof mockInsights[0],
  venue: typeof mockVenues[0]
): string {
  // Generate a subject line based on insight
  const subjects: Record<string, string> = {
    'Autumn Orchard Campaign': `Fresh seasonal flavours await at ${venue.name}`,
    'Sunday Roast Revival': `Award-winning Sunday roasts - book your table at ${venue.name}`,
    'Neon New Year': `NYE at ${venue.name} - Limited tickets remaining!`,
  };

  return subjects[insight.title] || `News from ${venue.name}`;
}

function generatePreviewText(insight: typeof mockInsights[0]): string {
  // Use the first key message as preview text
  return insight.keyMessages[0] || insight.description.substring(0, 100);
}

function generateEmailHtml(
  insight: typeof mockInsights[0],
  venue: typeof mockVenues[0],
  brand: typeof mockBrands[0]['data']
): string {
  const primaryColour = brand.primaryColour;
  const secondaryColour = brand.secondaryColour || '#333333';
  const bgColour = brand.backgroundColour || '#ffffff';
  const headingFont = brand.headingFont;
  const bodyFont = brand.bodyFont;
  const logoUrl = brand.logoUrl || 'https://placehold.co/200x60/1a1a1a/ffffff?text=LOGO';

  // Build key messages HTML
  const keyMessagesHtml = insight.keyMessages
    .map(
      (msg) => `
      <li style="margin: 0 0 10px; font-size: 16px; line-height: 1.6; color: #333333;">
        ${msg}
      </li>
    `
    )
    .join('');

  // Build social links
  const socialLinks = [];
  if (venue.links.instagramUrl)
    socialLinks.push(
      `<a href="${venue.links.instagramUrl}" style="color: ${primaryColour}; text-decoration: none;">Instagram</a>`
    );
  if (venue.links.facebookUrl)
    socialLinks.push(
      `<a href="${venue.links.facebookUrl}" style="color: ${primaryColour}; text-decoration: none;">Facebook</a>`
    );
  if (venue.links.websiteUrl)
    socialLinks.push(
      `<a href="${venue.links.websiteUrl}" style="color: ${primaryColour}; text-decoration: none;">Website</a>`
    );

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(headingFont)}:wght@400;600;700&family=${encodeURIComponent(bodyFont)}:wght@400;500;600&display=swap" rel="stylesheet">
</head>
<body style="margin: 0; padding: 0; background-color: #f5f5f5; font-family: '${bodyFont}', Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: ${bgColour}; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">

          <!-- Header with Logo -->
          <tr>
            <td align="center" style="background-color: #1a1a1a; padding: 30px;">
              <a href="${venue.links.websiteUrl || '#'}">
                <img src="${logoUrl}" alt="${venue.name}" style="max-width: 200px; height: auto; display: block;">
              </a>
            </td>
          </tr>

          <!-- Hero Image -->
          <tr>
            <td>
              <img src="https://placehold.co/600x300/${primaryColour.replace('#', '')}/${bgColour.replace('#', '')}?text=${encodeURIComponent(insight.title.toUpperCase())}" alt="${insight.title}" style="width: 100%; height: auto; display: block;">
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h1 style="margin: 0 0 20px; font-size: 32px; color: #1a1a1a; font-family: '${headingFont}', Georgia, serif; font-weight: 700;">
                ${insight.title}
              </h1>

              <p style="margin: 0 0 25px; font-size: 16px; line-height: 1.7; color: #333333;">
                ${insight.description}
              </p>

              <!-- Key Messages -->
              <ul style="margin: 0 0 30px; padding-left: 20px;">
                ${keyMessagesHtml}
              </ul>

              <!-- CTA Button -->
              <table cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td align="center" style="background-color: ${primaryColour}; border-radius: 6px;">
                    <a href="${venue.links.bookingUrl || '#'}" style="display: inline-block; padding: 16px 40px; font-size: 16px; font-weight: 600; color: #ffffff; text-decoration: none; font-family: '${bodyFont}', Arial, sans-serif;">
                      Book Your Table
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Secondary CTA / Menu Link -->
          <tr>
            <td align="center" style="padding: 0 30px 40px;">
              <a href="${venue.links.menuUrl || '#'}" style="font-size: 14px; color: ${primaryColour}; text-decoration: underline;">
                View our full menu
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #1a1a1a; padding: 30px; text-align: center;">
              <p style="margin: 0 0 10px; font-size: 14px; color: #a0a0a0;">
                ${venue.name}
              </p>
              <p style="margin: 0 0 20px; font-size: 14px; color: #a0a0a0;">
                ${socialLinks.join(' | ')}
              </p>
              <p style="margin: 0; font-size: 12px; color: #666666;">
                <a href="#" style="color: #666666; text-decoration: underline;">Unsubscribe</a> |
                <a href="#" style="color: #666666; text-decoration: underline;">View in browser</a>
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
