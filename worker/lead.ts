// POST /api/lead
// 1) validate  2) save to D1 (always first)  3) send to Follow Up Boss in the background.
// If FUB fails, the lead stays in D1 as 'failed' and the scheduled retry resends it.
import { sendToFub, recordResult, type LeadRow, type FubEnv } from '../shared/fub';
import { ensureSchema } from '../shared/schema';

export interface Env extends FubEnv {
  DB: D1Database;
  ASSETS: Fetcher;
  TURNSTILE_SECRET_KEY?: string;
}

const FORM_TYPES = new Set(['seller', 'buyer', 'contact', 'guide']);
const ALLOWED_FIELDS = [
  'formType', 'firstName', 'lastName', 'email', 'phone', 'message', 'propertyAddress',
  'timeframe', 'searchArea', 'priceRange', 'area', 'guide', 'pageUrl', 'consent',
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function reply(request: Request, status: number, body: Record<string, unknown>) {
  const wantsJson = (request.headers.get('Accept') || '').includes('application/json');
  if (wantsJson) return Response.json(body, { status });
  if (body.ok) return Response.redirect(new URL(String(body.redirect), request.url).href, 303);
  return new Response(String(body.error || 'Error'), { status, headers: { 'Content-Type': 'text/plain' } });
}

async function verifyTurnstile(secret: string, token: string | null, ip: string | null) {
  if (!token) return false;
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  const data = (await res.json()) as { success?: boolean };
  return !!data.success;
}

export async function handleLead(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, 400, { ok: false, error: 'Invalid form submission.' });
  }

  // Honeypot: bots fill hidden fields. Pretend success, store nothing.
  if (String(form.get('company') || '').trim()) {
    return reply(request, 200, { ok: true, redirect: '/thank-you/' });
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const ok = await verifyTurnstile(
      env.TURNSTILE_SECRET_KEY,
      form.get('cf-turnstile-response') as string | null,
      request.headers.get('CF-Connecting-IP'),
    );
    if (!ok) return reply(request, 400, { ok: false, error: 'Please complete the spam check and try again.' });
  }

  const fields: Record<string, string> = {};
  for (const key of ALLOWED_FIELDS) {
    const v = form.get(key);
    if (typeof v === 'string' && v.trim()) fields[key] = v.trim().slice(0, key === 'message' ? 4000 : 300);
  }

  const formType = FORM_TYPES.has(fields.formType) ? fields.formType : 'contact';
  const email = (fields.email || '').toLowerCase();
  if (!fields.firstName) return reply(request, 400, { ok: false, error: 'Please enter your first name.' });
  if (!EMAIL_RE.test(email)) return reply(request, 400, { ok: false, error: 'Please enter a valid email address.' });

  const lead: LeadRow = {
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    form_type: formType,
    first_name: fields.firstName,
    last_name: fields.lastName || null,
    email,
    phone: fields.phone || null,
    consent: fields.consent === 'yes' ? 1 : 0,
    page_url: fields.pageUrl || request.headers.get('Referer'),
    fields: JSON.stringify(fields),
  };

  const save = () =>
    env.DB.prepare(
      `INSERT INTO leads (id, created_at, form_type, first_name, last_name, email, phone, consent, page_url, fields, user_agent, ip_country)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)`,
    )
      .bind(
        lead.id, lead.created_at, lead.form_type, lead.first_name, lead.last_name, lead.email, lead.phone,
        lead.consent, lead.page_url, lead.fields,
        (request.headers.get('User-Agent') || '').slice(0, 300),
        (request as Request & { cf?: { country?: string } }).cf?.country ?? null,
      )
      .run();
  try {
    try {
      await save();
    } catch (err) {
      if (!String(err).includes('no such table')) throw err;
      await ensureSchema(env.DB);
      await save();
    }
  } catch (err) {
    console.error('D1 insert failed', err);
    return reply(request, 500, {
      ok: false,
      error: 'Sorry, we could not save your message. Please call or email Ryan directly.',
    });
  }

  // Saved. Send to FUB without making the visitor wait.
  ctx.waitUntil(
    sendToFub(env, lead).then((r) => {
      if (!r.ok) console.error('FUB send failed', lead.id, r.status, r.error);
      return recordResult(env.DB, lead.id, r);
    }),
  );

  const redirect = formType === 'guide' && fields.guide ? `/thank-you/?guide=${encodeURIComponent(fields.guide)}` : '/thank-you/';
  return reply(request, 200, { ok: true, redirect });
}
