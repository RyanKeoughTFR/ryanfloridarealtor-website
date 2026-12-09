// Cloudflare Worker: serves the built Astro site (dist/) as static assets,
// handles the lead form at POST /api/lead, and retries unsent leads on a schedule.
import { handleLead, type Env } from './lead';
import { retryLeads } from './retry';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/lead') {
      if (request.method !== 'POST') {
        return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
      }
      return handleLead(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
  },
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(retryLeads(env));
  },
} satisfies ExportedHandler<Env>;
