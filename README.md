# CliniScribe Docs AI (`cliniscribe-docs-ai`)

AI-assisted clinical documentation platform for hospitals and outpatient (OPD) workflows, designed with mandatory physician review on every AI-generated draft.

## Features

- **OPD Documentation Dashboard (`/`):** Daily documentation trends, AI usage metrics, note completeness breakdown, and recent clinician activity
- **Patient & Visit Workflows (`/patients`, `/visits`):** Patient registry and OPD visit tracking
- **AI Clinical Notes (`/ai-notes`):** Structured SOAP/clinical note drafting and review
- **Documentation Completeness Checker (`/completeness`):** Automated missing-field detection across clinical records
- **Discharge Instructions (`/discharge`):** Multilingual patient discharge instruction generation
- **Governance & Operations (`/analytics`, `/audit-logs`, `/prompts`, `/users`, `/settings`, `/login`):** Usage analytics, audit trails, versioned prompt templates, user access management, and settings

## Project Structure

```text
cliniscribe-docs-ai/
├── .env.example                 # Environment variable template
├── package.json                 # Dependencies and scripts
├── vite.config.ts               # Vite + TanStack Start + Nitro configuration
└── src/
    ├── backend/                 # Server-only backend layer
    │   ├── api/
    │   │   └── example.functions.ts  # Typed TanStack Start server functions (createServerFn)
    │   ├── config.server.ts     # Server-only environment config (never bundled to client)
    │   ├── error-capture.ts     # Out-of-band SSR error capture
    │   └── error-page.ts        # Fallback HTML error page
    ├── components/              # Frontend UI & layout components
    │   ├── layouts/             # Application shell & navigation
    │   └── ui/                  # Reusable Radix/shadcn UI primitives
    ├── hooks/                   # Custom React hooks
    ├── lib/                     # Shared utilities and domain mock data
    ├── routes/                  # TanStack Router file-based frontend pages
    ├── router.tsx               # Client/SSR router initialization
    ├── server.ts                # SSR server entry
    ├── start.ts                 # Server request middleware
    └── styles.css               # Tailwind CSS v4 theme tokens & utilities
```

### Extending the Backend

- Add typed backend endpoints inside `src/backend/api/*.functions.ts` using `createServerFn` and Zod validators.
- Keep LLM keys, EHR credentials, and database clients inside `src/backend/*.server.ts` so they remain strictly server-side.
- Copy `.env.example` to `.env` when wiring an external backend or database.

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node v22)
- npm 10+

### Installation & Running

```bash
npm install
cp .env.example .env   # optional
npm run dev
```

The development server starts on `http://localhost:3000` by default (use `npm run dev -- --port 3002` to choose a different port).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite + TanStack Start development server |
| `npm run build` | Build production client and Nitro SSR server bundle into `.output/` |
| `npm run preview` | Preview the production Nitro build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npm run format` | Format source files with Prettier |
| `npx tsc --noEmit` | Run TypeScript typechecking |

