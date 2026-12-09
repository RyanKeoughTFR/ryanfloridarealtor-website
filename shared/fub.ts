// Follow Up Boss Events API: https://docs.followupboss.com/reference/events-post
// Auth: HTTP Basic with the API key as the username and an empty password.

export interface LeadRow {
  id: string;
  created_at: string;
  form_type: string;
  first_name: string;
  last_name: string | null;
  email: string;
  phone: string | null;
  consent: number;
  page_url: string | null;
  fields: string;
}

export interface FubEnv {
  FUB_API_KEY?: string;
  FUB_SYSTEM_KEY?: string; // optional: issued when a system is registered with FUB
  FUB_API_URL?: string; // testing only; defaults to the real FUB endpoint
}

const SYSTEM = 'RyanFloridaRealtor.com';
const SOURCE = 'RyanFloridaRealtor.com';

const EVENT_TYPE: Record<string, string> = {
  seller: 'Seller Inquiry',
  buyer: 'General Inquiry',
  contact: 'General Inquiry',
  guide: 'Registration',
};

export function buildEvent(lead: LeadRow) {
  const f = JSON.parse(lead.fields) as Record<string, string>;
  const lines: string[] = [];
  if (f.propertyAddress) lines.push(`Property address: ${f.propertyAddress}`);
  if (f.timeframe) lines.push(`Timeframe: ${f.timeframe}`);
  if (f.searchArea) lines.push(`Looking in: ${f.searchArea}`);
  if (f.priceRange) lines.push(`Price range: ${f.priceRange}`);
  if (f.area) lines.push(`Area page: ${f.area}`);
  if (f.guide) lines.push(`Guide requested: ${f.guide}`);
  lines.push(`Consent to calls/texts: ${lead.consent ? 'yes' : 'no'}`);
  lines.push(`Website lead id: ${lead.id}`);

  const tags = ['Website', `Website ${lead.form_type}`];
  if (f.guide) tags.push(`Guide: ${f.guide}`);
  if (f.area) tags.push(`Area: ${f.area}`);

  const event: Record<string, unknown> = {
    source: SOURCE,
    system: SYSTEM,
    type: EVENT_TYPE[lead.form_type] ?? 'General Inquiry',
    message: f.message || undefined,
    description: lines.join('\n'),
    occurredAt: lead.created_at,
    pageUrl: lead.page_url || undefined,
    person: {
      firstName: lead.first_name,
      lastName: lead.last_name || undefined,
      emails: [{ value: lead.email }],
      phones: lead.phone ? [{ value: lead.phone }] : undefined,
      tags,
    },
  };
  if (lead.form_type === 'seller' && f.propertyAddress) {
    event.property = { street: f.propertyAddress };
  }
  return event;
}

export async function sendToFub(env: FubEnv, lead: LeadRow): Promise<{ ok: boolean; status: number; error?: string }> {
  if (!env.FUB_API_KEY) return { ok: false, status: 0, error: 'FUB_API_KEY is not set' };
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: 'Basic ' + btoa(`${env.FUB_API_KEY}:`),
    'X-System': SYSTEM,
  };
  if (env.FUB_SYSTEM_KEY) headers['X-System-Key'] = env.FUB_SYSTEM_KEY;
  try {
    const res = await fetch(env.FUB_API_URL || 'https://api.followupboss.com/v1/events', {
      method: 'POST',
      headers,
      body: JSON.stringify(buildEvent(lead)),
      signal: AbortSignal.timeout(10_000),
    });
    // 200 = event added to existing person, 201 = new person, 204 = lead flow archived (accepted, ignored)
    if (res.status >= 200 && res.status < 300) return { ok: true, status: res.status };
    const text = (await res.text()).slice(0, 500);
    return { ok: false, status: res.status, error: text };
  } catch (err) {
    return { ok: false, status: 0, error: String(err).slice(0, 500) };
  }
}

export async function recordResult(db: D1Database, id: string, r: { ok: boolean; status: number; error?: string }) {
  await db
    .prepare(
      `UPDATE leads SET fub_attempts = fub_attempts + 1, fub_http_status = ?1,
         fub_status = CASE WHEN ?2 THEN 'sent' ELSE 'failed' END,
         fub_last_error = ?3,
         fub_sent_at = CASE WHEN ?2 THEN strftime('%Y-%m-%dT%H:%M:%fZ','now') ELSE fub_sent_at END
       WHERE id = ?4`,
    )
    .bind(r.status, r.ok ? 1 : 0, r.error ?? null, id)
    .run();
}
