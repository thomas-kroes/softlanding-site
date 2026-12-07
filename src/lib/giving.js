// The donation rules, shared by the donate page (at build time) and the
// /api/donate function (on Cloudflare). Pure functions only: no Node and no
// Workers APIs, so both can import this file. The numbers come from
// src/content/donate.json → `limits` and `fee`.

const AMOUNT = /^(\d{1,7})(?:\.(\d{1,2}))?$/;

// "$1,250.5" → 125050 cents; anything that isn't a plain amount → null.
export function parseAmount(text) {
  const clean = String(text ?? '').replace(/[$,\s]/g, '');
  const m = AMOUNT.exec(clean);
  if (!m) return null;
  return Number(m[1]) * 100 + Number((m[2] || '').padEnd(2, '0'));
}

// What to charge so that, after Stripe's fee (basis points plus a fixed amount
// in cents), the camp receives `cents`. Rounded up to the next cent, so the
// camp never ends up a cent short. Integer maths only.
//   total - (total * bp / 10000 + fixed) >= cents
//   total >= (cents + fixed) * 10000 / (10000 - bp)
export function grossUp(cents, fee) {
  const num = (cents + fee.fixedCents) * 10000;
  const den = 10000 - fee.basisPoints;
  return Math.ceil(num / den);
}

// "$51.81", or "$50" for whole dollars.
export function dollars(cents) {
  const whole = Math.floor(cents / 100);
  const rest = cents % 100;
  return `$${whole.toLocaleString('en-US')}${rest ? `.${String(rest).padStart(2, '0')}` : ''}`;
}

const isPlaceholder = (s) => /^\s*\[[^\]]*\]\s*$/.test(String(s ?? ''));

// The pieces of the disclosure every gift needs (Nevada NRS 82A.200 and IRC
// 6113): the legal name, the not-deductible statement, a purpose and a
// contact. They come from legal.json (shared with /legal/) and donate.json.
export function disclosure(legal, donate) {
  const fact = (label) => {
    const row = legal.who.facts.find(([k]) => k === label);
    if (!row) throw new Error(`src/content/legal.json → who.facts has no "${label}" row`);
    return row[1];
  };
  const registered = fact('Registered legal name');
  return {
    name: isPlaceholder(registered) ? fact('Name') : registered,
    kind: fact('Kind of organization'),
    place: fact('Registered in'),
    notice: legal.money.notice,
    purpose: donate.disclosure.purpose
  };
}

// The same disclosure as one Markdown line for Stripe Checkout's custom text
// (which renders **bold** and [links](…)). Copy that is still a [placeholder]
// is left out, so a donor never sees square brackets on Stripe's page.
export function checkoutText(legal, donate, email) {
  const d = disclosure(legal, donate);
  const parts = [d.notice, `${d.name} is a ${d.kind} organization registered in ${d.place}.`];
  if (!isPlaceholder(d.purpose)) parts.push(d.purpose);
  parts.push(`Questions: ${email}`);
  return parts.filter((p) => !/\[[^\]]*\](?!\()/.test(p)).join(' ').slice(0, 1200);
}
