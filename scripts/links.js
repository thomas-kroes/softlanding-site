// Checks that every outside link on the site still works.
//
//   npm run links
//
// Builds the site, collects every https:// link from the pages (the
// newsletter archive included), and asks each address once. Internal links
// are already checked by `npm run check`; this is for the rest of the web,
// which changes without telling us. Run it once a year (YEARLY.md) and
// whenever a page gains outside links.
//
// Each link ends up as one of:
//   ok          the page answered
//   moved       it answered from another address: update the link
//   broken      404, 410, or the site is gone: fix or remove the link
//   check       the site wouldn't answer a script (a bot check, a sign-in, a
//               rate limit): open it in a browser and look
//
// Exits with 1 if anything is broken, so it can run in CI.

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const UA = 'softlanding-site link check (+https://campsoftlanding.co)';
const TIMEOUT = 20000;
const AT_ONCE = 6;

execFileSync(process.execPath, [join(root, 'scripts/build.js')], { stdio: 'inherit' });

// Every page's outside links, and which pages use each.
const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) files.push(p);
  }
})(dist);

const used = new Map();
for (const file of files) {
  const page = '/' + relative(dist, file).replace(/(^|\/)index\.html$/, '$1');
  for (const m of readFileSync(file, 'utf8').matchAll(/<a\s[^>]*href="(https:\/\/[^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (!used.has(url)) used.set(url, new Set());
    used.get(url).add(page);
  }
}

async function ask(url, method) {
  const res = await fetch(url, {
    method,
    redirect: 'follow',
    headers: { 'user-agent': UA, accept: 'text/html,application/pdf;q=0.9,*/*;q=0.8' },
    signal: AbortSignal.timeout(TIMEOUT)
  });
  res.body?.cancel().catch(() => {});
  return res;
}

async function check(url) {
  try {
    let res = await ask(url, 'HEAD');
    // Plenty of sites don't do HEAD properly; ask again the ordinary way.
    if (res.status >= 400) res = await ask(url, 'GET');
    const s = res.status;
    const strip = (u) => u.split('#')[0].replace(/\/$/, '');
    if (s === 404 || s === 410) return ['broken', String(s)];
    if (s === 401 || s === 403 || s === 429 || res.headers.get('cf-mitigated')) return ['check', String(s)];
    if (s >= 400) return ['broken', String(s)];
    // A page behind a sign-in (Facebook, say) is fine for people, not for scripts.
    if (res.redirected && /\/(login|signin|sign_in|auth)\b/i.test(new URL(res.url).pathname)) return ['check', 'asks to sign in'];
    if (res.redirected && strip(res.url) !== strip(url)) return ['moved', res.url];
    return ['ok', String(s)];
  } catch (e) {
    const why = e.cause?.code || e.name || 'error';
    // A name that doesn't resolve is a dead site; a timeout may only be a slow one.
    return [why === 'ENOTFOUND' ? 'broken' : 'check', why];
  }
}

const urls = [...used.keys()].sort();
const results = new Map();
let next = 0;
await Promise.all(Array.from({ length: AT_ONCE }, async () => {
  while (next < urls.length) {
    const url = urls[next++];
    results.set(url, await check(url));
  }
}));

const order = ['broken', 'moved', 'check', 'ok'];
const counts = Object.fromEntries(order.map((k) => [k, 0]));
for (const kind of order) {
  for (const url of urls) {
    const [k, note] = results.get(url);
    if (k !== kind) continue;
    counts[k]++;
    if (k === 'ok') continue;
    const pages = [...used.get(url)];
    console.log(`${k.padEnd(7)} ${url}\n        ${k === 'moved' ? `now ${note}` : note}; on ${pages.slice(0, 3).join(', ')}${pages.length > 3 ? ` and ${pages.length - 3} more` : ''}`);
  }
}
console.log(`\n${urls.length} outside links: ${order.map((k) => `${counts[k]} ${k}`).join(', ')}.`);
if (counts.check) console.log('Open the "check" ones in a browser: those sites don\'t answer scripts.');
process.exitCode = counts.broken ? 1 : 0;
