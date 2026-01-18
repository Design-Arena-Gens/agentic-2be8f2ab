# Agentic YouTube Architect

Automation-first strategist that assembles a full operating system for scaling a YouTube channel. Provide your niche, audience, tone, and goals; the agent returns content pillars, video ideas, automation stacks, SEO levers, and a 90-day roadmap tailored to your positioning.

## Getting Started

```bash
cd agentic-app
npm install
npm run dev
# visit http://localhost:3000
```

The planner UI lives at the root route (`/`) and calls the strategy API at `/api/strategy`.

## Key Scripts

- `npm run dev` – launch the development server
- `npm run lint` – lint the project with ESLint
- `npm run build` – generate a production build
- `npm start` – run the compiled build locally

## Architecture

- `src/lib/strategy.ts` – deterministic heuristics for pillars, video concepts, cadence, SEO, automation, and metrics
- `src/app/api/strategy/route.ts` – API endpoint that returns the assembled strategy JSON
- `src/components/strategy-planner.tsx` – client planner UI with form, loading states, and rich result renderer
- `src/app/page.tsx` – page shell that mounts the planner and gradient backdrop
- `src/app/globals.css` – tailwind-powered styling primitives and input treatment

## Deployment

Production lives at https://agentic-2be8f2ab.vercel.app

Redeploy with the Vercel CLI:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-2be8f2ab
```

## License

MIT
