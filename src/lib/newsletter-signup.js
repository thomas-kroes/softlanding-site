// POST /api/newsletter: adds an email address to the camp's Mailchimp audience
// as "pending", so Mailchimp emails a confirmation link and nobody is
// subscribed until they click it (double opt-in). Runs as a Cloudflare Pages
// Function (functions/api/newsletter.js) and under `npm run dev`
// (scripts/serve.js); the tests call it with a stubbed fetch
// (scripts/test-newsletter.js).
//
// Like POST /api/donate: every answer is a 303 to one of our own pages, and
// nothing about the person or the key is logged. An address that is already on
// the list gets the same page as a new one, so the form can't be used to find
// out who is subscribed.
//
// https://mailchimp.com/developer/marketing/api/list-members/add-or-update-list-member/

const TIMEOUT_MS = 10000;
const MAX_BODY = 2048;
const MAX_EMAIL = 254;
// A field people never see. Only a script filling in every box would use it.
export const HONEYPOT = 'leave_empty';

export const PATHS = {
  check: '/newsletter/check-your-email/',
  invalid: '/newsletter/check-address/',
  unavailable: '/newsletter/unavailable/'
};

class Refused extends Error {}

const redirect = (to) => new Response(null, { status: 303, headers: { Location: to, 'Cache-Control': 'no-store' } });

const note = (log, outcome, extra = {}) => log(JSON.stringify({ at: 'api/newsletter', outcome, ...extra }));

function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin || origin === 'null') return false;
  return origin === new URL(request.url).origin;
}

async function readForm(request) {
  const type = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (type !== 'application/x-www-form-urlencoded') throw new Refused('content-type');
  const length = Number(request.headers.get('content-length') || 0);
  if (length > MAX_BODY) throw new Refused('too-large');
  const text = await request.text();
  if (text.length > MAX_BODY) throw new Refused('too-large');
  return new URLSearchParams(text);
}

// Deliberately loose: Mailchimp has the last word, and the confirmation email
// proves the address works.
export function validEmail(value) {
  return value.length <= MAX_EMAIL && /^[^\s@<>(),;:"\\[\]\p{Cc}\p{Cf}]{1,64}@[^\s@<>(),;:"\\[\]\p{Cc}\p{Cf}/?#]+\.[^\s@.<>()/?#]{2,}$/u.test(value);
}

// Mailchimp names a member by the MD5 of the lowercased address. Workers
// offer MD5 through Web Crypto (a Cloudflare addition); Node doesn't, so the
// dev server and the tests use node:crypto. The module name is put together at
// run time so the Pages bundler doesn't try to include it.
export async function subscriberHash(email) {
  const bytes = new TextEncoder().encode(email.toLowerCase());
  try {
    const hash = new Uint8Array(await crypto.subtle.digest('MD5', bytes));
    return [...hash].map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    const { createHash } = await import(['node', 'crypto'].join(':'));
    return createHash('md5').update(bytes).digest('hex');
  }
}

// The key ends with its data centre ("…-us21"), which is the API's host name.
function config(env) {
  const key = (env && env.MAILCHIMP_API_KEY) || '';
  const list = (env && env.MAILCHIMP_LIST_ID) || '';
  const dc = /^[A-Za-z0-9]+-([a-z]{2,4}\d{1,3})$/.exec(key)?.[1];
  return dc && /^[A-Za-z0-9]{4,32}$/.test(list) ? { key, list, dc } : null;
}

export async function handleNewsletter(request, env, { fetch: fetchImpl = fetch, log = console.error } = {}) {
  const origin = new URL(request.url).origin;
  const go = (path) => redirect(origin + path);

  if (!sameOrigin(request)) {
    note(log, 'refused', { why: 'origin' });
    return go(PATHS.unavailable);
  }

  let form;
  try {
    form = await readForm(request);
  } catch (err) {
    if (!(err instanceof Refused)) throw err;
    note(log, 'refused', { why: err.message });
    return go(PATHS.unavailable);
  }

  // Say nothing different to a script; just don't send it on.
  if (form.get(HONEYPOT)) {
    note(log, 'refused', { why: 'honeypot' });
    return go(PATHS.check);
  }

  // The address is the only thing read from the form.
  const all = form.getAll('email');
  const email = all.length === 1 ? all[0].trim() : '';
  if (!validEmail(email)) {
    note(log, 'refused', { why: 'email' });
    return go(PATHS.invalid);
  }

  const mc = config(env);
  if (!mc) {
    note(log, 'not-configured');
    return go(PATHS.unavailable);
  }

  try {
    // status_if_new only: someone already on the list keeps the status they
    // have. skip_merge_validation: we ask for no name, even if the audience does.
    const url = `https://${mc.dc}.api.mailchimp.com/3.0/lists/${mc.list}/members/${await subscriberHash(email)}?skip_merge_validation=true`;
    const res = await fetchImpl(url, {
      method: 'PUT',
      headers: {
        Authorization: `Basic ${btoa(`softlanding:${mc.key}`)}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email_address: email, status_if_new: 'pending' }),
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
    if (res.ok) return go(PATHS.check);

    // Mailchimp's error text can repeat the address, so only the status and
    // the short title are logged.
    const body = await res.json().catch(() => ({}));
    const title = String(body.title || '').slice(0, 60);
    note(log, 'mailchimp-error', { status: res.status, title: title.includes('@') ? '' : title });
    if (res.status === 400) {
      // Refusals that would give away that the address is already known.
      if (/^(Member Exists|Member In Compliance State|Forgotten Email Not Subscribed)$/i.test(title)) return go(PATHS.check);
      if (/fake or invalid|valid email/i.test(String(body.detail || ''))) return go(PATHS.invalid);
    }
    return go(PATHS.unavailable);
  } catch (err) {
    note(log, err && err.name === 'TimeoutError' ? 'mailchimp-timeout' : 'mailchimp-unreachable', { error: err && err.name });
    return go(PATHS.unavailable);
  }
}
