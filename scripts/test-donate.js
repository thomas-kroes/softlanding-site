// Tests for POST /api/donate (functions/api/donate.js → src/lib/donate-checkout.js),
// run by `npm run check`. No network: Stripe is a stubbed fetch. Node built-ins only.

import assert from 'node:assert/strict';
import { onRequestPost, onRequestGet } from '../functions/api/donate.js';
import { handleDonation, STRIPE_VERSION, STRIPE_API } from '../src/lib/donate-checkout.js';
import { grossUp, parseAmount } from '../src/lib/giving.js';
import donate from '../src/content/donate.json' with { type: 'json' };
import legal from '../src/content/legal.json' with { type: 'json' };
import site from '../src/content/site.json' with { type: 'json' };

const ORIGIN = 'https://campsoftlanding.co';
const KEY = 'sk_test_51NOTAREALKEYxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
const NAME = 'Dusty Teapot Person';
const CHECKOUT_URL = 'https://checkout.stripe.com/c/pay/cs_test_abc123';
const UNAVAILABLE = `${ORIGIN}/donate/unavailable/`;

// Everything any code path logs, to prove no secret or donor detail is in it.
const logged = [];
const log = (line) => logged.push(String(line));
for (const k of ['log', 'info', 'warn', 'error', 'debug']) {
  const orig = console[k];
  console[k] = (...a) => { logged.push(a.join(' ')); if (k === 'error' && process.env.DEBUG) orig(...a); };
}

function request(fields, { origin = ORIGIN, url = `${ORIGIN}/api/donate`, type = 'application/x-www-form-urlencoded', headers = {} } = {}) {
  const body = new URLSearchParams(fields).toString();
  const h = { 'content-type': type, 'user-agent': 'test', 'cf-connecting-ip': '203.0.113.7', ...headers };
  if (origin !== null) h.origin = origin;
  return new Request(url, { method: 'POST', headers: h, body });
}

// A fake Stripe. `reply` decides each answer; every call is recorded.
function stripe(reply = () => ({ status: 200, body: { id: 'cs_test_abc123', url: CHECKOUT_URL } })) {
  const calls = [];
  const fetch = async (url, init) => {
    calls.push({ url, init, params: new URLSearchParams(init.body) });
    const r = reply(calls.length);
    if (r instanceof Error) throw r;
    return new Response(JSON.stringify(r.body), { status: r.status, headers: { 'content-type': 'application/json', 'request-id': 'req_test' } });
  };
  return { fetch, calls };
}

const base = { frequency: 'once', amount_once: '50', amount_monthly: '25', other: '', fund: 'any' };
const run = (fields, env = { STRIPE_SECRET_KEY: KEY }, s = stripe(), opts = {}) =>
  handleDonation(request(fields, opts), env, { donate, legal, site, fetch: s.fetch, log, now: 1_800_000_000_000 }).then((res) => ({ res, s }));

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('one-time gift from the ladder goes to Stripe Checkout', async () => {
  const { res, s } = await run({ ...base, fund: 'shower' });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), CHECKOUT_URL);
  assert.equal(s.calls.length, 1);
  const { url, init, params: p } = s.calls[0];
  assert.equal(url, STRIPE_API);
  assert.equal(init.method, 'POST');
  assert.equal(init.headers.Authorization, `Bearer ${KEY}`);
  assert.equal(init.headers['Stripe-Version'], STRIPE_VERSION);
  assert.match(init.headers['Idempotency-Key'], /^donate-[0-9a-f]{64}$/);
  assert.ok(init.signal, 'has a timeout signal');
  assert.equal(p.get('mode'), 'payment');
  assert.equal(p.get('submit_type'), 'donate');
  assert.equal(p.get('line_items[0][price_data][unit_amount]'), '5000');
  assert.equal(p.get('line_items[0][price_data][currency]'), 'usd');
  assert.equal(p.get('line_items[0][quantity]'), '1');
  assert.equal(p.get('line_items[0][price_data][recurring][interval]'), null);
  assert.equal(p.get('line_items[1][price_data][unit_amount]'), null, 'no fee line');
  assert.deepEqual(p.getAll('allowed_payment_method_types[]'), ['card']);
  assert.equal(p.get('wallet_options[link][display]'), 'never');
  assert.ok(![...p.keys()].some((k) => k.startsWith('payment_method_types')), 'payment_method_types was removed in 2026-09-30.endive');
  assert.ok(!init.body.includes('us_bank_account'));
  assert.equal(p.get('phone_number_collection[enabled]'), null);
  assert.equal(p.get('billing_address_collection'), 'auto');
  assert.equal(p.get('success_url'), `${ORIGIN}/donate/thanks/`);
  assert.equal(p.get('cancel_url'), `${ORIGIN}/donate/`);
  assert.equal(p.get('metadata[fund]'), 'shower');
  assert.equal(p.get('payment_intent_data[metadata][fund]'), 'shower');
  assert.equal(p.get('metadata[cover_fee]'), 'no');
  assert.equal(p.get('metadata[thank_by_name]'), 'no');
  const text = p.get('custom_text[submit][message]');
  assert.match(text, /not deductible as charitable contributions/);
  assert.match(text, /501\(c\)\(6\)/);
  assert.match(text, /info@campsoftlanding\.co/);
  assert.ok(!/\[[^\]]*\](?!\()/.test(text), 'no [placeholders] on Stripe’s page');
  assert.ok(!/tax-deductible donation/i.test(text));
  assert.ok(text.length <= 1200);
});

test('monthly gift with a typed amount is a subscription', async () => {
  const { res, s } = await run({ ...base, frequency: 'monthly', other: ' $1,025.5 ', fund: 'pn', thank_by_name: 'on', thank_name: NAME });
  assert.equal(res.headers.get('location'), CHECKOUT_URL);
  const p = s.calls[0].params;
  assert.equal(p.get('mode'), 'subscription');
  assert.equal(p.get('submit_type'), null);
  assert.equal(p.get('line_items[0][price_data][unit_amount]'), '102550');
  assert.equal(p.get('line_items[0][price_data][recurring][interval]'), 'month');
  assert.equal(p.get('subscription_data[metadata][fund]'), 'pn');
  assert.equal(p.get('subscription_data[metadata][thank_name]'), NAME);
  assert.equal(p.get('metadata[thank_by_name]'), 'yes');
  assert.equal(p.get('payment_intent_data[metadata][fund]'), null);
});

test('covering the fee adds a fee line so the camp receives the whole gift', async () => {
  const { s } = await run({ ...base, cover_fees: 'on' });
  const p = s.calls[0].params;
  assert.equal(p.get('line_items[0][price_data][unit_amount]'), '5000');
  assert.equal(p.get('line_items[1][price_data][unit_amount]'), '181');
  assert.equal(p.get('metadata[fee_cents]'), '181');
  assert.equal(p.get('metadata[cover_fee]'), 'yes');

  const monthly = (await run({ ...base, frequency: 'monthly', cover_fees: 'on' })).s.calls[0].params;
  assert.equal(monthly.get('line_items[1][price_data][recurring][interval]'), 'month');
  assert.equal(monthly.get('line_items[1][price_data][unit_amount]'), String(grossUp(2500, donate.fee) - 2500));
});

test('fee maths: the smallest total that nets the gift, for every amount', () => {
  const { basisPoints: bp, fixedCents: fixed } = donate.fee;
  assert.equal(bp, 290);
  assert.equal(fixed, 30);
  const net = (t) => t - Math.round((t * bp) / 10000) - fixed;
  for (let c = 100; c <= donate.limits.max * 100; c += c < 20000 ? 1 : 997) {
    const t = grossUp(c, donate.fee);
    assert.ok(net(t) >= c, `${c}: total ${t} nets ${net(t)}`);
    assert.ok(net(t - 1) < c + 1, `${c}: total ${t} is more than needed`);
  }
  assert.equal(grossUp(5000, donate.fee), 5181);
  assert.equal(grossUp(10000, donate.fee), 10330);
});

test('bad amounts never reach Stripe', async () => {
  const bad = [
    { other: 'abc' }, { other: '0.50' }, { other: '0' }, { other: '-5' }, { other: '1e3' }, { other: '5.555' },
    { other: String(donate.limits.max + 0.01) }, { other: '99999999' },
    { amount_once: '37' }, { amount_once: '' }, { amount_once: '50.00' }, { frequency: 'weekly' }, { frequency: '' }
  ];
  for (const b of bad) {
    const { res, s } = await run({ ...base, ...b });
    assert.equal(res.headers.get('location'), UNAVAILABLE, JSON.stringify(b));
    assert.equal(s.calls.length, 0, JSON.stringify(b));
  }
  assert.equal(parseAmount('10,000'), 1000000);
  assert.equal(parseAmount('$.5'), null);
});

test('limits are inclusive', async () => {
  for (const other of [String(donate.limits.min), String(donate.limits.max)]) {
    const { res } = await run({ ...base, other });
    assert.equal(res.headers.get('location'), CHECKOUT_URL, other);
  }
});

test('unknown fund, odd flags, repeated fields and long names are refused', async () => {
  for (const b of [{ fund: 'yacht' }, { fund: '' }, { cover_fees: 'yes' }, { thank_by_name: 'true' }, { thank_name: 'x'.repeat(81), thank_by_name: 'on' }, { thank_name: 'a\u0000b', thank_by_name: 'on' }]) {
    const { res, s } = await run({ ...base, ...b });
    assert.equal(res.headers.get('location'), UNAVAILABLE, JSON.stringify(b));
    assert.equal(s.calls.length, 0);
  }
  const twice = new URLSearchParams(base);
  twice.append('fund', 'tea');
  const { res } = await run(twice);
  assert.equal(res.headers.get('location'), UNAVAILABLE);
  const { res: missing } = await run(Object.fromEntries(Object.entries(base).filter(([k]) => k !== 'fund')));
  assert.equal(missing.headers.get('location'), UNAVAILABLE);
});

test('a name without "thank me by name" is not sent', async () => {
  const { s } = await run({ ...base, thank_name: NAME });
  assert.ok(!s.calls[0].init.body.includes('Teapot'));
});

test('wrong or missing Origin is refused', async () => {
  for (const origin of ['https://evil.example', 'null', null, 'http://campsoftlanding.co']) {
    const { res, s } = await run(base, undefined, undefined, { origin });
    assert.equal(res.headers.get('location'), UNAVAILABLE, String(origin));
    assert.equal(s.calls.length, 0);
  }
  // A preview address works against itself, and sends people back to itself.
  const preview = 'https://abc123.softlanding-site.pages.dev';
  const { res, s } = await run(base, undefined, undefined, { origin: preview, url: `${preview}/api/donate` });
  assert.equal(res.headers.get('location'), CHECKOUT_URL);
  assert.equal(s.calls[0].params.get('success_url'), `${preview}/donate/thanks/`);
});

test('wrong content type or an oversized body is refused', async () => {
  const { res } = await run(base, undefined, undefined, { type: 'application/json' });
  assert.equal(res.headers.get('location'), UNAVAILABLE);
  const { res: big, s } = await run({ ...base, junk: 'x'.repeat(5000) });
  assert.equal(big.headers.get('location'), UNAVAILABLE);
  assert.equal(s.calls.length, 0);
});

test('no key, or not a Stripe secret key: donations are not open yet', async () => {
  for (const env of [{}, null, { STRIPE_SECRET_KEY: '' }, { STRIPE_SECRET_KEY: 'pk_test_abc' }]) {
    const { res, s } = await run(base, env);
    assert.equal(res.status, 303);
    assert.equal(res.headers.get('location'), UNAVAILABLE);
    assert.equal(s.calls.length, 0);
  }
  const { res } = await run(base, { STRIPE_SECRET_KEY: 'rk_live_abc' });
  assert.equal(res.headers.get('location'), CHECKOUT_URL, 'restricted keys work');
});

test('Stripe errors, odd replies, timeouts and network failures', async () => {
  const replies = [
    () => ({ status: 400, body: { error: { type: 'invalid_request_error', code: 'parameter_unknown', param: 'payment_method_types', message: `amount 5000 for ${NAME}` } } }),
    () => ({ status: 401, body: { error: { type: 'invalid_request_error', message: `Invalid API Key provided: ${KEY}` } } }),
    () => ({ status: 500, body: {} }),
    () => ({ status: 200, body: { url: 'https://evil.example/pay' } }),
    () => ({ status: 200, body: {} }),
    () => Object.assign(new Error('timed out'), { name: 'TimeoutError' }),
    () => new TypeError('fetch failed')
  ];
  for (const reply of replies) {
    const { res } = await run({ ...base, thank_by_name: 'on', thank_name: NAME }, undefined, stripe(reply));
    assert.equal(res.status, 303);
    assert.equal(res.headers.get('location'), UNAVAILABLE);
  }
});

test('a press still in flight (409) is asked again and gets the same checkout', async () => {
  const s = stripe((n) => (n === 1 ? { status: 409, body: { error: { type: 'idempotency_error' } } } : { status: 200, body: { url: CHECKOUT_URL } }));
  const { res } = await run(base, undefined, s);
  assert.equal(res.headers.get('location'), CHECKOUT_URL);
  assert.equal(s.calls.length, 2);
  assert.equal(s.calls[0].init.headers['Idempotency-Key'], s.calls[1].init.headers['Idempotency-Key']);
});

test('idempotency: a double press shares a key; a new page or a new gift does not', async () => {
  const key = async (fields, now = 1_800_000_000_000) => {
    const s = stripe();
    await handleDonation(request(fields), { STRIPE_SECRET_KEY: KEY }, { donate, legal, site, fetch: s.fetch, log, now });
    return s.calls[0].init.headers['Idempotency-Key'];
  };
  const nonceA = 'a'.repeat(32);
  const nonceB = 'b'.repeat(32);
  assert.equal(await key({ ...base, nonce: nonceA }), await key({ ...base, nonce: nonceA }, 1_900_000_000_000));
  assert.notEqual(await key({ ...base, nonce: nonceA }), await key({ ...base, nonce: nonceB }));
  assert.notEqual(await key({ ...base, nonce: nonceA }), await key({ ...base, nonce: nonceA, amount_once: '100' }));
  // Without JavaScript (no nonce): same within the minute, new after it.
  assert.equal(await key(base), await key(base, 1_800_000_000_000 + 30_000));
  assert.notEqual(await key(base), await key(base, 1_800_000_000_000 + 61_000));
  // A malformed nonce is ignored rather than trusted.
  assert.equal(await key({ ...base, nonce: 'short' }), await key(base));
});

test('the Pages Function wiring: POST works, GET goes to the donate page', async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = stripe().fetch;
  try {
    const res = await onRequestPost({ request: request(base), env: { STRIPE_SECRET_KEY: KEY } });
    assert.equal(res.headers.get('location'), CHECKOUT_URL);
    const none = await onRequestPost({ request: request(base), env: {} });
    assert.equal(none.headers.get('location'), UNAVAILABLE);
  } finally {
    globalThis.fetch = realFetch;
  }
  const get = onRequestGet({ request: new Request(`${ORIGIN}/api/donate`) });
  assert.equal(get.status, 303);
  assert.equal(get.headers.get('location'), `${ORIGIN}/donate/`);
});

test('nothing logged holds the key or a donor detail', () => {
  assert.ok(logged.length > 10, 'the failures above were logged');
  const all = logged.join('\n');
  for (const secret of [KEY, 'sk_test', 'rk_live', NAME, 'Teapot', '102550', '1,025', '203.0.113.7', 'evil.example']) {
    assert.ok(!all.includes(secret), `log contains ${secret}`);
  }
  for (const line of logged) assert.doesNotThrow(() => JSON.parse(line), line);
});

let failed = 0;
for (const [name, fn] of tests) {
  try {
    await fn();
  } catch (err) {
    failed++;
    process.stderr.write(`  FAIL ${name}\n    ${String(err.message).split('\n').join('\n    ')}\n`);
  }
}
if (failed) {
  process.stderr.write(`\n/api/donate: ${failed} of ${tests.length} tests failed.\n`);
  process.exit(1);
}
process.stdout.write(`/api/donate: all ${tests.length} tests pass.\n`);
