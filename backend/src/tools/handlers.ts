import {
  getVenueData,
  getInsight,
  getTemplate,
  searchTemplates,
} from '../mock-data/index.js';

// Tool handlers - these execute the actual logic for each tool
// In production, these would call real APIs and databases

export interface ToolInput {
  [key: string]: unknown;
}

export interface ToolResult {
  success: boolean;
  data?: unknown;
  error?: string;
}

export async function handleToolCall(
  toolName: string,
  toolInput: ToolInput
): Promise<ToolResult> {
  switch (toolName) {
    case 'get_venue_context':
      return handleGetVenueContext(toolInput);

    case 'get_venue_brand':
      return handleGetVenueBrand(toolInput);

    case 'get_link_settings':
      return handleGetLinkSettings(toolInput);

    case 'get_campaign_insight':
      return handleGetCampaignInsight(toolInput);

    case 'search_templates':
      return handleSearchTemplates(toolInput);

    case 'get_template':
      return handleGetTemplate(toolInput);

    case 'generate_email_subject':
      return handleGenerateEmailSubject(toolInput);

    case 'generate_email_content':
      return handleGenerateEmailContent(toolInput);

    case 'apply_brand_colors':
      return handleApplyBrandColors(toolInput);

    case 'apply_brand_fonts':
      return handleApplyBrandFonts(toolInput);

    case 'insert_logo':
      return handleInsertLogo(toolInput);

    case 'remix_content':
      return handleRemixContent(toolInput);

    case 'validate_stripo_html':
      return handleValidateStripoHtml(toolInput);

    default:
      return {
        success: false,
        error: `Unknown tool: ${toolName}`,
      };
  }
}

// Context Tools
function handleGetVenueContext(input: ToolInput): ToolResult {
  const venueId = (input.venue_id as string) || 'autumn-orchard';
  const { context } = getVenueData(venueId);

  return {
    success: true,
    data: context,
  };
}

function handleGetVenueBrand(input: ToolInput): ToolResult {
  const venueId = (input.venue_id as string) || 'autumn-orchard';
  const { brand } = getVenueData(venueId);

  return {
    success: true,
    data: brand,
  };
}

function handleGetLinkSettings(input: ToolInput): ToolResult {
  const venueId = (input.venue_id as string) || 'autumn-orchard';
  const { links } = getVenueData(venueId);

  return {
    success: true,
    data: links,
  };
}

function handleGetCampaignInsight(input: ToolInput): ToolResult {
  const insightId = input.insight_id as string;
  if (!insightId) {
    return { success: false, error: 'insight_id is required' };
  }

  const insight = getInsight(insightId);
  return {
    success: true,
    data: insight,
  };
}

// Template Tools
function handleSearchTemplates(input: ToolInput): ToolResult {
  const query = input.query as string;
  if (!query) {
    return { success: false, error: 'query is required' };
  }

  const results = searchTemplates(query);
  return {
    success: true,
    data: results.map(t => ({
      id: t.id,
      name: t.name,
      description: t.description,
      tags: t.tags,
      category: t.category,
    })),
  };
}

function handleGetTemplate(input: ToolInput): ToolResult {
  const templateId = input.template_id as string;
  if (!templateId) {
    return { success: false, error: 'template_id is required' };
  }

  const template = getTemplate(templateId);
  return {
    success: true,
    data: template,
  };
}

// Content Generation Tools (simulated - in production, Claude would generate this)
function handleGenerateEmailSubject(input: ToolInput): ToolResult {
  const insightSummary = input.insight_summary as string;
  const tone = input.tone as string;
  const maxLength = (input.max_length as number) || 60;

  // In production, Claude would generate this dynamically
  // For the prototype, we return a sample subject
  const subjects: Record<string, string> = {
    seasonal: 'Autumn flavours are calling - Reserve your table today',
    engagement: "We miss you - Here's something special just for you",
    promotion: 'Your table is waiting - Happy Hour starts at 5pm',
    default: 'Something special awaits you',
  };

  const subject = subjects[tone.toLowerCase()] || subjects.default;

  return {
    success: true,
    data: {
      subject: subject.substring(0, maxLength),
      characterCount: Math.min(subject.length, maxLength),
    },
  };
}

function handleGenerateEmailContent(input: ToolInput): ToolResult {
  const insightId = input.insight_id as string;
  const sections = input.sections as string[];

  const insight = getInsight(insightId);
  if (!insight) {
    return { success: false, error: 'Insight not found' };
  }

  // Simulated content generation
  const content: Record<string, string> = {
    headline: insight.name,
    intro: insight.description,
    body: insight.suggestedContent.join(' '),
    cta: 'Book Your Table',
  };

  const generatedContent = sections.reduce((acc, section) => {
    acc[section] = content[section] || `Content for ${section}`;
    return acc;
  }, {} as Record<string, string>);

  return {
    success: true,
    data: generatedContent,
  };
}

// Brand Application Tools
function handleApplyBrandColors(input: ToolInput): ToolResult {
  let htmlContent = input.html_content as string;
  const brand = input.brand as {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };

  // Replace placeholder colors with brand colors
  htmlContent = htmlContent.replace(/\{\{primaryColor\}\}/g, brand.primaryColor);
  htmlContent = htmlContent.replace(/\{\{secondaryColor\}\}/g, brand.secondaryColor);
  htmlContent = htmlContent.replace(/\{\{accentColor\}\}/g, brand.accentColor);

  return {
    success: true,
    data: { html: htmlContent },
  };
}

function handleApplyBrandFonts(input: ToolInput): ToolResult {
  let htmlContent = input.html_content as string;
  const fonts = input.fonts as {
    fontHeading: string;
    fontBody: string;
  };

  // Replace font references (simplified for prototype)
  htmlContent = htmlContent.replace(/font-family:\s*[^;]+;/g, (match) => {
    if (match.includes('serif')) {
      return `font-family: '${fonts.fontHeading}', serif;`;
    }
    return `font-family: '${fonts.fontBody}', sans-serif;`;
  });

  return {
    success: true,
    data: { html: htmlContent },
  };
}

function handleInsertLogo(input: ToolInput): ToolResult {
  let htmlContent = input.html_content as string;
  const logoUrl = input.logo_url as string;
  const venueName = input.venue_name as string;

  // Replace logo placeholder
  htmlContent = htmlContent.replace(/\{\{logoUrl\}\}/g, logoUrl);
  htmlContent = htmlContent.replace(/\{\{venueName\}\}/g, venueName);

  return {
    success: true,
    data: { html: htmlContent },
  };
}

// Remix Tool
function handleRemixContent(input: ToolInput): ToolResult {
  const currentContent = input.current_content as string;
  const userPrompt = input.user_prompt as string;
  const venueTone = input.venue_tone as string;

  // In production, Claude would actually remix the content
  // For prototype, we simulate with transformed content
  let remixedContent = currentContent;

  if (userPrompt.toLowerCase().includes('shorter')) {
    remixedContent = currentContent.split('.').slice(0, 2).join('.') + '.';
  } else if (userPrompt.toLowerCase().includes('casual')) {
    remixedContent = currentContent
      .replace(/We are pleased to/g, "We're excited to")
      .replace(/kindly/g, '')
      .replace(/would like to/g, 'want to');
  } else if (userPrompt.toLowerCase().includes('urgency')) {
    remixedContent = `Limited time only! ${currentContent} Don't miss out - book today!`;
  }

  return {
    success: true,
    data: {
      originalContent: currentContent,
      remixedContent: remixedContent,
      prompt: userPrompt,
    },
  };
}

// Validation Tool
function handleValidateStripoHtml(input: ToolInput): ToolResult {
  const htmlContent = input.html_content as string;

  const issues: string[] = [];

  // Basic validation checks
  if (!htmlContent.includes('<!DOCTYPE html>')) {
    issues.push('Missing DOCTYPE declaration');
  }

  if (!htmlContent.includes('<meta name="viewport"')) {
    issues.push('Missing viewport meta tag');
  }

  if (!htmlContent.includes('style=')) {
    issues.push('Consider using inline styles for better email client compatibility');
  }

  return {
    success: true,
    data: {
      isValid: issues.length === 0,
      issues: issues,
      htmlLength: htmlContent.length,
    },
  };
}

export default handleToolCall;
