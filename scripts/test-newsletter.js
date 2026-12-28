// Tests for POST /api/newsletter (functions/api/newsletter.js →
// src/lib/newsletter-signup.js), run by `npm run check`. No network: Mailchimp
// is a stubbed fetch. Node built-ins only.

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { onRequestPost, onRequestGet } from '../functions/api/newsletter.js';
import { handleNewsletter, subscriberHash, HONEYPOT } from '../src/lib/newsletter-signup.js';
import site from '../src/content/site.json' with { type: 'json' };

const ORIGIN = 'https://campsoftlanding.co';
// Not a real key. Assembled here so secret scanners do not mistake it for one.
const KEY = `${'test'.repeat(8)}-us21`;
const LIST = 'a1b2c3d4e5';
const ENV = { MAILCHIMP_API_KEY: KEY, MAILCHIMP_LIST_ID: LIST };
const EMAIL = 'Dusty.Teapot@Example.org';
const CHECK = `${ORIGIN}/newsletter/check-your-email/`;
const INVALID = `${ORIGIN}/newsletter/check-address/`;
const UNAVAILABLE = `${ORIGIN}/newsletter/unavailable/`;

// Everything any code path logs or answers, to prove no secret is in it.
const logged = [];
const answers = [];
const log = (line) => logged.push(String(line));
for (const k of ['log', 'info', 'warn', 'error', 'debug']) console[k] = (...a) => logged.push(a.join(' '));

function request(fields, { origin = ORIGIN, type = 'application/x-www-form-urlencoded' } = {}) {
  const h = { 'content-type': type };
  if (origin !== null) h.origin = origin;
  return new Request(`${ORIGIN}/api/newsletter`, { method: 'POST', headers: h, body: new URLSearchParams(fields).toString() });
}

// A fake Mailchimp. `reply` decides each answer; every call is recorded.
function mailchimp(reply = () => ({ status: 200, body: { status: 'pending' } })) {
  const calls = [];
  const fetch = async (url, init) => {
    calls.push({ url, init });
    const r = reply();
    if (r instanceof Error) throw r;
    return new Response(typeof r.body === 'string' ? r.body : JSON.stringify(r.body), { status: r.status });
  };
  return { fetch, calls };
}

const keep = async (res) => {
  answers.push(JSON.stringify([...res.headers]) + (await res.clone().text()));
  return res;
};

async function run(fields = { email: EMAIL }, env = ENV, mc = mailchimp(), opts = {}) {
  const res = await keep(await handleNewsletter(request(fields, opts), env, { fetch: mc.fetch, log }));
  assert.equal(res.status, 303);
  return { to: res.headers.get('location'), calls: mc.calls };
}

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('the form is pointed at this function', () => {
  assert.equal(site.forms.newsletter, '/api/newsletter');
});

test('a new address is added as pending', async () => {
  const { to, calls } = await run({ email: ` ${EMAIL} `, FNAME: 'Someone' });
  assert.equal(to, CHECK);
  assert.equal(calls.length, 1);
  const { url, init } = calls[0];
  const hash = createHash('md5').update(EMAIL.toLowerCase()).digest('hex');
  assert.equal(url, `https://us21.api.mailchimp.com/3.0/lists/${LIST}/members/${hash}?skip_merge_validation=true`);
  assert.equal(init.method, 'PUT');
  assert.equal(init.headers.Authorization, `Basic ${Buffer.from(`softlanding:${KEY}`).toString('base64')}`);
  assert.deepEqual(JSON.parse(init.body), { email_address: EMAIL, status_if_new: 'pending' }, 'the address and nothing else');
  assert.ok(init.signal, 'has a timeout signal');
});

test('MD5 of the lowercased address', async () => {
  assert.equal(await subscriberHash('Test@Example.com'), '55502f40dc8b7c769880b10874abc9d0');
});

test('already on the list looks the same as new', async () => {
  for (const status of ['subscribed', 'unsubscribed', 'pending', 'cleaned']) {
    assert.equal((await run(undefined, undefined, mailchimp(() => ({ status: 200, body: { status } })))).to, CHECK, status);
  }
  for (const title of ['Member Exists', 'Member In Compliance State', 'Forgotten Email Not Subscribed']) {
    const mc = mailchimp(() => ({ status: 400, body: { title, detail: `${EMAIL} is already known` } }));
    assert.equal((await run(undefined, undefined, mc)).to, CHECK, title);
  }
});

test('a bad address never reaches Mailchimp', async () => {
  for (const email of ['', 'nope', 'a@b', 'a b@example.org', 'a@example.org, b@example.org', '<a@example.org>', `${'x'.repeat(65)}@example.org`, `a@${'x'.repeat(250)}.org`]) {
    const { to, calls } = await run({ email });
    assert.equal(to, INVALID, email);
    assert.equal(calls.length, 0, email);
  }
  assert.equal((await run({})).to, INVALID, 'missing');
  assert.equal((await run([['email', 'a@example.org'], ['email', 'b@example.org']])).to, INVALID, 'twice');
});

test('Mailchimp calling an address fake sends them back to the form', async () => {
  const mc = mailchimp(() => ({ status: 400, body: { title: 'Invalid Resource', detail: `${EMAIL} looks fake or invalid, please enter a real email address.` } }));
  assert.equal((await run(undefined, undefined, mc)).to, INVALID);
});

test('a filled honeypot is dropped quietly', async () => {
  const { to, calls } = await run({ email: EMAIL, [HONEYPOT]: 'http://spam.example' });
  assert.equal(to, CHECK);
  assert.equal(calls.length, 0);
});

test('a cross-origin or originless post is refused', async () => {
  for (const origin of ['https://evil.example', 'null', null, 'http://campsoftlanding.co']) {
    const { to, calls } = await run(undefined, undefined, undefined, { origin });
    assert.equal(to, UNAVAILABLE, String(origin));
    assert.equal(calls.length, 0);
  }
});

test('an oversize body or the wrong content type is refused', async () => {
  for (const [fields, opts] of [[{ email: EMAIL, junk: 'x'.repeat(3000) }, {}], [{ email: EMAIL }, { type: 'application/json' }]]) {
    const { to, calls } = await run(fields, undefined, undefined, opts);
    assert.equal(to, UNAVAILABLE);
    assert.equal(calls.length, 0);
  }
});

test('missing or malformed credentials: not switched on yet', async () => {
  for (const env of [null, {}, { MAILCHIMP_API_KEY: KEY }, { MAILCHIMP_LIST_ID: LIST }, { ...ENV, MAILCHIMP_API_KEY: 'no-data-centre-here.example' }, { ...ENV, MAILCHIMP_LIST_ID: '../x' }]) {
    const { to, calls } = await run(undefined, env);
    assert.equal(to, UNAVAILABLE, JSON.stringify(env));
    assert.equal(calls.length, 0);
  }
});

test('Mailchimp errors, timeouts and network failures', async () => {
  const replies = [
    () => ({ status: 500, body: {} }),
    () => ({ status: 502, body: '<html>bad gateway</html>' }),
    () => ({ status: 401, body: { title: 'API Key Invalid', detail: `key ${KEY}` } }),
    () => ({ status: 404, body: { title: 'Resource Not Found' } }),
    () => ({ status: 400, body: { title: 'Invalid Resource', detail: 'Your merge fields were invalid.' } }),
    () => Object.assign(new Error('timed out'), { name: 'TimeoutError' }),
    () => new TypeError(`fetch failed for ${KEY}`)
  ];
  for (const reply of replies) assert.equal((await run(undefined, undefined, mailchimp(reply))).to, UNAVAILABLE);
});

test('the Pages Function wiring: POST works, GET goes to the form', async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = mailchimp().fetch;
  try {
    assert.equal((await keep(await onRequestPost({ request: request({ email: EMAIL }), env: ENV }))).headers.get('location'), CHECK);
    assert.equal((await keep(await onRequestPost({ request: request({ email: EMAIL }), env: {} }))).headers.get('location'), UNAVAILABLE);
  } finally {
    globalThis.fetch = realFetch;
  }
  const get = onRequestGet({ request: new Request(`${ORIGIN}/api/newsletter`) });
  assert.equal(get.status, 303);
  assert.equal(get.headers.get('location'), `${ORIGIN}/newsletter/`);
});

test('the key is in no answer, and no key or address is in the log', () => {
  assert.ok(logged.length > 10, 'the failures above were logged');
  const out = answers.join('\n');
  const all = logged.join('\n').toLowerCase();
  for (const secret of [KEY, KEY.split('-')[0], Buffer.from(`softlanding:${KEY}`).toString('base64'), LIST]) {
    assert.ok(!out.includes(secret), 'an answer holds a secret');
    assert.ok(!all.includes(secret.toLowerCase()), 'the log holds a secret');
  }
  assert.ok(!/dusty|teapot|example\.org/.test(all), 'the log holds an address');
  assert.ok(!/dusty|teapot/i.test(out), 'an answer holds an address');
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
  process.stderr.write(`\n/api/newsletter: ${failed} of ${tests.length} tests failed.\n`);
  process.exit(1);
}
process.stdout.write(`/api/newsletter: all ${tests.length} tests pass.\n`);
