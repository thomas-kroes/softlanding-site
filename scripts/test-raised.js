// Tests for GET /api/raised (functions/api/raised.js → src/lib/raised.js), run by
// `npm run check`. No network: Stripe and the portal are a stubbed fetch.

import assert from 'node:assert/strict';
import { onRequestGet } from '../functions/api/raised.js';
import { countRaised, handleRaised, sumGifts, typedDollars } from '../src/lib/raised.js';
import { STRIPE_VERSION } from '../src/lib/donate-checkout.js';

const LIVE = 'rk_live_NOTAREALKEY';
const TEST = 'rk_test_NOTAREALKEY';
const site = { membersUrl: 'https://portal.test/', campYear: 2027 };
const donate = { goals: { since: '2026-12-28', raised: '[AMOUNT]' } };
const withTyped = { goals: { ...donate.goals, raised: '$1,200' } };
const NOW = 1_800_000_000_000;

let n = 0;
const gift = (dollars, over = {}, meta = {}) => ({
  id: `ch_${++n}`, payment_intent: `pi_${n}`, status: 'succeeded', livemode: true, disputed: false, currency: 'usd',
  amount: dollars * 100, amount_refunded: 0, metadata: { source: 'website', gift_cents: String(dollars * 100), ...meta }, ...over
});
const invoiceFor = (charge, dollars) => ({
  id: `in_${charge.id}`, parent: { subscription_details: { metadata: { source: 'website', gift_cents: String(dollars * 100) } } },
  payments: { data: [{ payment: { payment_intent: charge.payment_intent } }] }
});
const reply = (body, status = 200) => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status });
const portalSays = (amount_cents, season = '2027') => reply({ season, amount_cents, currency: 'usd' });

// `charges` is a list of pages. Anything may be a function, to fail in its own way.
function world({ charges = [[]], invoices = [], portal = () => reply({ error: 'No such endpoint' }, 404) } = {}) {
  const calls = [];
  const fetch = async (url, init) => {
    const u = new URL(url);
    calls.push({ url: u, init });
    if (u.host === 'portal.test') return portal();
    if (u.pathname === '/v1/invoices') return typeof invoices === 'function' ? invoices() : reply({ data: invoices, has_more: false });
    if (typeof charges === 'function') return charges();
    const after = u.searchParams.get('starting_after');
    const i = after ? charges.findIndex((p) => p.at(-1)?.id === after) + 1 : 0;
    return reply({ data: charges[i], has_more: i < charges.length - 1 });
  };
  return { fetch, calls };
}
const memory = () => {
  const store = new Map();
  return { store, match: async (k) => store.get(k)?.clone(), put: async (k, v) => { store.set(k, v); } };
};
const logged = [];
const log = (line) => logged.push(String(line));
const get = async (w, { key = LIVE, cache, now = NOW, content = donate, url = 'https://camp.test/api/raised' } = {}) => {
  const res = await handleRaised(new Request(url), { STRIPE_SECRET_KEY: key }, { donate: content, site, cache, fetch: w.fetch, log, now });
  assert.equal(res.status, 200);
  return res.json();
};

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('website gifts and portal donations add up, and only the sum leaves', async () => {
  const w = world({ charges: [[gift(50), gift(100)]], portal: () => portalSays(230050) });
  assert.deepEqual(await get(w), { raised: 2450 });
  const stripe = w.calls.filter((c) => c.url.host === 'api.stripe.com');
  assert.equal(stripe.length, 2);
  for (const c of stripe) {
    assert.equal(c.init.headers.Authorization, `Bearer ${LIVE}`);
    assert.equal(c.init.headers['Stripe-Version'], STRIPE_VERSION);
    assert.equal(c.url.searchParams.get('created[gte]'), String(Date.UTC(2026, 11, 28) / 1000));
    assert.ok(c.init.signal);
  }
  const portal = w.calls.find((c) => c.url.host === 'portal.test');
  assert.equal(portal.url.pathname, '/api/donation-total');
  assert.equal(portal.init.headers.Authorization, undefined, 'the Stripe key never goes to the portal');
});

test('money typed by hand is added on top', async () => {
  assert.deepEqual(await get(world({ charges: [[gift(50)]] }), { content: withTyped }), { raised: 1250 });
  assert.deepEqual(['[AMOUNT]', '', undefined, '$3,200', '$0'].map(typedDollars), [0, 0, 0, 3200, 0]);
});

test('every page of payments is read', async () => {
  assert.deepEqual(await get(world({ charges: [[gift(10), gift(20)], [gift(30)], [gift(40)]] })), { raised: 100 });
});

test('dues, portal donations and failed payments in the same Stripe account are not gifts made here', () => {
  const portalPaid = gift(100, { metadata: { csl_kind: 'dues+donation', csl_year: '2027' } });
  assert.equal(sumGifts([portalPaid, gift(70, { status: 'failed' }), gift(70, { currency: 'eur' }), gift(5)], []), 500);
});

test('the card fee is not part of the gift; refunds come off, disputes do not count', () => {
  assert.equal(sumGifts([gift(50, { amount: 5181 })], []), 5000);
  assert.equal(sumGifts([gift(50, { amount: 5181, amount_refunded: 5181 })], []), 0);
  assert.equal(sumGifts([gift(50, { amount_refunded: 2000 })], []), 3000);
  assert.equal(sumGifts([gift(50, { disputed: true })], []), 0);
});

test('a monthly gift counts each time it is paid, found through its invoice', () => {
  const first = gift(25, { metadata: {}, amount: 2606 });
  const second = gift(25, { metadata: {}, amount: 2606, amount_refunded: 2606 });
  assert.equal(sumGifts([first, second], [invoiceFor(first, 25), invoiceFor(second, 25)]), 2500);
});

test('test money never counts, whichever way it comes', async () => {
  assert.equal(sumGifts([gift(50, { livemode: false })], []), 0);
  const w = world({ charges: [[gift(50, { livemode: false })]], portal: () => portalSays(null, null) });
  assert.deepEqual(await get(w, { key: TEST }), { raised: null });
  assert.ok(w.calls.every((c) => c.url.host === 'portal.test'), 'a test key asks Stripe nothing');
});

test('nothing live yet: no figure, and the page keeps its own', async () => {
  assert.deepEqual(await get(world(), { key: '' }), { raised: null });
  assert.deepEqual(await get(world(), { key: '', content: withTyped }), { raised: null });
});

test('either half works before the other is live', async () => {
  assert.deepEqual(await get(world({ charges: [[gift(50)]] })), { raised: 50 });
  assert.deepEqual(await get(world({ portal: () => portalSays(90000) }), { key: '' }), { raised: 900 });
  assert.deepEqual(await get(world({ portal: () => portalSays(90000, '2026') }), { key: '' }), { raised: null }, 'another season is not this round');
});

test('a place that fails makes the total unknown, never smaller', async () => {
  const down = () => { throw new Error('down'); };
  for (const broken of [{ portal: down }, { portal: () => reply({}, 500) }, { portal: () => reply('<html>') }, { portal: () => portalSays(-5) },
    { charges: down }, { charges: () => reply({ error: {} }, 403) }, { invoices: () => reply({ error: {} }, 429) }, { invoices: () => reply({ nope: 1 }) }]) {
    logged.length = 0;
    assert.deepEqual(await get(world({ charges: [[gift(50)]], portal: () => portalSays(90000), ...broken })), { raised: null });
    assert.equal(logged.length, 1);
    assert.doesNotMatch(logged[0], /_live_|\$|90000|5000/);
  }
});

test('one count an hour, whatever the address looks like; a failure keeps the last good figure', async () => {
  const cache = memory();
  const good = world({ charges: [[gift(50)]] });
  assert.deepEqual(await get(good, { cache }), { raised: 50 });
  const asked = good.calls.length;
  assert.deepEqual(await get(good, { cache, now: NOW + 59 * 60000, url: 'https://camp.test/api/raised?x=1' }), { raised: 50 });
  assert.equal(good.calls.length, asked, 'answered from the cache');
  const bad = world({ portal: () => reply({}, 500) });
  assert.deepEqual(await get(bad, { cache, now: NOW + 61 * 60000 }), { raised: 50 });
  const tried = bad.calls.length;
  await get(bad, { cache, now: NOW + 63 * 60000 });
  assert.equal(bad.calls.length, tried, 'a failure is not asked again straight away');
  assert.deepEqual(await get(world({ charges: [[gift(75)]] }), { cache, now: NOW + 67 * 60000 }), { raised: 75 });
});

test('the function answers with no key and no cache, as under npm run dev', async () => {
  const real = globalThis.fetch;
  globalThis.fetch = world().fetch;
  try {
    const res = await onRequestGet({ request: new Request('https://camp.test/api/raised'), env: {} });
    assert.deepEqual([res.status, await res.json()], [200, { raised: null }]);
  } finally {
    globalThis.fetch = real;
  }
});

test('countRaised rounds down to whole dollars', async () => {
  const w = world({ charges: [[gift(1, { amount: 199 }, { gift_cents: '199' })]] });
  assert.equal(await countRaised({ STRIPE_SECRET_KEY: LIVE }, { donate, site, fetch: w.fetch }), 1);
});

let failed = 0;
for (const [name, fn] of tests) {
  try {
    await fn();
  } catch (err) {
    failed++;
    console.error(`FAIL ${name}\n${err.stack}`);
  }
}
if (failed) process.exit(1);
console.log(`Donation total: ${tests.length} tests pass.`);
