// POST /api/donate: turns the donate form into a Stripe Checkout Session and
// sends the browser there. Runs as a Cloudflare Pages Function
// (functions/api/donate.js) and under `npm run dev` (scripts/serve.js); the
// tests call it with a stubbed fetch (scripts/test-donate.js).
//
// No database: Stripe keeps the donors, receipts and monthly gifts. Every
// answer is a 303 redirect, to Stripe or to one of our own pages, so a donor
// never lands on a blank error. Nothing about the donor or the key is logged.

import { parseAmount, grossUp, checkoutText } from './giving.js';

// The one place the Stripe API version is set. Read the changelog before you
// change it: https://docs.stripe.com/changelog
export const STRIPE_VERSION = '2026-11-18.endive';
export const STRIPE_API = 'https://api.stripe.com/v1/checkout/sessions';
export const CHECKOUT_ORIGIN = 'https://checkout.stripe.com';
const TIMEOUT_MS = 10000;
const MAX_BODY = 4096;
const MAX_NAME = 80;

export const PATHS = { thanks: '/donate/thanks/', unavailable: '/donate/unavailable/', cancel: '/donate/' };

// Problems a donor can cause (they see the "didn't go through" page) versus
// problems on our side; both are logged by kind only.
class Refused extends Error {}

const redirect = (to) => new Response(null, { status: 303, headers: { Location: to, 'Cache-Control': 'no-store' } });

// Read the urlencoded form, refusing anything odd before it gets near Stripe.
async function readForm(request) {
  const type = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (type !== 'application/x-www-form-urlencoded') throw new Refused('content-type');
  const length = Number(request.headers.get('content-length') || 0);
  if (length > MAX_BODY) throw new Refused('too-large');
  const text = await request.text();
  if (text.length > MAX_BODY) throw new Refused('too-large');
  return new URLSearchParams(text);
}

// The form's fields, checked against donate.json. Returns the gift in cents.
export function validate(form, donate) {
  const one = (name) => {
    const all = form.getAll(name);
    if (all.length > 1) throw new Refused(`repeated-${name}`);
    return all.length ? all[0] : null;
  };
  const frequency = one('frequency');
  if (frequency !== 'once' && frequency !== 'monthly') throw new Refused('frequency');

  const typed = (one('other') || '').trim();
  let cents;
  if (typed) {
    cents = parseAmount(typed);
    if (cents === null) throw new Refused('amount');
  } else {
    const picked = one(`amount_${frequency}`);
    if (!picked || !/^\d{1,7}$/.test(picked) || !donate.ladders[frequency].includes(Number(picked))) throw new Refused('amount');
    cents = Number(picked) * 100;
  }
  if (!Number.isInteger(cents) || cents < donate.limits.min * 100 || cents > donate.limits.max * 100) throw new Refused('amount');

  const fundId = one('fund');
  const fund = donate.funds.find(([id]) => id === fundId);
  if (!fund) throw new Refused('fund');

  const flag = (name) => {
    const v = one(name);
    if (v !== null && v !== 'on') throw new Refused(name);
    return v === 'on';
  };
  const coverFee = flag('cover_fees');
  const thankByName = flag('thank_by_name');

  let thankName = (one('thank_name') || '').replace(/\s+/g, ' ').trim();
  if (thankName.length > MAX_NAME || /[\p{Cc}\p{Cf}<>]/u.test(thankName)) throw new Refused('thank_name');
  if (!thankByName) thankName = '';

  const nonce = one('nonce');
  return {
    frequency,
    cents,
    feeCents: coverFee ? grossUp(cents, donate.fee) - cents : 0,
    fund,
    coverFee,
    thankByName,
    thankName,
    nonce: nonce && /^[A-Za-z0-9_-]{16,64}$/.test(nonce) ? nonce : ''
  };
}

// The Checkout Session, as Stripe's form-encoded parameters.
// Parameters checked against https://docs.stripe.com/api/checkout/sessions/create
// for 2026-11-18.endive: payment_method_types no longer exists, so the
// methods are narrowed with allowed_payment_method_types. Card covers Apple
// Pay and Google Pay. Link has to be hidden outright: Stripe shows it on a
// card-only page too, and it brings a bank option, Klarna credit and a ticked
// "save my details" box that wants a phone number before anyone can pay.
export function sessionParams(gift, { origin, donate, legal, email }) {
  const p = new URLSearchParams();
  const monthly = gift.frequency === 'monthly';
  const [fundId, fundText] = gift.fund;
  p.set('mode', monthly ? 'subscription' : 'payment');
  p.set('success_url', origin + PATHS.thanks);
  p.set('cancel_url', origin + PATHS.cancel);
  p.append('allowed_payment_method_types[]', 'card');
  p.set('wallet_options[link][display]', 'never');
  p.set('billing_address_collection', 'auto');
  p.set('locale', 'auto');
  if (!monthly) p.set('submit_type', 'donate');

  const item = (i, name, cents) => {
    p.set(`line_items[${i}][quantity]`, '1');
    p.set(`line_items[${i}][price_data][currency]`, 'usd');
    p.set(`line_items[${i}][price_data][unit_amount]`, String(cents));
    p.set(`line_items[${i}][price_data][product_data][name]`, name);
    if (monthly) p.set(`line_items[${i}][price_data][recurring][interval]`, 'month');
  };
  item(0, `Gift to Camp Soft Landing: ${fundText}`, gift.cents);
  if (gift.feeCents) item(1, 'Card fee, covered by you', gift.feeCents);

  p.set('custom_text[submit][message]', checkoutText(legal, donate, email));

  const meta = {
    fund: fundId,
    gift_cents: String(gift.cents),
    fee_cents: String(gift.feeCents),
    cover_fee: gift.coverFee ? 'yes' : 'no',
    thank_by_name: gift.thankByName ? 'yes' : 'no',
    thank_name: gift.thankName,
    source: 'website'
  };
  // On the session, and on the payment or subscription it creates, so the
  // Dashboard shows them wherever you look.
  const target = monthly ? 'subscription_data' : 'payment_intent_data';
  for (const [k, v] of Object.entries(meta)) {
    if (!v) continue;
    p.set(`metadata[${k}]`, v);
    p.set(`${target}[metadata][${k}]`, v);
  }
  p.set(`${target}[description]`, `Gift to Camp Soft Landing: ${fundText}${monthly ? ', monthly' : ''}`);
  return p;
}

// The same donor pressing Donate twice gets the same Checkout Session; a
// different gift, or the same gift from a fresh page, gets a new one.
// With JavaScript, the form carries a random nonce made when the page loads
// (site.js). Without it, the key falls back to the address, browser and the
// current minute, which covers a double click and little else.
export async function idempotencyKey(gift, params, request, now) {
  const who = gift.nonce || [
    request.headers.get('cf-connecting-ip') || '',
    request.headers.get('user-agent') || '',
    Math.floor(now / 60000)
  ].join('|');
  const bytes = new TextEncoder().encode(`${who}\n${params.toString()}`);
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return `donate-${[...hash].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
}

function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin || origin === 'null') return false;
  return origin === new URL(request.url).origin;
}

// One line per problem, with no donor details, amounts, names or key.
const note = (log, outcome, extra = {}) => log(JSON.stringify({ at: 'api/donate', outcome, ...extra }));

async function callStripe(params, key, idemKey, fetchImpl) {
  const send = () => fetchImpl(STRIPE_API, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Stripe-Version': STRIPE_VERSION,
      'Idempotency-Key': idemKey,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: params.toString(),
    signal: AbortSignal.timeout(TIMEOUT_MS)
  });
  let res = await send();
  // 409: the first press is still being handled under the same key. Give it a
  // moment, then ask again and get its answer.
  if (res.status === 409) {
    await new Promise((r) => setTimeout(r, 400));
    res = await send();
  }
  return res;
}

export async function handleDonation(request, env, { donate, legal, site, fetch: fetchImpl = fetch, log = console.error, now = Date.now() } = {}) {
  const origin = new URL(request.url).origin;
  const fail = (to = PATHS.unavailable) => redirect(origin + to);

  if (!sameOrigin(request)) {
    note(log, 'refused', { why: 'origin' });
    return fail();
  }

  let gift;
  try {
    gift = validate(await readForm(request), donate);
  } catch (err) {
    if (!(err instanceof Refused)) throw err;
    note(log, 'refused', { why: err.message });
    return fail();
  }

  const key = env && env.STRIPE_SECRET_KEY;
  if (!key || !/^(sk|rk)_(test|live)_/.test(key)) {
    note(log, 'not-configured');
    return fail();
  }

  const params = sessionParams(gift, { origin, donate, legal, email: site.email.info });
  try {
    const res = await callStripe(params, key, await idempotencyKey(gift, params, request, now), fetchImpl);
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const e = body.error || {};
      note(log, 'stripe-error', { status: res.status, type: e.type || '', code: e.code || '', param: e.param || '', request: res.headers.get('request-id') || '' });
      return fail();
    }
    if (typeof body.url !== 'string' || !body.url.startsWith(`${CHECKOUT_ORIGIN}/`)) {
      note(log, 'stripe-odd-reply', { status: res.status });
      return fail();
    }
    return redirect(body.url);
  } catch (err) {
    note(log, err && err.name === 'TimeoutError' ? 'stripe-timeout' : 'stripe-unreachable', { error: err && err.name });
    return fail();
  }
}
