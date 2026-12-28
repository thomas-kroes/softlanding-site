// GET /api/raised: what this round has raised, for the lanterns on the donate
// page. Runs as a Cloudflare Pages Function (functions/api/raised.js) and under
// `npm run dev`; the tests call it with a stubbed fetch (scripts/test-raised.js).
//
// One figure, from three places that never overlap:
//   - gifts made on this site, from Stripe (metadata source=website, set in
//     donate-checkout.js), since donate.json → goals.since;
//   - donations in the member portal, which gives one sum for the season;
//   - donate.json → goals.raised, typed by hand: what is in neither of those.
//
// The answer is only the sum, not even how it splits. Test money never counts:
// a test key is treated as no key, and the portal keeps its own test gifts to
// itself. A place that isn't live yet adds nothing. A place that fails makes the
// whole answer unknown, because a sum with a hole in it would be wrong; then the
// last good figure stands in, or the page keeps what the build wrote.

import { STRIPE_VERSION } from './donate-checkout.js';
import { isTbd } from './tbd.js';

export const STRIPE_LIST = 'https://api.stripe.com/v1/';
const TIMEOUT_MS = 8000;
const MAX_PAGES = 20;
const FRESH_MS = 60 * 60 * 1000;
const RETRY_MS = 5 * 60 * 1000;
const KEEP_S = 7 * 24 * 60 * 60;

// Something that should have answered and didn't. The message is logged, so it
// never holds a key, an amount or anything about a donor.
class Unavailable extends Error {}

/** "$3,200" → 3200, whole dollars; a [placeholder] is 0. */
export const typedDollars = (raised) => (isTbd(raised) ? 0 : Math.floor(Number(String(raised).replace(/[^0-9.]/g, '')) || 0));

async function ask(url, init, what, fetchImpl) {
  try {
    return await fetchImpl(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch {
    throw new Unavailable(`${what}-unreachable`);
  }
}

async function answer(res, what) {
  if (!res.ok) throw new Unavailable(`${what}-${res.status}`);
  try {
    return await res.json();
  } catch {
    throw new Unavailable(`${what}-not-json`);
  }
}

async function listAll(resource, params, key, fetchImpl) {
  const all = [];
  let after = '';
  for (let i = 0; i < MAX_PAGES; i++) {
    const query = new URLSearchParams({ limit: '100', ...params, ...(after && { starting_after: after }) });
    const res = await ask(`${STRIPE_LIST}${resource}?${query}`, { headers: { Authorization: `Bearer ${key}`, 'Stripe-Version': STRIPE_VERSION } }, resource, fetchImpl);
    const page = await answer(res, resource);
    if (!Array.isArray(page.data)) throw new Unavailable(`${resource}-shape`);
    all.push(...page.data);
    if (!page.has_more || !page.data.length) return all;
    after = page.data[page.data.length - 1].id;
  }
  throw new Unavailable(`${resource}-too-many`);
}

/**
 * The gifts themselves, in cents: without the card fee a donor added, less what
 * was refunded, and nothing for a payment the bank is disputing. A one-time
 * gift's charge carries our metadata; a monthly one's invoice does, and leads to
 * its charge.
 */
export function sumGifts(charges, invoices, { live = true } = {}) {
  const monthly = new Map();
  for (const invoice of invoices) {
    const meta = invoice.parent?.subscription_details?.metadata;
    for (const p of invoice.payments?.data || []) if (p.payment?.payment_intent) monthly.set(p.payment.payment_intent, meta);
  }
  let cents = 0;
  for (const c of charges) {
    const meta = c.metadata?.source ? c.metadata : monthly.get(c.payment_intent);
    if (meta?.source !== 'website' || c.status !== 'succeeded' || c.livemode !== live || c.disputed || c.currency !== 'usd') continue;
    const gift = Number(meta.gift_cents);
    if (Number.isInteger(gift) && gift > 0) cents += Math.max(0, Math.min(gift, c.amount - c.amount_refunded));
  }
  return cents;
}

// null: not taking real gifts yet.
async function fromWebsite(env, since, fetchImpl) {
  const key = (env.STRIPE_SECRET_KEY || '').trim();
  if (!/^(sk|rk)_live_/.test(key)) return null;
  const created = Math.floor(Date.parse(`${since}T00:00:00Z`) / 1000);
  if (!Number.isInteger(created)) throw new Unavailable('since');
  const [charges, invoices] = await Promise.all([
    listAll('charges', { 'created[gte]': created }, key, fetchImpl),
    listAll('invoices', { 'created[gte]': created, status: 'paid', 'expand[]': 'data.payments' }, key, fetchImpl)
  ]);
  return sumGifts(charges, invoices);
}

// null: no such address yet (the 2026 portal), no real payments there, or its
// open season is another year's.
async function fromPortal(site, fetchImpl) {
  const res = await ask(new URL('/api/donation-total', site.membersUrl).href, { headers: { Accept: 'application/json' } }, 'portal', fetchImpl);
  if (res.status === 404) return null;
  const { season, amount_cents: cents } = await answer(res, 'portal');
  if (cents === null || season !== String(site.campYear)) return null;
  if (!Number.isInteger(cents) || cents < 0) throw new Unavailable('portal-shape');
  return cents;
}

/** Whole dollars, or null when neither place takes real money yet. */
export async function countRaised(env, { donate, site, fetch: fetchImpl = fetch }) {
  const parts = await Promise.all([fromWebsite(env, donate.goals.since, fetchImpl), fromPortal(site, fetchImpl)]);
  if (parts.every((p) => p === null)) return null;
  return typedDollars(donate.goals.raised) + Math.floor(parts.reduce((sum, p) => sum + (p || 0), 0) / 100);
}

const json = (value, headers) => new Response(JSON.stringify(value), { headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers } });

// `cache` is Cloudflare's, one per data center; `npm run dev` has none. Every
// answer is kept, a failed one for less long, so visitors can't make this ask
// Stripe or the portal more than now and then.
export async function handleRaised(request, env, { donate, site, cache, fetch: fetchImpl = fetch, log = console.error, now = Date.now() } = {}) {
  const key = new URL('/api/raised', request.url).href;
  const kept = cache && await cache.match(key).then((r) => r && r.json()).catch(() => null);
  const send = (raised) => json({ raised }, { 'Cache-Control': 'public, max-age=300' });
  if (kept && now < kept.until) return send(kept.raised);
  let next;
  try {
    next = { raised: await countRaised(env, { donate, site, fetch: fetchImpl }), until: now + FRESH_MS };
  } catch (err) {
    log(JSON.stringify({ at: 'api/raised', outcome: 'unavailable', why: err instanceof Unavailable ? err.message : 'error' }));
    next = { raised: kept?.raised ?? null, until: now + RETRY_MS };
  }
  if (cache) await cache.put(key, json(next, { 'Cache-Control': `public, max-age=${KEEP_S}` })).catch(() => {});
  return send(next.raised);
}
