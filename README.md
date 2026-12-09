# RyanFloridaRealtor.com

Astro static site for Ryan Keough, Broker Associate, True Floridian Realty. Hosted on Cloudflare Workers (static assets + Workers Builds).
Leads are saved to Cloudflare D1 first, then sent to Follow Up Boss.

## Layout
- `src/data/site.ts`: names, contact details, disclaimers. The brokerage's licensed name lives here only.
- `src/data/testimonials.ts`, `src/data/areas.ts`: approved reviews and area page content (places, never people).
- `src/pages/`: one file per page. Area pages are generated from `areas.ts`.
- `worker/index.ts`: the Worker. Serves `dist/`, routes `POST /api/lead` to `worker/lead.ts`, and every
  15 minutes runs `worker/retry.ts` to resend any lead Follow Up Boss didn't accept.
- `shared/fub.ts`: Follow Up Boss Events API client.
- `migrations/`: D1 database schema for leads.
- `wrangler.jsonc`: Worker config (assets, D1 binding, cron).
- `scripts/check-compliance.mjs`: fails the build check if a page lacks the brokerage name near contact points,
  lacks the Equal Housing notice, or contains steering or unsupported-claim phrases.

## Commands
```
npm install
npm run dev               # local site at http://localhost:4321
npm run build && npm run check:compliance
npx wrangler d1 migrations apply website-leads --local
npm run preview           # site + lead handler locally (wrangler dev)
```

## Cloudflare setup (one time)
1. Storage & Databases → D1 → `website-leads` → Console: run `migrations/0001_leads.sql`.
2. Workers & Pages → Create application → Import a repository (Git) → this repo.
   Build command `npm run build`, deploy command `npx wrangler deploy`.
3. The Worker → Settings → Variables and Secrets → add secret `FUB_API_KEY` (FUB Admin → API).
4. Optional spam check: Turnstile widget; build variable `PUBLIC_TURNSTILE_SITE_KEY`, secret `TURNSTILE_SECRET_KEY`.

## Viewing leads
Cloudflare dashboard → D1 → `website-leads` → Console: `SELECT * FROM leads ORDER BY created_at DESC;`
`fub_status` shows `sent` or `failed` (with the error) for each lead.

## Before launch (open items)
Search the code for `TODO(Ryan)`: licensed brokerage name, registered agent name, photos, social links,
the Noelle testimonial question, guide PDF links, and old Carrd URL redirects in `public/_redirects`.
