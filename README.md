# NexoraAI

AI-Powered Decision Intelligence Platform for Smarter Communities.

## Features

- **Dashboard** — Community health score, KPIs, AI summary, trends, priorities, and alerts
- **Decision Center** — Compare policy decisions with AI recommendations and explainability
- **Impact Simulator** — Predict community impact of policy implementations
- **AI Decision Advisor** — Natural language decision intelligence assistant
- **AI Reports** — Generate professional decision intelligence reports

## Tech Stack

- Next.js 15 · TypeScript · Tailwind CSS · shadcn/ui
- Framer Motion · Recharts · Lucide React
- Google Cloud: Vertex AI · Cloud Run · Firestore (service layers ready)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Google Cloud Integration

Service layers are prepared in `src/services/`:

- `vertex-ai.ts` — Vertex AI (Gemini 2.5 Flash) integration
- `firestore.ts` — Firestore data persistence
- `cloud-run.ts` — Cloud Run REST API client

Copy `.env.example` to `.env.local` and configure your Google Cloud credentials.

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/analyze` | POST | Community analysis |
| `/api/recommend` | POST | Policy comparison |
| `/api/simulate` | POST | Impact simulation |
| `/api/report` | POST | Report generation |
| `/api/advisor` | POST | AI advisor chat |
| `/api/health` | GET | Health check |

## Project Structure

```
src/
├── app/              # Next.js App Router pages & API routes
├── components/       # UI components (shared, charts, layout)
├── data/             # Mock data for MVP
├── services/         # Vertex AI, Firestore, Cloud Run layers
├── types/            # TypeScript interfaces
└── lib/              # Utilities
```

## License

Private — NexoraAI Team
