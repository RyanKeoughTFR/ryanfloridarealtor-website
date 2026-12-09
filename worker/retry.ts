import { sendToFub, recordResult, type LeadRow } from '../shared/fub';
import type { Env } from './lead';
import { ensureSchema } from '../shared/schema';

const MAX_ATTEMPTS = 50; // roughly 12 hours of retries at 15-minute intervals

// Every 15 minutes: resend any lead that did not reach Follow Up Boss.
export async function retryLeads(env: Env) {
  await ensureSchema(env.DB);
  {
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
  }
}
