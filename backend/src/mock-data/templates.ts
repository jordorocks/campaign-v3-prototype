/**
 * Mock template data for Campaign V3 prototype
 */

export interface MockTemplate {
  id: number;
  name: string;
  description: string;
  html: string;
  css: string;
  thumbnailUrl: string;
  keywords: string[];
  category: string;
}

export const mockTemplates: MockTemplate[] = [
  {
    id: 1,
    name: 'Fresh This Week',
    description:
      'Weekly specials featuring your best dishes with mouth-watering hero imagery',
    html: getTemplateHtml('fresh-this-week'),
    css: '',
    thumbnailUrl: 'https://placehold.co/300x400/1a1a1a/ea00cf?text=Fresh+This+Week',
    keywords: ['weekly', 'specials', 'menu', 'seasonal', 'dishes', 'food'],
    category: 'Menu Updates',
  },
  {
    id: 2,
    name: 'Happy Hour Heroes',
    description:
      'Vibrant cocktail specials with eye-catching drink photography',
    html: getTemplateHtml('happy-hour'),
    css: '',
    thumbnailUrl: 'https://placehold.co/300x400/1a1a1a/00ffff?text=Happy+Hour',
    keywords: ['happy hour', 'drinks', 'cocktails', 'bar', 'specials'],
    category: 'Promotions',
  },
  {
    id: 3,
    name: 'Event Announcement',
    description:
      'Bold event promotion with date, time, and booking call-to-action',
    html: getTemplateHtml('event'),
    css: '',
    thumbnailUrl: 'https://placehold.co/300x400/1a1a1a/ffd700?text=Event',
    keywords: ['event', 'announcement', 'party', 'celebration', 'booking'],
    category: 'Events',
  },
  {
    id: 4,
    name: 'Seasonal Launch',
    description: 'New season menu launch with seasonal imagery and highlights',
    html: getTemplateHtml('seasonal'),
    css: '',
    thumbnailUrl: 'https://placehold.co/300x400/1a1a1a/ff6b6b?text=Seasonal',
    keywords: ['seasonal', 'autumn', 'winter', 'spring', 'summer', 'menu', 'launch'],
    category: 'Menu Updates',
  },
];

function getTemplateHtml(type: string): string {
  // Base template structure
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #f5f5f5; font-family: Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden;">

          <!-- Header with Logo -->
          <tr>
            <td align="center" style="background-color: #1a1a1a; padding: 30px;">
              <img src="https://placehold.co/200x60/1a1a1a/ffffff?text=YOUR+LOGO" alt="Logo" style="max-width: 200px; height: auto;">
            </td>
          </tr>

          <!-- Hero Image -->
          <tr>
            <td>
              <img src="https://placehold.co/600x300/ea00cf/ffffff?text=${encodeURIComponent(type.toUpperCase())}+HERO" alt="Hero" style="width: 100%; height: auto; display: block;">
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h1 style="margin: 0 0 20px; font-size: 28px; color: #1a1a1a;">
                [Headline Goes Here]
              </h1>
              <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #333333;">
                [Your main message content will appear here. This template is designed for ${type} campaigns.]
              </p>
              <p style="margin: 0 0 30px; font-size: 16px; line-height: 1.6; color: #333333;">
                [Secondary message or details can go here to support your main content.]
              </p>

              <!-- CTA Button -->
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="background-color: #ea00cf; border-radius: 6px;">
                    <a href="#" style="display: inline-block; padding: 14px 30px; font-size: 16px; font-weight: 600; color: #ffffff; text-decoration: none;">
                      [Call to Action]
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
                [Venue Address]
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

// Mock brand application
export async function mockApplyBrand(
  templateId: number,
  _venueId: number
): Promise<{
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
}> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const template = mockTemplates.find((t) => t.id === templateId);

  if (!template) {
    throw new Error('TEMPLATE_NOT_FOUND');
  }

  // Apply mock brand colours (earthy green theme)
  const brandedHtml = template.html
    .replace(/#ea00cf/gi, '#4a5d23') // Primary colour
    .replace(/#1a1a1a/gi, '#2d3b1a') // Header/footer background
    .replace(
      /YOUR\+LOGO/g,
      'AUTUMN+ORCHARD'
    );

  return {
    success: true,
    html: brandedHtml,
    css: '',
    appliedBrand: {
      primaryColour: '#4a5d23',
      secondaryColour: '#d4a574',
      headingFont: 'Playfair Display',
      bodyFont: 'Inter',
      logoApplied: true,
    },
  };
}
