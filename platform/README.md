# GURU platform — unified site + API

Next.js app (`platform/`) serves the full public **gurusoftware.studio** marketing site and the platform APIs from one Vercel project (`guru-platform`).

Until DNS points at Vercel, the repo root still mirrors the GitHub Pages deployment unchanged.

## What's in here

| Layer | Location |
|--------|-----------|
| Marketing HTML (EN/ES) | `public/` — home, landing, portafolio, diagnostico, resume, agente redirects |
| Styles & scripts | `public/site.css`, `public/site.js`, `public/diagnostico.js`, `public/agente/` |
| SEO & verification | `public/robots.txt`, `sitemap.xml`, `llms.txt`, `manifest.webmanifest`, Google/IndexNow files |
| Page routing | `src/app/site/[[...slug]]/route.ts` + `beforeFiles` rewrites in `next.config.ts` |
| APIs | `src/app/api/health`, `leads`, `chat` |
| Internal UI | `src/app/leads` — Bearer-protected lead table |

Terminal pages call **`/api/leads`** and **`/api/chat`** on the same host (no cross-origin Vercel URL).

## Setup

1. Create a Neon (or Postgres) database and run `drizzle/0000_init.sql`.
2. Copy `.env.example` → `.env.local` and set `DATABASE_URL`.
3. `npm install && npm run dev` → http://localhost:3000

## Deploy (Vercel)

- **Root directory:** `platform`
- **Production domain:** add `gurusoftware.studio` (and `www` if used) after cutting over from GitHub Pages
- **Env:** `DATABASE_URL`, optional `CORS_ORIGINS`, `LEADS_READ_TOKEN`

See `DEPLOY.md` for project URLs and cutover notes.

## API

### `GET /api/health`

Service + DB config probe.

### `POST /api/leads`

Body (JSON):

```json
{
  "email": "ops@company.com",
  "name": "Alex",
  "phone": "+52...",
  "lang": "es",
  "source": "terminal",
  "intent": "contact",
  "summary": "Wants inventory + WhatsApp alerts",
  "sessionKey": "abc-123"
}
```

At least one of `email`, `phone`, or `summary` is required.

### `GET /api/leads`

Requires `LEADS_READ_TOKEN` and header `Authorization: Bearer <token>`. Returns last 50 leads.

### `POST /api/chat`

Session message log linked to terminal usage.

## Terminal wiring

On home pages (`public/index.html`, `public/es/index.html`):

```html
data-leads-api="/api/leads"
```

Users can run **`lead tu@email.com`** or **`lead`** + follow-up in chat (see `public/agente/agente.js`).