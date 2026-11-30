# ATELIER NOIR — Spaces Beyond Imagination

Luxury interior architecture studio web application built with React 19, TypeScript (strict), Tailwind CSS v4, Express API routes, React Hook Form + Zod, and 30 official React Bits components.

## Setup & Running Locally

```bash
npm install
npm run dev
```

The Express server mounts Vite middlewares on **port 3000** in development (`tsx server.ts`) and serves the compiled bundle + API routes in production (`npm run build && npm start`).

## Environment Variables

Configure these in `.env` or your deployment Secrets panel (see `.env.example`):

| Variable | Purpose | Required for Inquiry Email |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | Resend API key used server-side by `POST /api/inquiry` and `POST /api/contact` | Yes |
| `INQUIRY_TO_EMAIL` | Destination studio inbox address receiving client inquiries | Yes |
| `INQUIRY_FROM_EMAIL` | Verified sender address in Resend (e.g., `ATELIER NOIR <studio@yourdomain.com>`) | Optional (defaults to `onboarding@resend.dev`) |

> **Honest Error Behavior:** If `RESEND_API_KEY` or `INQUIRY_TO_EMAIL` is missing, `/api/inquiry` and `/api/contact` return HTTP `503` with a clear configuration message and the UI displays an authentic error state — never a fake success.

## CMS-Ready Content Layer (`src/content/` + `src/lib/content.ts`)

All editorial data (projects, services, journal articles, process steps, before/after studies, testimonials, material swatches, and studio info) lives in strongly typed modules under `src/content/` and is accessed exclusively through `src/lib/content.ts`. To swap in Sanity, Contentful, or another headless CMS, replace the getter implementations inside `src/lib/content.ts` without touching UI components.

## Routes

- `/` — Main 12-section editorial studio experience
- `/projects` — Portfolio index with category filter, ChromaGrid Studio Archive, and Masonry grid
- `/projects/:slug` — Individual architectural case study + CircularGallery
- `/journal/:slug` — Editorial journal monograph pages
- `/experience` — Spatial DomeGallery & BubbleMenu showcase (responsive fallback on mobile)
- `/studio` — Studio story, ImageTrail Studio Moments, and OrbitImages Material Explorer
- `/inquire` — Multi-step inquiry questionnaire + direct contact form
- `/dev/components` — Isolated React Bits smoke-test gallery (excluded from primary nav & sitemap)
