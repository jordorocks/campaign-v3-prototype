/**
 * Mock venue data for Campaign V3 prototype
 */

export interface MockVenue {
  id: number;
  name: string;
  tone: string;
  description: string;
  factualStatements: string[];
  links: {
    bookingUrl: string | null;
    bookingPlatform: 'opentable' | 'resdiary' | 'sevenrooms' | 'quandoo' | 'thefork' | 'custom' | null;
    websiteUrl: string | null;
    menuUrl: string | null;
    eventsUrl: string | null;
    instagramUrl: string | null;
    facebookUrl: string | null;
    tiktokUrl: string | null;
    twitterUrl: string | null;
    linkedinUrl: string | null;
  };
  socialIconStyle: 'light' | 'dark' | 'brand' | 'monochrome' | 'outline';
  showSocialInEmails: boolean;
}

export interface MockInsight {
  id: number;
  venueId: number;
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

export interface MockBrand {
  venueId: number;
  data: {
    primaryColour: string;
    secondaryColour: string | null;
    backgroundColour: string | null;
    headingFont: string;
    bodyFont: string;
    logoUrl: string | null;
    logoWidth: number | null;
    confidence: number;
  };
}

export const mockVenues: MockVenue[] = [
  {
    id: 1,
    name: 'The Autumn Orchard',
    tone: 'friendly and warm',
    description:
      'A cosy neighbourhood restaurant serving seasonal British cuisine with a focus on locally sourced ingredients. Known for our warm hospitality and relaxed atmosphere.',
    factualStatements: [
      'Open Tuesday to Sunday, 12pm - 10pm',
      'Located in the heart of Camden',
      'All produce sourced within 50 miles',
      'Award-winning Sunday roasts',
    ],
    links: {
      bookingUrl: 'https://www.opentable.co.uk/the-autumn-orchard',
      bookingPlatform: 'opentable',
      websiteUrl: 'https://theautumnorchard.co.uk',
      menuUrl: 'https://theautumnorchard.co.uk/menu',
      eventsUrl: 'https://theautumnorchard.co.uk/events',
      instagramUrl: 'https://instagram.com/autumnorchard',
      facebookUrl: 'https://facebook.com/autumnorchard',
      tiktokUrl: null,
      twitterUrl: null,
      linkedinUrl: null,
    },
    socialIconStyle: 'dark',
    showSocialInEmails: true,
  },
  {
    id: 2,
    name: 'Neon Nights Bar',
    tone: 'playful and energetic',
    description:
      'An electric cocktail bar bringing the vibrant energy of Tokyo nightlife to London. Creative cocktails, neon-lit interiors, and late-night vibes.',
    factualStatements: [
      'Open Wednesday to Saturday, 6pm - 2am',
      'Located in Shoreditch',
      'Over 100 signature cocktails',
      'Live DJ every Friday and Saturday',
    ],
    links: {
      bookingUrl: 'https://www.sevenrooms.com/reservations/neonnights',
      bookingPlatform: 'sevenrooms',
      websiteUrl: 'https://neonnights.co.uk',
      menuUrl: 'https://neonnights.co.uk/cocktails',
      eventsUrl: 'https://neonnights.co.uk/events',
      instagramUrl: 'https://instagram.com/neonnightsbar',
      facebookUrl: 'https://facebook.com/neonnightsbar',
      tiktokUrl: 'https://tiktok.com/@neonnightsbar',
      twitterUrl: 'https://x.com/neonnightsbar',
      linkedinUrl: null,
    },
    socialIconStyle: 'brand',
    showSocialInEmails: true,
  },
];

export const mockInsights: MockInsight[] = [
  {
    id: 1,
    venueId: 1,
    title: 'Autumn Orchard Campaign',
    description:
      "Autumn orchards truly offer a unique sensory experience - capturing that seasonal atmosphere while highlighting partnerships with nearby orchards and cider houses. The 'Orchard to Table' journey focusing on seasonal produce, new menu items, and special autumn events will create a compelling narrative.",
    strategy:
      "Launch an 'Orchard to Table' campaign featuring a seasonal autumn menu featuring locally sourced produce. Partner with nearby orchards for exclusive apple varieties and cider pairings. Host weekend foraging experiences.",
    keyMessages: [
      'New autumn menu launching October 15th',
      'Exclusive partnership with Kent orchards',
      'Weekend foraging experiences available',
      'Limited-time cider flight pairings',
    ],
    suggestedAudience: 'Foodies and local community members',
    suggestedTiming: 'Send mid-week, 11am-1pm for lunch consideration',
    keywords: ['autumn', 'seasonal', 'menu', 'local', 'orchard', 'farm-to-table'],
    status: 'active',
  },
  {
    id: 2,
    venueId: 1,
    title: 'Sunday Roast Revival',
    description:
      'Your award-winning Sunday roasts are a key differentiator. A focused campaign reminding customers why your roasts are special could drive weekend bookings.',
    strategy:
      'Highlight the award-winning Sunday roast with mouth-watering imagery and customer testimonials. Create urgency with limited booking availability.',
    keyMessages: [
      'Award-winning Sunday roasts',
      'Tables filling up fast',
      'Bring the family together',
      'New winter sides added',
    ],
    suggestedAudience: 'Families and groups',
    suggestedTiming: 'Send Thursday/Friday for weekend planning',
    keywords: ['sunday', 'roast', 'family', 'weekend', 'british', 'traditional'],
    status: 'active',
  },
  {
    id: 3,
    venueId: 2,
    title: 'Neon New Year',
    description:
      "New Year's Eve is your biggest night - a campaign showcasing the electric atmosphere and exclusive cocktail menu could drive ticket sales.",
    strategy:
      "Create FOMO with glimpses of last year's celebrations. Announce the limited-edition New Year's cocktail menu and VIP package options.",
    keyMessages: [
      "New Year's Eve tickets now available",
      'Limited VIP tables remaining',
      'Exclusive countdown cocktail menu',
      'DJ lineup announced',
    ],
    suggestedAudience: 'Party-goers aged 25-40',
    suggestedTiming: 'Send evening, 7pm-9pm when planning nightlife',
    keywords: ['new year', 'party', 'cocktails', 'nightlife', 'celebration', 'tickets'],
    eventDate: '2025-12-31',
    status: 'active',
  },
];

export const mockBrands: MockBrand[] = [
  {
    venueId: 1,
    data: {
      primaryColour: '#4a5d23', // Earthy green
      secondaryColour: '#d4a574', // Warm amber
      backgroundColour: '#faf9f6', // Off-white
      headingFont: 'Playfair Display',
      bodyFont: 'Inter',
      logoUrl: 'https://placehold.co/200x60/4a5d23/ffffff?text=AUTUMN+ORCHARD',
      logoWidth: 200,
      confidence: 85,
    },
  },
  {
    venueId: 2,
    data: {
      primaryColour: '#ff00ff', // Neon pink
      secondaryColour: '#00ffff', // Cyan
      backgroundColour: '#0a0a0a', // Near black
      headingFont: 'Space Grotesk',
      bodyFont: 'Inter',
      logoUrl: 'https://placehold.co/200x60/0a0a0a/ff00ff?text=NEON+NIGHTS',
      logoWidth: 200,
      confidence: 92,
    },
  },
];
