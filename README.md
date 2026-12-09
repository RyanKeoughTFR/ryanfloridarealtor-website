# RyanFloridaRealtor.com

Astro static site for Ryan Keough, Broker Associate, True Floridian Realty. Hosted on Cloudflare Pages.
Leads are saved to Cloudflare D1 first, then sent to Follow Up Boss.

## Layout
- `src/data/site.ts`: names, contact details, disclaimers. The brokerage's licensed name lives here only.
- `src/data/testimonials.ts`, `src/data/areas.ts`: approved reviews and area page content (places, never people).
- `src/pages/`: one file per page. Area pages are generated from `areas.ts`.
- `functions/api/lead.ts`: Pages Function behind every form (`POST /api/lead`).
- `shared/fub.ts`: Follow Up Boss Events API client (used by the function and the retry worker).
- `migrations/`: D1 database schema for leads.
- `retry-worker/`: scheduled Worker that resends any lead FUB didn't accept, every 15 minutes.
- `scripts/check-compliance.mjs`: fails the build check if a page lacks the brokerage name near contact points,
  lacks the Equal Housing notice, or contains steering or unsupported-claim phrases.

## Commands
```
npm install
npm run dev               # local site at http://localhost:4321
npm run build && npm run check:compliance
npx wrangler d1 migrations apply website-leads --local
npm run preview           # site + lead function locally (wrangler)
```

## Cloudflare setup (one time)
1. Workers & Pages → Create → Pages → Connect to Git → pick this repo.
   Build command `npm run build`, output directory `dist`.
2. Storage & Databases → D1 → Create database `website-leads`. Copy its ID into `wrangler.toml` and
   `retry-worker/wrangler.toml`, then apply `migrations/0001_leads.sql` (D1 console or `wrangler d1 migrations apply website-leads --remote`).
3. Pages project → Settings → Bindings → add D1 binding `DB` → `website-leads`.
4. Pages project → Settings → Variables and Secrets → add secret `FUB_API_KEY` (from FUB Admin → API).
5. Optional spam check: Turnstile → add widget for the domain; set `PUBLIC_TURNSTILE_SITE_KEY` (build variable)
   and secret `TURNSTILE_SECRET_KEY`.
6. Deploy `retry-worker` (`cd retry-worker && npx wrangler deploy`) and add the same `FUB_API_KEY` secret to it.

## Viewing leads
Cloudflare dashboard → D1 → `website-leads` → Console: `SELECT * FROM leads ORDER BY created_at DESC;`
`fub_status` shows `sent` or `failed` (with the error) for each lead.

## Before launch (open items)
Search the code for `TODO(Ryan)`: licensed brokerage name, registered agent name, photos, social links,
the Noelle testimonial question, guide PDF links, and old Carrd URL redirects in `public/_redirects`.
