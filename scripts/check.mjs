// Self-check. `npm run check` after `npm run build`.
// 1) WhatsApp message builder (imports the TS source directly; needs Node 23.6+).
// 2) Built HTML in dist/: one h1 per page, internal links and anchors resolve, assets exist,
//    new-tab links are noopener, WhatsApp links target the right number, no fabricated or demo data.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { buildEnquiry, formatDate, formatTime } from '../src/lib/whatsapp.ts';

assert.equal(formatTime('20:30'), '8:30 PM');
assert.equal(formatTime('00:15'), '12:15 AM');
assert.equal(formatTime('12:00'), '12:00 PM');
assert.equal(formatDate('2026-12-19'), 'Sat, 19 Dec 2026');
assert.equal(formatDate('2027-01-01'), 'Fri, 1 Jan 2027');
assert.equal(formatDate('bad'), '');
assert.equal(
  buildEnquiry({}),
  "Hi Marcopolo Cafe! I'd like to enquire about a table reservation.\n\nDate: \nPreferred time: \nNumber of guests: \nAdditional requests: \n\nPlease let me know the availability. Thank you!",
);
const full = buildEnquiry({ date: '2026-12-19', time: '20:30', guests: ' 6 ', notes: ' Birthday ' });
for (const line of ['Date: Sat, 19 Dec 2026', 'Preferred time: 8:30 PM', 'Number of guests: 6', 'Additional requests: Birthday'])
  assert.ok(full.includes(line), line);
console.log('ok  whatsapp message builder');

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
if (!existsSync(dist)) {
  console.log('skip output checks: run `npm run build` first');
  process.exit(0);
}

const files = readdirSync(dist).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(files.map((f) => [f, readFileSync(join(dist, f), 'utf8')]));
const ids = (s) => new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const homeIds = ids(html['index.html']);
const routeExists = (p) => p === '/' || existsSync(join(dist, `${p}.html`)) || existsSync(join(dist, p));
const banned = [/9876543210/, /hello@marcopolocafe/i, /made with/i, /lorem ipsum/i, /80 feet road/i, /est\.\s*20\d\d/i];
const errors = [];

for (const [file, s] of Object.entries(html)) {
  const h1s = (s.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) errors.push(`${file}: ${h1s} h1 elements`);
  const own = ids(s);

  for (const [, href] of s.matchAll(/\shref="([^"]+)"/g)) {
    if (href.startsWith('#') && !own.has(href.slice(1))) errors.push(`${file}: missing anchor ${href}`);
    else if (href.startsWith('/#') && !homeIds.has(href.slice(2))) errors.push(`${file}: missing home anchor ${href}`);
    else if (href.startsWith('/') && !href.startsWith('/#') && !routeExists(href.split('#')[0])) errors.push(`${file}: broken link ${href}`);
    if (href.includes('wa.me/') && !href.startsWith('https://wa.me/919972233808?text=')) errors.push(`${file}: wrong WhatsApp link ${href}`);
  }
  for (const [, src] of s.matchAll(/\ssrc="(\/[^"]+)"/g)) if (!existsSync(join(dist, src))) errors.push(`${file}: missing asset ${src}`);
  for (const [tag] of s.matchAll(/<a\s[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(tag)) errors.push(`${file}: _blank without noopener`);
  for (const re of banned) if (re.test(s)) errors.push(`${file}: banned content ${re}`);
}

if (errors.length) {
  console.error(errors.map((e) => `FAIL ${e}`).join('\n'));
  process.exit(1);
}
console.log(`ok  ${files.length} pages: h1, links, anchors, assets, link safety, banned content`);
