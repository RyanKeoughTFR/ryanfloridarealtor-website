import { sendToFub, recordResult, type LeadRow, type FubEnv } from '../../shared/fub';

interface Env extends FubEnv { DB: D1Database }
const MAX_ATTEMPTS = 50; // roughly 12 hours of retries at 15-minute intervals

export default {
  async scheduled(_event: ScheduledController, env: Env, ctx: ExecutionContext) {
    const { results } = await env.DB.prepare(
      `SELECT * FROM leads
       WHERE fub_status != 'sent' AND fub_attempts < ?1
         AND created_at < strftime('%Y-%m-%dT%H:%M:%fZ','now','-2 minutes')
       ORDER BY created_at LIMIT 25`,
    ).bind(MAX_ATTEMPTS).all<LeadRow>();
    for (const lead of results) {
      const r = await sendToFub(env, lead);
      await recordResult(env.DB, lead.id, r);
      if (!r.ok) console.error('Retry failed', lead.id, r.status, r.error);
    }
  },
} satisfies ExportedHandler<Env>;
