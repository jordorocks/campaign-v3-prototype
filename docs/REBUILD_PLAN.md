# Campaign V3 Prototype - Rebuild Plan

**Created:** 2026-01-01
**Status:** Ready to Start
**Previous Attempt:** Deleted (didn't match nollie UI, backend wasn't demonstrating agent SDK)

---

## Objective

Build a prototype that demonstrates Campaign V3 for **two audiences**:
1. **Stakeholders** - See the UX flow working
2. **Dev Team** - See the agent architecture in action

Must be **significantly better** than the existing `/labs/template-builder` project.

---

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| AI Provider | **Anthropic Claude** | Company standard, matches NOL-740 |
| API Key | **Real key** | Show actual content generation |
| UI Source | **nollie-app codebase** | Match production exactly |
| Agent Visibility | **Show tool calls** | Dev team needs to see it working |
| Editor Format | **Stripo** | Production target (NOL-602) |

---

## Reference Materials

### PRDs (in Linear)
- **NOL-752** - Campaign V3 Overview (main PRD)
- **NOL-754** - Settings > Links
- **NOL-755** - Campaign Creation Agent Structure

### Existing Code to Learn From
- `/labs/template-builder/` - Working agentic flow with Gemini
  - `services/geminiService.ts` - Draft → Critique → Refine pattern
  - `components/RemixModal.tsx` - Feedback iteration UI
  - `components/BrandExtractor.tsx` - Brand extraction from URL

### nollie-app UI (source of truth)
- `/product/security-reviews/nollie-app/src/`
  - Redux patterns: `redux/createCampaign/`
  - Campaign interfaces: `interfaces/campaign.interface.ts`
  - Campaign modules: `modules/campaigns/`
  - Component styles: Check for Ant Design usage, color variables

### Design Screenshots
- `/product/Campaign-V3/Reference-docs/images/Schedule-page.png`
- `/product/Campaign-V3/Reference-docs/images/insight-drawer.png`
- `/product/Campaign-V3/Reference-docs/images/template-preview-drawer.png`

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND (React)                        │
│  - Match nollie-app styles exactly                          │
│  - Ant Design components                                     │
│  - Dark theme with #ea00cf accent                           │
│  - Show agent activity panel (tool calls visible)           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Hono + Anthropic)                │
│  - Real Anthropic API calls                                  │
│  - Stream tool calls to frontend                            │
│  - Campaign Orchestrator Agent                              │
│  - Brand Applicator Agent                                   │
│  - Remix Handler Agent                                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      MOCK DATA LAYER                         │
│  - Venue context (tone, description)                        │
│  - Venue brand (colors, fonts, logo)                        │
│  - Link settings (booking, social)                          │
│  - Campaign insights                                        │
│  - Email templates (Stripo-compatible HTML)                 │
└─────────────────────────────────────────────────────────────┘
```

---

## Implementation Steps

### Phase 1: Explore & Extract (Day 1)
- [ ] Explore `/product/security-reviews/nollie-app/src/` structure
- [ ] Identify component patterns (buttons, cards, drawers, forms)
- [ ] Extract color variables and typography
- [ ] Understand Redux campaign state shape
- [ ] Document findings in this file

### Phase 2: Project Setup (Day 1-2)
- [ ] Create frontend with Vite + React + TypeScript
- [ ] Install Ant Design, match nollie theming
- [ ] Create backend with Hono
- [ ] Configure Anthropic SDK with real API key
- [ ] Set up streaming for tool call visibility

### Phase 3: Mock Data (Day 2)
- [ ] Create realistic venue data (The Autumn Orchard, Neon Nights)
- [ ] Create Stripo-compatible email templates
- [ ] Create campaign insights matching PRD examples

### Phase 4: Agent Implementation (Days 2-4)
- [ ] Implement Campaign Orchestrator with real tool calls
- [ ] Implement Brand Applicator
- [ ] Implement Remix Handler
- [ ] Add critique/refine loop (learn from template-builder)
- [ ] Stream agent activity to frontend

### Phase 5: Frontend UI (Days 4-6)
- [ ] Build InsightDrawer matching nollie-app
- [ ] Build TemplatePreview matching nollie-app
- [ ] Build SchedulePage with Remix panel
- [ ] Build Agent Activity panel (shows tool calls)
- [ ] Build Link Settings page

### Phase 6: Integration & Polish (Day 7)
- [ ] End-to-end flow testing
- [ ] Loading states and error handling
- [ ] Push to GitHub (jordorocks)

---

## Agent Activity Panel (New Feature)

To demonstrate the agent architecture, add a collapsible panel showing:

```
┌─ Agent Activity ─────────────────────────┐
│ ✓ get_venue_context (145ms)              │
│ ✓ get_venue_brand (89ms)                 │
│ ✓ get_link_settings (67ms)               │
│ ✓ get_campaign_insight (112ms)           │
│ ● search_templates...                    │
│                                          │
│ [Collapse]                               │
└──────────────────────────────────────────┘
```

This shows stakeholders the AI is "thinking" and shows dev team the actual tools being called.

---

## Success Criteria

1. **UI matches nollie-app** - Same components, colors, typography
2. **Agent actually runs** - Real Claude API calls, visible tool execution
3. **Three features work** - "Do it for me", "Apply my brand", "Remix"
4. **Better than template-builder** - More polished, production-like feel
5. **Dev team understands** - Agent activity visible, architecture clear

---

## Files to Create

```
/prototype/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── InsightDrawer/
│   │   │   ├── TemplatePreview/
│   │   │   ├── SchedulePage/
│   │   │   ├── AgentActivityPanel/  ← NEW: Shows tool calls
│   │   │   ├── LinkSettings/
│   │   │   └── common/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   └── styles/
│   │       └── nollie-theme.ts  ← Extracted from nollie-app
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── agents/
│   │   │   ├── campaign-orchestrator.ts
│   │   │   ├── brand-applicator.ts
│   │   │   └── remix-handler.ts
│   │   ├── tools/
│   │   │   ├── definitions.ts
│   │   │   └── handlers.ts
│   │   ├── mock-data/
│   │   └── routes/
│   └── package.json
│
└── docs/
    ├── PRD.md (existing)
    ├── TECHNICAL_SPEC.md (existing)
    ├── AGENT_DESIGN.md (existing)
    └── REBUILD_PLAN.md (this file)
```

---

## Notes

- **Don't rush** - Previous attempt was too fast and missed the mark
- **Match production** - Pull actual styles from nollie-app
- **Show the agent** - The tool calls are a key differentiator
- **Real API** - Stakeholders need to see actual content generation
