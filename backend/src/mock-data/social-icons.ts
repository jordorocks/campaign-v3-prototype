/**
 * Social Icons Library
 *
 * Pre-configured social media icons in multiple color schemes for email templates.
 * These are served as hosted images that can be embedded directly in HTML emails.
 *
 * In production, these would be hosted on a CDN (e.g., CloudFront).
 * For the prototype, we use placeholder URLs.
 */

export interface SocialIcon {
  platform: string;
  name: string;
  baseUrl: string; // The social media platform URL pattern
}

export interface IconScheme {
  id: string;
  name: string;
  description: string;
  background: string;
  iconColor: string;
  borderRadius: string;
  // In production, these would be actual hosted image URLs
  icons: Record<string, string>;
}

// Supported social platforms
export const socialPlatforms: SocialIcon[] = [
  {
    platform: 'instagram',
    name: 'Instagram',
    baseUrl: 'https://instagram.com/',
  },
  {
    platform: 'facebook',
    name: 'Facebook',
    baseUrl: 'https://facebook.com/',
  },
  {
    platform: 'tiktok',
    name: 'TikTok',
    baseUrl: 'https://tiktok.com/@',
  },
  {
    platform: 'twitter',
    name: 'X (Twitter)',
    baseUrl: 'https://x.com/',
  },
  {
    platform: 'linkedin',
    name: 'LinkedIn',
    baseUrl: 'https://linkedin.com/company/',
  },
  {
    platform: 'youtube',
    name: 'YouTube',
    baseUrl: 'https://youtube.com/@',
  },
];

// Icon color schemes available for email templates
export const iconSchemes: IconScheme[] = [
  {
    id: 'light',
    name: 'Light',
    description: 'White background with dark icons - for dark email backgrounds',
    background: '#ffffff',
    iconColor: '#1a1a1a',
    borderRadius: '8px',
    icons: {
      instagram: '/icons/social/light/instagram.png',
      facebook: '/icons/social/light/facebook.png',
      tiktok: '/icons/social/light/tiktok.png',
      twitter: '/icons/social/light/twitter.png',
      linkedin: '/icons/social/light/linkedin.png',
      youtube: '/icons/social/light/youtube.png',
    },
  },
  {
    id: 'dark',
    name: 'Dark',
    description: 'Dark background with white icons - for light email backgrounds',
    background: '#1a1a1a',
    iconColor: '#ffffff',
    borderRadius: '8px',
    icons: {
      instagram: '/icons/social/dark/instagram.png',
      facebook: '/icons/social/dark/facebook.png',
      tiktok: '/icons/social/dark/tiktok.png',
      twitter: '/icons/social/dark/twitter.png',
      linkedin: '/icons/social/dark/linkedin.png',
      youtube: '/icons/social/dark/youtube.png',
    },
  },
  {
    id: 'brand',
    name: 'Brand',
    description: 'nollie brand color (magenta) background with white icons',
    background: '#ea00cf',
    iconColor: '#ffffff',
    borderRadius: '8px',
    icons: {
      instagram: '/icons/social/brand/instagram.png',
      facebook: '/icons/social/brand/facebook.png',
      tiktok: '/icons/social/brand/tiktok.png',
      twitter: '/icons/social/brand/twitter.png',
      linkedin: '/icons/social/brand/linkedin.png',
      youtube: '/icons/social/brand/youtube.png',
    },
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    description: 'Subtle grey icons - for minimal designs',
    background: '#333333',
    iconColor: '#888888',
    borderRadius: '8px',
    icons: {
      instagram: '/icons/social/monochrome/instagram.png',
      facebook: '/icons/social/monochrome/facebook.png',
      tiktok: '/icons/social/monochrome/tiktok.png',
      twitter: '/icons/social/monochrome/twitter.png',
      linkedin: '/icons/social/monochrome/linkedin.png',
      youtube: '/icons/social/monochrome/youtube.png',
    },
  },
  {
    id: 'outline',
    name: 'Outline',
    description: 'Transparent background with bordered icons',
    background: 'transparent',
    iconColor: '#ffffff',
    borderRadius: '8px',
    icons: {
      instagram: '/icons/social/outline/instagram.png',
      facebook: '/icons/social/outline/facebook.png',
      tiktok: '/icons/social/outline/tiktok.png',
      twitter: '/icons/social/outline/twitter.png',
      linkedin: '/icons/social/outline/linkedin.png',
      youtube: '/icons/social/outline/youtube.png',
    },
  },
];

/**
 * Generate HTML for social icons in an email footer
 */
export function generateSocialIconsHTML(
  venueLinks: Record<string, string>,
  schemeId: string = 'dark'
): string {
  const scheme = iconSchemes.find((s) => s.id === schemeId) || iconSchemes[1];

  const activePlatforms = socialPlatforms.filter(
    (p) => venueLinks[p.platform] && venueLinks[p.platform].trim() !== ''
  );

  if (activePlatforms.length === 0) {
    return '';
  }

  const iconsHTML = activePlatforms
    .map(
      (platform) => `
      <a href="${venueLinks[platform.platform]}" target="_blank" style="text-decoration: none; margin: 0 6px;">
        <img
          src="${scheme.icons[platform.platform]}"
          alt="${platform.name}"
          width="32"
          height="32"
          style="
            display: inline-block;
            width: 32px;
            height: 32px;
            border-radius: ${scheme.borderRadius};
            background: ${scheme.background};
          "
        />
      </a>
    `
    )
    .join('');

  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
      <tr>
        <td style="padding: 20px 0; text-align: center;">
          ${iconsHTML}
        </td>
      </tr>
    </table>
  `;
}

/**
 * Get icon scheme by ID
 */
export function getIconScheme(schemeId: string): IconScheme | undefined {
  return iconSchemes.find((s) => s.id === schemeId);
}

/**
 * Get all available icon schemes
 */
export function getAllIconSchemes(): IconScheme[] {
  return iconSchemes;
}
