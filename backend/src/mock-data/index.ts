// Mock data for the Campaign V3 prototype
// This simulates what would come from the real nollie database

export interface VenueContext {
  name: string;
  description: string;
  tone: string;
  factualInfo: string[];
  cuisineType: string;
  priceRange: string;
  atmosphere: string;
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

export interface LinkSettings {
  bookingUrl: string;
  websiteUrl: string;
  menuUrl: string;
  eventsUrl: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
  unsubscribeUrl: string;
}

export interface CampaignInsight {
  id: string;
  name: string;
  description: string;
  type: string;
  campaignType: 'announcement' | 'ongoing' | 'automation';
  timing?: string;
  strategy: string;
  targetAudience: string;
  suggestedSubject: string;
  suggestedContent: string[];
  tags: string[];
}

export interface EmailTemplate {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  tags: string[];
  category: string;
  htmlContent: string;
}

// The Autumn Orchard - A seasonal farm-to-table restaurant
export const venues: Record<string, VenueContext> = {
  'autumn-orchard': {
    name: 'The Autumn Orchard',
    description: 'A charming farm-to-table restaurant celebrating seasonal Australian produce in a rustic, warm setting.',
    tone: 'Warm, welcoming, and rustic. Uses seasonal language and emphasizes freshness and local sourcing.',
    factualInfo: [
      'Located in Yarra Valley, Victoria',
      'Open Wednesday to Sunday, 12pm-10pm',
      'Capacity: 80 seated, 120 for events',
      'Award-winning wine list featuring local vineyards',
      'Private dining room available for up to 20 guests',
      'Head Chef: Marcus Chen (ex-Attica)',
    ],
    cuisineType: 'Modern Australian, Farm-to-table',
    priceRange: '$$$',
    atmosphere: 'Rustic elegance with exposed timber, vineyard views, and seasonal floral arrangements',
  },
  'neon-nights': {
    name: 'Neon Nights Bar',
    description: 'A vibrant cocktail bar in the heart of Sydney, known for inventive drinks and lively atmosphere.',
    tone: 'Fun, energetic, and playful. Uses casual language with a touch of sophistication.',
    factualInfo: [
      'Located in Surry Hills, Sydney',
      'Open Tuesday to Saturday, 5pm-2am',
      'Famous for signature cocktails and craft spirits',
      'DJ sets every Friday and Saturday',
      'Happy hour: 5-7pm daily',
      'Award: Best Cocktail Bar Sydney 2024',
    ],
    cuisineType: 'Bar snacks and sharing plates',
    priceRange: '$$',
    atmosphere: 'Neon-lit, intimate booths, industrial-chic decor with a 1980s Miami influence',
  },
};

export const brands: Record<string, VenueBrand> = {
  'autumn-orchard': {
    primaryColor: '#2D5016',      // Forest green
    secondaryColor: '#F5E6D3',    // Warm cream
    accentColor: '#C4A484',       // Autumn gold
    fontHeading: 'Playfair Display',
    fontBody: 'Lora',
    logoUrl: 'https://example.com/logos/autumn-orchard.png',
    websiteUrl: 'https://theautumnorchard.com.au',
  },
  'neon-nights': {
    primaryColor: '#FF1493',      // Hot pink
    secondaryColor: '#000033',    // Dark navy
    accentColor: '#00FFFF',       // Cyan
    fontHeading: 'Bebas Neue',
    fontBody: 'Open Sans',
    logoUrl: 'https://example.com/logos/neon-nights.png',
    websiteUrl: 'https://neonnights.sydney',
  },
};

export const linkSettings: Record<string, LinkSettings> = {
  'autumn-orchard': {
    bookingUrl: 'https://theautumnorchard.com.au/book',
    websiteUrl: 'https://theautumnorchard.com.au',
    menuUrl: 'https://theautumnorchard.com.au/menu',
    eventsUrl: 'https://theautumnorchard.com.au/events',
    socialLinks: {
      instagram: 'https://instagram.com/autumnorchard',
      facebook: 'https://facebook.com/theautumnorchard',
    },
    unsubscribeUrl: 'https://theautumnorchard.com.au/unsubscribe',
  },
  'neon-nights': {
    bookingUrl: 'https://neonnights.sydney/reservations',
    websiteUrl: 'https://neonnights.sydney',
    menuUrl: 'https://neonnights.sydney/cocktails',
    eventsUrl: 'https://neonnights.sydney/whats-on',
    socialLinks: {
      instagram: 'https://instagram.com/neonnightssydney',
      facebook: 'https://facebook.com/neonnights',
      twitter: 'https://twitter.com/neonnights',
    },
    unsubscribeUrl: 'https://neonnights.sydney/unsubscribe',
  },
};

export const insights: CampaignInsight[] = [
  {
    id: 'insight-1',
    name: 'Autumn Orchard Campaign',
    description: 'Launch the new autumn menu with a focus on seasonal produce and local partnerships.',
    type: 'seasonal',
    campaignType: 'announcement',
    timing: 'Thursday 3PM',
    strategy: 'Highlight the change of season and new menu items. Emphasize farm partnerships and the story behind the ingredients.',
    targetAudience: 'Previous diners, newsletter subscribers, and local foodies',
    suggestedSubject: 'Autumn flavours are calling - Reserve your table today',
    suggestedContent: [
      'Introduce the new autumn menu',
      'Feature 2-3 hero dishes with descriptions',
      'Mention seasonal wine pairings',
      'Include a booking CTA with sense of urgency',
    ],
    tags: ['seasonal', 'menu launch', 'autumn'],
  },
  {
    id: 'insight-2',
    name: 'Monday Revival Strategy',
    description: 'Boost your quietest day with targeted promotions for regulars who haven\'t visited in 2+ weeks.',
    type: 'engagement',
    campaignType: 'ongoing',
    timing: 'Every Monday 10AM',
    strategy: 'Offer a special Monday incentive to regular customers who haven\'t visited recently. Create FOMO with limited availability.',
    targetAudience: 'Regulars who haven\'t visited in 14+ days',
    suggestedSubject: 'We miss you - Here\'s something special for Monday',
    suggestedContent: [
      'Personalized greeting acknowledging their absence',
      'Exclusive Monday-only offer',
      'Limited availability messaging',
      'Easy booking link',
    ],
    tags: ['retention', 'monday', 'regulars'],
  },
  {
    id: 'insight-3',
    name: 'Happy Hour Heroes',
    description: 'Drive early evening traffic with cocktail specials for your most engaged customers.',
    type: 'promotion',
    campaignType: 'ongoing',
    timing: 'Weekdays 2PM',
    strategy: 'Target engaged customers with happy hour specials. Emphasize the social aspect and new cocktail additions.',
    targetAudience: 'Engaged customers, cocktail enthusiasts, young professionals',
    suggestedSubject: 'Your table is waiting - Happy Hour starts at 5pm',
    suggestedContent: [
      'Highlight happy hour timing and specials',
      'Feature 1-2 signature cocktails',
      'Mention food pairings',
      'Social proof - mention popularity',
    ],
    tags: ['happy hour', 'cocktails', 'promotion'],
  },
];

export const templates: EmailTemplate[] = [
  {
    id: 'template-1',
    name: 'Fresh This Week',
    description: 'Weekly specials featuring your best dishes with mouth-watering hero imagery',
    imageUrl: '',
    tags: ['weekly', 'specials', 'food'],
    category: 'promotion',
    htmlContent: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
    <tr>
      <td style="padding: 20px; text-align: center; background-color: {{primaryColor}};">
        <img src="{{logoUrl}}" alt="{{venueName}}" style="max-height: 60px;" />
      </td>
    </tr>
    <tr>
      <td style="padding: 0;">
        <img src="{{heroImage}}" alt="Weekly Special" style="width: 100%; display: block;" />
      </td>
    </tr>
    <tr>
      <td style="padding: 40px 30px; text-align: center;">
        <h1 style="margin: 0 0 20px; font-size: 28px; color: #1a1a1a;">{{headline}}</h1>
        <p style="margin: 0 0 30px; font-size: 16px; line-height: 1.6; color: #666666;">{{bodyText}}</p>
        <a href="{{ctaUrl}}" style="display: inline-block; padding: 14px 40px; background-color: {{accentColor}}; color: #ffffff; text-decoration: none; border-radius: 4px; font-weight: bold;">{{ctaText}}</a>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px; background-color: #f9f9f9; text-align: center;">
        <p style="margin: 0 0 15px; font-size: 14px; color: #999999;">{{venueName}}</p>
        <p style="margin: 0; font-size: 12px; color: #999999;">
          <a href="{{unsubscribeUrl}}" style="color: #999999;">Unsubscribe</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`,
  },
  {
    id: 'template-2',
    name: 'Happy Hour Heroes',
    description: 'Vibrant cocktail specials with eye-catching drink photography',
    imageUrl: '',
    tags: ['happy hour', 'drinks', 'cocktails', 'bar', 'specials'],
    category: 'promotion',
    htmlContent: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #1a1a1a;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #262626;">
    <tr>
      <td style="padding: 20px; text-align: center;">
        <img src="{{logoUrl}}" alt="{{venueName}}" style="max-height: 60px;" />
      </td>
    </tr>
    <tr>
      <td style="padding: 40px 30px; text-align: center;">
        <h1 style="margin: 0 0 10px; font-size: 36px; color: {{accentColor}}; text-transform: uppercase;">Happy Hour</h1>
        <p style="margin: 0 0 30px; font-size: 18px; color: #ffffff;">{{subheadline}}</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 0;">
        <img src="{{heroImage}}" alt="Cocktails" style="width: 100%; display: block;" />
      </td>
    </tr>
    <tr>
      <td style="padding: 40px 30px; text-align: center;">
        <p style="margin: 0 0 30px; font-size: 16px; line-height: 1.6; color: #cccccc;">{{bodyText}}</p>
        <a href="{{ctaUrl}}" style="display: inline-block; padding: 14px 40px; background-color: {{primaryColor}}; color: #ffffff; text-decoration: none; border-radius: 4px; font-weight: bold;">{{ctaText}}</a>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px; text-align: center;">
        <p style="margin: 0 0 15px; font-size: 14px; color: #666666;">{{venueName}}</p>
        <p style="margin: 0; font-size: 12px; color: #666666;">
          <a href="{{unsubscribeUrl}}" style="color: #666666;">Unsubscribe</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`,
  },
  {
    id: 'template-3',
    name: 'Seasonal Spotlight',
    description: 'Highlight seasonal menu items and limited-time offerings',
    imageUrl: '',
    tags: ['seasonal', 'menu', 'limited'],
    category: 'seasonal',
    htmlContent: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Georgia, serif; background-color: #f5f0e8;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
    <tr>
      <td style="padding: 30px; text-align: center; background-color: {{primaryColor}};">
        <img src="{{logoUrl}}" alt="{{venueName}}" style="max-height: 60px;" />
      </td>
    </tr>
    <tr>
      <td style="padding: 40px 30px; text-align: center;">
        <p style="margin: 0 0 10px; font-size: 14px; color: {{accentColor}}; text-transform: uppercase; letter-spacing: 2px;">{{season}} Collection</p>
        <h1 style="margin: 0 0 20px; font-size: 32px; color: #1a1a1a; font-weight: normal;">{{headline}}</h1>
        <p style="margin: 0; font-size: 16px; line-height: 1.6; color: #666666;">{{intro}}</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 0;">
        <img src="{{heroImage}}" alt="Seasonal Dish" style="width: 100%; display: block;" />
      </td>
    </tr>
    <tr>
      <td style="padding: 40px 30px;">
        <p style="margin: 0 0 30px; font-size: 16px; line-height: 1.8; color: #444444; text-align: center;">{{bodyText}}</p>
        <div style="text-align: center;">
          <a href="{{ctaUrl}}" style="display: inline-block; padding: 14px 40px; background-color: {{accentColor}}; color: #ffffff; text-decoration: none; font-weight: bold;">{{ctaText}}</a>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px; background-color: {{secondaryColor}}; text-align: center;">
        <p style="margin: 0 0 10px; font-size: 14px; color: #666666;">{{venueName}}</p>
        <p style="margin: 0; font-size: 12px; color: #999999;">
          <a href="{{unsubscribeUrl}}" style="color: #999999;">Unsubscribe</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`,
  },
];

// Helper function to get venue data
export function getVenueData(venueId: string = 'autumn-orchard') {
  return {
    context: venues[venueId] || venues['autumn-orchard'],
    brand: brands[venueId] || brands['autumn-orchard'],
    links: linkSettings[venueId] || linkSettings['autumn-orchard'],
  };
}

export function getInsight(insightId: string) {
  return insights.find(i => i.id === insightId) || insights[0];
}

export function getTemplate(templateId: string) {
  return templates.find(t => t.id === templateId) || templates[0];
}

export function searchTemplates(query: string) {
  const lowerQuery = query.toLowerCase();
  return templates.filter(t =>
    t.name.toLowerCase().includes(lowerQuery) ||
    t.description.toLowerCase().includes(lowerQuery) ||
    t.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}
