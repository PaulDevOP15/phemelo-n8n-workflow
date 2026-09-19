# Student Feedback Collection System

A modular React (Vite) front-end for collecting student feedback. Form submissions POST JSON to a configurable n8n webhook. No server-side backend lives in this repo.

## Stack

- React 19 (functional components only)
- Vite 7
- React Router DOM
- Plain CSS per component (no CSS-in-JS)

## Getting started

```bash
npm install
npm run dev
```

| Script        | Description              |
|---------------|--------------------------|
| `npm run dev` | Start local development  |
| `npm run build` | Production build       |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint             |

## Project structure

```
src/
  App/                 # Root app shell + CSS
  assets/              # Static images / icons
  components/          # Reusable UI (each in its own folder + CSS)
  config/              # Webhook and environment-facing config
  hooks/               # Shared React hooks
  pages/               # Route-level screens (each in its own folder + CSS)
  services/            # HTTP client + feedback submission
  styles/              # Global CSS tokens & base styles
  utils/               # Constants, validators, helpers
```

## Integration readiness

- Copy `.env.example` to `.env` and set `VITE_N8N_WEBHOOK_URL` (or edit `src/config/webhook.js`).
- `src/config/webhook.js` — webhook URL configuration
- `src/services/api.js` — shared Fetch helpers (`postJson`, `apiRequest`)
- `src/services/feedbackService.js` — feedback submission payload + POST
- `src/services/firebase.js` — Firebase init stub

## Routes

- `/` — Feedback portal (landing + form)
- `/feedback` — Redirects to `/`
- `/thank-you` — Confirmation page
- `*` — Not found
