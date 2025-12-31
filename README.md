# Campaign V3 Prototype

AI-powered email campaign creation for nollie.

## Features

- **"Do it for me"** - AI creates complete email campaigns from insights
- **"Apply my brand"** - AI applies venue branding to any template
- **"Remix"** - User prompts adjustments to AI-generated content

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- (Optional) Anthropic API key for real AI generation

### Install Dependencies

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### Configure Environment

Create `.env` files:

**Backend `.env`:**
```
ANTHROPIC_API_KEY=your_api_key_here  # Optional - mock mode works without
PORT=3001
```

### Run Development

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

Open http://localhost:3000

## Demo Pages

- `/demo/insight` - "Create it for me" feature
- `/demo/template` - "Apply my brand" feature
- `/demo/schedule` - "Remix" feature

## Project Structure

```
prototype/
├── frontend/               # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── InsightDrawer/     # "Create it for me"
│   │   │   ├── TemplatePreview/   # "Apply my brand"
│   │   │   ├── SchedulePage/      # "Remix"
│   │   │   └── common/
│   │   ├── store/                 # Redux state
│   │   ├── services/              # API calls
│   │   └── types/
│
├── backend/                # Hono + Anthropic Agent SDK
│   ├── src/
│   │   ├── agents/
│   │   │   ├── campaign-orchestrator.ts
│   │   │   ├── brand-applicator.ts
│   │   │   └── remix-handler.ts
│   │   ├── routes/
│   │   ├── utils/
│   │   └── mock-data/
│
└── docs/
    ├── PRD.md
    ├── TECHNICAL_SPEC.md
    └── AGENT_DESIGN.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/campaigns/ai-create` | Create campaign with AI |
| POST | `/api/templates/:id/apply-brand` | Apply venue brand to template |
| POST | `/api/campaigns/:id/remix` | Remix campaign content |
| GET | `/api/venues/:id/brand` | Get venue brand data |
| GET | `/api/venues/:id/insights` | Get campaign insights |

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Redux Toolkit
- Ant Design
- React Router

### Backend
- Hono (lightweight web framework)
- Anthropic Agent SDK
- TypeScript
- Zod (validation)

## Mock Mode

Without an Anthropic API key, the backend runs in mock mode:
- AI responses are simulated with realistic delays
- All features work for demo purposes
- Great for UI testing and development

## Documentation

- [PRD](./docs/PRD.md) - Product Requirements
- [Technical Spec](./docs/TECHNICAL_SPEC.md) - Architecture & APIs
- [Agent Design](./docs/AGENT_DESIGN.md) - AI Agent specifications

## Next Steps

After demo approval:
1. Push to GitHub (jordorocks)
2. Import to Vercel
3. Share with dev team for feedback
4. Begin production implementation

## Support

Contact Jordan for questions.
