# Aavedan Setu — Frontend

The citizen-facing Next.js app for **Aavedan Setu** (GovConnect): an AI-powered
grievance and welfare-scheme platform. This repo is the frontend scaffold —
routes, layout, navigation, and a health-check page — that the Django REST
backend and FastAPI AI microservice will plug into in later phases.

## Stack

- Next.js (App Router), TypeScript
- Tailwind CSS v4, with a small custom token system (see `src/app/globals.css`)
- Server Components by default; Client Components only for interactive pieces
  (`Navbar` for the mobile menu, `/assistant` for the chat state)
- Self-hosted fonts via `@fontsource` (Fraunces, IBM Plex Sans, IBM Plex Mono)
  — no runtime calls to Google Fonts, so the build never depends on external
  network access

## Routes

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/login`, `/register` | Auth placeholders |
| `/dashboard` | Stats + chart slots |
| `/complaints`, `/complaints/new`, `/complaints/[id]` | Grievance list, filing form, detail/timeline |
| `/schemes`, `/schemes/[id]` | Welfare scheme browse + detail |
| `/assistant` | Aavedan Saathi chat UI (client-side state only for now) |
| `/profile` | Citizen profile |
| `/health` | Server Component that fetches `/api/health` and renders live data |
| `/api/health` | Route handler returning JSON status |

## Local development

```bash
npm install
cp .env.example .env.local   # fill in real values locally; never commit .env.local
npm run dev
```

Visit `http://localhost:3000`.

## Environment variables

See `.env.example` for the full list. Nothing in this repo requires a real
secret to build or run the placeholder pages — `/api/health` reports the
backend and AI service as `not-connected` until those URLs are wired in.

On Vercel: add the same variables under **Project Settings -> Environment
Variables**, scoped per environment (Production / Preview / Development).

## Deployment

Connected to Vercel via Git — every push gets a preview URL, and merges to
`main` deploy to production. No secrets are committed; `.env*` is gitignored
except `.env.example`.
