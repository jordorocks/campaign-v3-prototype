# Campaign V3 - Product Requirements Document

**Version:** 1.0
**Last Updated:** 2025-12-30
**Author:** Jordan Foord / Friday (AI Assistant)
**Status:** Draft

---

## 1. Executive Summary

Campaign V3 transforms nollie's email campaign creation from a manual, multi-step process into an AI-assisted experience. Users can generate complete, branded email campaigns with a single click, dramatically reducing time-to-send while maintaining quality and brand consistency.

### Key Capabilities

| Feature | Description | User Benefit |
|---------|-------------|--------------|
| **"Do it for me"** | AI creates complete campaign from insight | Reduces campaign creation from 15+ minutes to < 2 minutes |
| **"Apply my brand"** | AI applies venue branding to any template | Eliminates manual brand styling |
| **"Remix"** | User prompts adjustments to AI content | Fine-tune without starting over |

### Success Metrics

| Metric | Current | Target | Measurement |
|--------|---------|--------|-------------|
| Campaign creation time | 15-30 min | < 2 min | Time from insight to schedule page |
| AI campaign adoption | N/A | 40% | % campaigns created via AI |
| Brand application success | N/A | 95% | Successful applications / attempts |
| Content quality | N/A | 80% | % sent without major edits |

---

## 2. User Stories

### 2.1 "Do it for me" - AI Campaign Creation

**As a** venue operator
**I want to** click a button and have AI create a complete email campaign
**So that** I can send professional marketing emails without design/copywriting skills

**Acceptance Criteria:**
- [ ] "Create it for me" button appears on insight drawer alongside "Next: choose a template"
- [ ] Clicking "Create it for me" shows loading state with progress indicator
- [ ] AI selects appropriate template based on insight keywords
- [ ] AI generates subject line matching venue tone
- [ ] AI generates body content with appropriate sections
- [ ] AI applies venue brand (colors, fonts, logo) automatically
- [ ] AI inserts correct links (booking, website, social)
- [ ] User lands on schedule page with complete email ready for review
- [ ] Email is editable in Stripo editor if user wants changes
- [ ] Process completes in < 60 seconds

**Edge Cases:**
- No brand data: Show "Set up your brand first" prompt, disable AI creation
- No template match: Use default generic template
- AI generation fails: Show error, offer manual flow as fallback

### 2.2 "Apply my brand" - Template Branding

**As a** venue operator
**I want to** apply my brand styling to any template with one click
**So that** I can use nollie's templates while maintaining my brand identity

**Acceptance Criteria:**
- [ ] "Apply my brand" button appears on template preview drawer
- [ ] Button is disabled with tooltip if no brand data exists
- [ ] Clicking shows loading state
- [ ] AI replaces template colors with venue brand colors
- [ ] AI replaces template fonts with venue brand fonts
- [ ] AI inserts venue logo in appropriate header position
- [ ] Branded template loads in Stripo editor for further customisation
- [ ] Process completes in < 30 seconds
- [ ] Original template remains unchanged (creates new instance)

**Edge Cases:**
- No brand data: Button disabled, tooltip says "Set up your brand in Settings"
- Brand extraction incomplete: Use available data, skip missing elements
- Logo incompatible: Use placeholder, notify user

### 2.3 "Remix" - Content Refinement

**As a** venue operator
**I want to** make natural language adjustments to AI-generated content
**So that** I can fine-tune the email without manually editing HTML

**Acceptance Criteria:**
- [ ] "Remix" button appears on schedule page (AI-created campaigns only)
- [ ] Clicking opens remix panel as slide-out drawer
- [ ] Panel contains text input for custom prompts
- [ ] Panel contains quick suggestion buttons (Make shorter, More casual, Add urgency)
- [ ] Panel contains limited structure options (Add testimonial section)
- [ ] Submitting shows loading state in panel
- [ ] AI modifies content based on prompt
- [ ] Email preview updates in real-time
- [ ] User can continue remixing or close panel
- [ ] Remix history is preserved (can undo)
- [ ] Maximum 10 remixes per campaign (prevent abuse)

**Content Modifications Allowed:**
- Change tone (formal ↔ casual)
- Adjust length (shorter ↔ longer)
- Modify urgency level
- Change specific text/phrases
- Update CTA wording

**Structure Modifications Allowed (Limited):**
- Add testimonial section
- Add event details section
- Remove a section (with confirmation)

**Not Allowed:**
- Complete redesign
- Brand changes
- Adding arbitrary HTML

---

## 3. Feature Specifications

### 3.1 Insight Drawer - "Create it for me"

**Location:** Campaigns > Create Campaign > AI Suggestions panel

**Current State:**
```
┌─────────────────────────────────────┐
│ Autumn Orchard Campaign             │
│                                     │
│ [AI-generated description...]       │
│                                     │
│ [     Use this insight     ]        │
└─────────────────────────────────────┘
```

**New State:**
```
┌─────────────────────────────────────┐
│ Autumn Orchard Campaign             │
│                                     │
│ [AI-generated description...]       │
│                                     │
│ [Next: choose template] [Create it for me ✨]
└─────────────────────────────────────┘
```

**Button States:**
- Default: Both buttons enabled
- No brand data: "Create it for me" shows tooltip "Set up your brand first"
- Loading: "Create it for me" shows spinner, "Next" disabled
- Error: Toast notification, buttons re-enabled

**API Call:**
```
POST /api/campaigns/ai-create
Body: {
  insightId: number,
  venueId: number
}
Response: {
  campaignId: number,
  redirectUrl: string (to schedule page)
}
```

### 3.2 Template Preview Drawer - "Apply my brand"

**Location:** Campaigns > Create Campaign > Select Template > Template Preview

**Current State:**
```
┌─────────────────────────────────────┐
│ Happy Hour Heroes                   │
│ [Desktop] [Mobile]                  │
│                                     │
│ [Email Preview...]                  │
│                                     │
│ [Save to templates] [Use template]  │
└─────────────────────────────────────┘
```

**New State:**
```
┌─────────────────────────────────────────────┐
│ Happy Hour Heroes                           │
│ [Desktop] [Mobile]                          │
│                                             │
│ [Email Preview...]                          │
│                                             │
│ [Apply my brand] [Save to templates] [Use template]
└─────────────────────────────────────────────┘
```

**Button States:**
- Default (has brand): Enabled
- No brand data: Disabled with tooltip "Set up your brand in Settings"
- Loading: Shows spinner
- Success: Template updates, toast "Brand applied successfully"

**API Call:**
```
POST /api/templates/:templateId/apply-brand
Body: {
  venueId: number
}
Response: {
  html: string,
  css: string
}
```

### 3.3 Schedule Page - "Remix"

**Location:** Campaigns > Create Campaign > Schedule Campaign (Step 3)

**Current State:**
```
┌───────────────────────────────────────────────────────┐
│ [Back] [Desktop] [Mobile]    SUBJECT & PREVIEW        │
│                              Subject line...          │
│ ┌─────────────────────────┐  Preview text...         │
│ │                         │                          │
│ │   Email Preview         │  WHEN TO SEND            │
│ │                         │  [Send now] [Schedule]   │
│ │                         │                          │
│ └─────────────────────────┘  RECIPIENTS              │
│                              [Select lists...]       │
│                                                       │
│ [Send test] [Save draft] [Schedule campaign]          │
└───────────────────────────────────────────────────────┘
```

**New State (AI-created campaigns):**
```
┌───────────────────────────────────────────────────────┐
│ [Back] [Desktop] [Mobile] [Remix ✨]  SUBJECT...      │
│                                                       │
│ ┌─────────────────────────┐  ...                     │
│ │                         │                          │
│ │   Email Preview         │  ┌─ Remix Panel ───────┐ │
│ │                         │  │ Make a change...    │ │
│ │                         │  │ [________________]  │ │
│ └─────────────────────────┘  │                     │ │
│                              │ Quick changes:      │ │
│                              │ [Shorter] [Casual]  │ │
│                              │ [Urgent]            │ │
│                              │                     │ │
│                              │ Add section:        │ │
│                              │ [+ Testimonial]     │ │
│                              │                     │ │
│                              │ [Apply changes]     │ │
│                              └─────────────────────┘ │
│ [Send test] [Save draft] [Schedule campaign]          │
└───────────────────────────────────────────────────────┘
```

**Remix Panel States:**
- Closed: Button shows "Remix"
- Open: Panel slides in from right
- Loading: "Apply changes" shows spinner
- Success: Panel stays open, preview updates
- Error: Toast notification, can retry

**Quick Change Options:**
| Button | Prompt Sent | Effect |
|--------|-------------|--------|
| Make shorter | "Make the email content more concise, reduce by ~30%" | Shorter text |
| More casual | "Make the tone more casual and friendly" | Relaxed language |
| Add urgency | "Add urgency to encourage immediate action" | Action-oriented |

**Structure Change Options:**
| Button | Prompt Sent | Effect |
|--------|-------------|--------|
| + Testimonial | "Add a customer testimonial section after the main content" | New section |
| + Event details | "Add an event details section with date, time, location" | New section |

**API Call:**
```
POST /api/campaigns/:campaignId/remix
Body: {
  prompt: string,
  type: 'content' | 'structure'
}
Response: {
  html: string,
  css: string,
  changes: string[] (list of modifications made)
}
```

---

## 4. Data Requirements

### 4.1 Venue Brand Data

Required from Settings > Brand Identity:

| Field | Type | Required | Used For |
|-------|------|----------|----------|
| `primaryColor` | hex | Yes | Buttons, headers |
| `secondaryColor` | hex | No | Accents, links |
| `backgroundColor` | hex | No | Email background |
| `headingFont` | string | Yes | H1, H2, H3 |
| `bodyFont` | string | Yes | Paragraph text |
| `logoUrl` | string | Yes | Header logo |
| `logoWidth` | number | No | Logo sizing |

### 4.2 Venue Link Settings

Required from Settings > Links:

| Field | Type | Required | Used For |
|-------|------|----------|----------|
| `bookingUrl` | url | Yes | Booking CTAs |
| `websiteUrl` | url | Yes | Header link, footer |
| `menuUrl` | url | No | Menu CTAs |
| `eventsUrl` | url | No | Events CTAs |
| `instagramUrl` | url | No | Social footer |
| `facebookUrl` | url | No | Social footer |
| `tiktokUrl` | url | No | Social footer |

### 4.3 Venue Context

Required from Settings > Communication:

| Field | Type | Used For |
|-------|------|----------|
| `tone` | string | Content generation style |
| `description` | string | About section, context |
| `factualStatements` | string[] | Verifiable claims |

### 4.4 Campaign Insight Data

From AI suggestion:

| Field | Type | Used For |
|-------|------|----------|
| `title` | string | Campaign name |
| `strategy` | string | Content direction |
| `keyMessages` | string[] | Body content points |
| `suggestedAudience` | string | Recipient targeting |
| `eventDate` | date | If time-sensitive |
| `keywords` | string[] | Template matching |

---

## 5. UI/UX Requirements

### 5.1 Design System

Follow existing nollie patterns:
- **Theme:** Dark mode (match existing app)
- **Components:** Ant Design (antd)
- **Colors:** Use brand palette (`mono-*` variables)
- **Typography:** Host Grotesk (headings), Inter (body)

### 5.2 Loading States

| Action | Duration | Indicator |
|--------|----------|-----------|
| AI Create | 30-60s | Full-screen loading with progress steps |
| Apply Brand | 10-30s | Button spinner + disabled state |
| Remix | 5-15s | Panel spinner |

**Progress Steps for AI Create:**
1. "Analysing campaign strategy..."
2. "Selecting template..."
3. "Generating content..."
4. "Applying your brand..."
5. "Finalising campaign..."

### 5.3 Error Handling

| Error | Message | Recovery |
|-------|---------|----------|
| No brand data | "Set up your brand first" | Link to Settings |
| AI timeout | "Taking longer than expected" | Retry button |
| AI failure | "Could not create campaign" | Manual flow fallback |
| Remix limit | "Maximum remix limit reached" | Disable remix button |

### 5.4 Accessibility

- All buttons have aria-labels
- Loading states announced to screen readers
- Keyboard navigation for remix panel
- Focus management when panel opens/closes

---

## 6. Security Requirements

### 6.1 Prompt Injection Protection

The Remix feature accepts user input that is sent to AI. Protect against:

**Blocked Patterns:**
- "ignore previous instructions"
- "disregard all prior"
- "system prompt"
- "you are now"
- "pretend to be"

**Sanitisation:**
- Max length: 500 characters
- Strip HTML/script tags
- Escape special characters
- Wrap in structured XML tags

### 6.2 Rate Limiting

| Endpoint | Limit | Window |
|----------|-------|--------|
| `/ai-create` | 10 | 1 minute |
| `/apply-brand` | 20 | 1 minute |
| `/remix` | 30 | 1 minute |
| Per-campaign remix | 10 | Total |

### 6.3 Content Safety

AI-generated content is validated for:
- No profanity or inappropriate content
- No competitor mentions
- No false claims
- No personal data exposure

---

## 7. Integration Points

### 7.1 Stripo Editor

Campaign V3 outputs HTML compatible with Stripo editor:
- Table-based structure
- Inline styles
- Standard email patterns
- Stripo class conventions

### 7.2 nollie-api

Existing endpoints to leverage:
- `GET /api/venues/:id` - Venue data
- `GET /api/email-templates` - Template library
- `GET /api/campaign-suggestions/insights` - AI insights
- `POST /api/campaigns` - Create campaign

New endpoints required:
- `POST /api/campaigns/ai-create` - AI campaign creation
- `POST /api/templates/:id/apply-brand` - Brand application
- `POST /api/campaigns/:id/remix` - Content remix

### 7.3 nollie-agents

New agent service for AI operations:
- Campaign Orchestrator Agent
- Brand Applicator Worker
- Content Generator Worker
- Remix Handler Worker

---

## 8. Out of Scope

Not included in Campaign V3:

| Feature | Reason | Future Phase |
|---------|--------|--------------|
| AI image generation | Cost, quality concerns | Future |
| Multi-language | Complexity | Future |
| A/B testing AI | Requires analytics | Future |
| SMS/WhatsApp AI | Email focus first | Future |
| Template creation | Template branding only | Future |

---

## 9. Dependencies

### 9.1 Required Before Campaign V3

| Dependency | Status | Ticket |
|------------|--------|--------|
| Brand Management | In Progress | NOL-737 |
| VenueBrand entity | Ready | NOL-738 |
| Brand extraction agent | Ready | NOL-740 |

### 9.2 Parallel Development

| Dependency | Notes |
|------------|-------|
| Link Settings UI | Can use mock data initially |
| Stripo integration | NOL-602 (Ready for Dev) |

---

## 10. Timeline

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| PRD & Design | Week 1 | This document, technical spec |
| Agent Infrastructure | Weeks 2-3 | Working agents with mock data |
| UI Implementation | Weeks 3-4 | All three features |
| Integration | Week 5 | End-to-end testing |
| Polish & Launch | Week 6 | Bug fixes, documentation |

---

## 11. Appendix

### A. Design References

- Schedule page: `/product/Campaign-V3/Reference-docs/images/Schedule-page.png`
- Insight drawer: `/product/Campaign-V3/Reference-docs/images/insight-drawer.png`
- Template preview: `/product/Campaign-V3/Reference-docs/images/template-preview-drawer.png`

### B. Related Tickets

- NOL-737: Brand Management Overview
- NOL-738: Brand Management Admin Experience
- NOL-739: Brand Management Client Experience
- NOL-740: Brand Management AI Architecture
- NOL-602: Stripo Integration

### C. Glossary

| Term | Definition |
|------|------------|
| Insight | AI-generated campaign suggestion |
| Remix | User-prompted content modification |
| Brand Application | Applying venue brand to template |
| Template | Pre-built email HTML structure |
