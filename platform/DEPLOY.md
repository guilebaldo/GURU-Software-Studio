# Vercel — guru-platform (unified site + API)

| Field | Value |
|--------|--------|
| **Project** | [guru-platform](https://vercel.com/guilebaldos-projects-894e1304/guru-platform) |
| **Preview / legacy URL** | https://guru-platform-seven.vercel.app |
| **Git** | `guilebaldo/GURU-Software-Studio` · root `platform/` · branch `main` |
| **Public site** | All marketing routes (`/`, `/es/`, `/landing/`, …) via `public/` + `/site` rewrites |
| **Health** | `/api/health` |
| **Leads API** | `POST /api/leads` |
| **Chat log** | `POST /api/chat` |
| **Leads UI** | `/leads` (Bearer token) |

## Environment (Vercel dashboard)

- `DATABASE_URL` — Neon pooled URI (see `NEON.md`)
- `LEADS_READ_TOKEN` — optional Bearer for `GET /api/leads`
- `CORS_ORIGINS` — optional comma-separated extra origins (same-origin site usually needs none)

## DNS cutover (GitHub Pages → Vercel)

1. **Before switch:** repo root still deploys to GitHub Pages with `CNAME`; `platform/` deploys to Vercel on every `main` push.
2. **Verify on Vercel URL:** hit `/`, `/es/`, `/landing/`, `/portafolio/`, `/api/health`, `/leads`, and Google verification files under `public/`.
3. **Vercel project settings:**
   - Root Directory: `platform`
   - Production branch: `main`
   - Domains: add `gurusoftware.studio` (remove or repoint from GitHub Pages when ready)
   - No special trailing-slash toggle required; rewrites serve both `/path` and `/path/`.
4. **After DNS points to Vercel:** disable or stop using GitHub Pages for this repo (optional archive step) so only one host serves the domain.

## Static assets

Files in `platform/public/` are served directly (`/site.css`, `/assets/*`, `robots.txt`, favicons, verification `.html`/`.txt`). HTML entrypoints use App Router rewrites to `src/app/site/[[...slug]]/route.ts` so `/leads` and `/api/*` stay on Next.js routes.