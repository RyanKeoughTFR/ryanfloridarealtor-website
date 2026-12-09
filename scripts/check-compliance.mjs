// Scans the built site (dist/) for Florida advertising and Fair Housing red flags.
// Run after `npm run build`. Exits non-zero if any page fails, so a bad page can't ship.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BROKERAGE = 'True Floridian Realty';
// Phrases that describe people or steer (Fair Housing) or make unsupported claims.
const BANNED = [
  /family[- ]friendly/i, /\bsafe (neighborhood|area|community)\b/i, /\bexclusive (neighborhood|community|area)\b/i,
  /\bperfect for (families|retirees|singles|couples|young)/i, /\b(retirees|young professionals|empty nesters|bachelor)\b/i,
  /\b(christian|jewish|muslim|catholic) (neighborhood|community)\b/i, /\bethnic\b/i, /\bintegrated\b/i,
  /\bwalking distance\b/i, /\bgood schools?\b/i, /\bbest schools?\b/i, /\btop[- ]rated schools?\b/i,
  /\bmaster bedroom\b/i, /\bno (kids|children|students)\b/i, /\bable[- ]bodied\b/i,
  /#1\b/, /\bnumber one\b/i, /\bsells? faster than\b/i, /\bguarantee(d)? (sale|to sell)\b/i,
];
const STAT = /\b\d+(\.\d+)?\s?%|\$\d[\d,.]*\s?(million|billion|[MB]\b)/gi;

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})('dist');

let failures = 0;
const warn = [];
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const problems = [];
  if (!text.includes(BROKERAGE)) problems.push('brokerage name missing');
  if (!/Equal Housing Opportunity/.test(text)) problems.push('Equal Housing Opportunity notice missing');
  // Each contact point (tel:/mailto:/form) needs the brokerage name close by (rule 61J2-10.025(3)).
  const contactRe = /href="(tel:|mailto:)|<form/g;
  let m;
  while ((m = contactRe.exec(html))) {
    const window = html.slice(Math.max(0, m.index - 1500), m.index + 1500);
    if (!window.includes(BROKERAGE)) { problems.push(`contact point without nearby brokerage name at offset ${m.index}`); break; }
  }
  for (const re of BANNED) if (re.test(text)) problems.push(`flagged phrase: ${text.match(re)[0]}`);
  const stats = text.match(STAT);
  if (stats) warn.push(`${file}: figures to confirm are sourced: ${[...new Set(stats)].join(', ')}`);
  if (problems.length) { failures++; console.error(`FAIL ${file}\n  - ${problems.join('\n  - ')}`); }
}
for (const w of warn) console.warn(`CHECK ${w}`);
console.log(`${files.length} pages checked, ${failures} failed.`);
process.exit(failures ? 1 : 0);
