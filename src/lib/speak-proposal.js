// POST /api/speak: takes a proposal for Palenque Norte from the form at
// /palenque-norte/speak/ and hands it to the member portal, which keeps it
// for the program crew. Runs as a Cloudflare Pages Function
// (functions/api/speak.js) and under `npm run dev`; the tests call it with a
// stubbed fetch (scripts/test-speak.js).
//
// This site keeps nothing: no database, no copy, and nothing about the
// person in the logs. The portal's address is site.json → membersUrl, and the
// two share one secret, PROGRAM_INTAKE_KEY (GO-LIVE.md, "Speaker proposals").
//
// Like the other forms: every answer is a 303 to one of our own pages. The
// portal checks everything again; what is checked here is only what lets us
// send somebody back to the form before bothering it.

import { validEmail, HONEYPOT } from './newsletter-signup.js';

export { HONEYPOT };
export const KEY_HEADER = 'x-csl-program-key';
export const KINDS = ['talk', 'workshop', 'practice', 'music', 'show'];
export const NEEDS = ['mic', 'screen', 'sound', 'table'];
export const CAMPING = ['yes', 'no', 'unsure'];
// The form and one photo. A phone's photo is made smaller by site.js before
// it is sent; without JavaScript a large one is left out, and we say so.
export const MAX_BODY = 8 * 1024 * 1024;
export const MAX_PHOTO = 1400 * 1024;
// What goes on the program is short. The form counts down, and the portal checks again.
export const MAX_ABOUT = 1000;
export const MAX_BIO = 1500;
const PHOTO_TYPES = ['image/jpeg', 'image/png'];
const TIMEOUT_MS = 15000;

export const PATHS = {
  sent: '/palenque-norte/speak/sent/',
  sentNoPhoto: '/palenque-norte/speak/sent-without-picture/',
  check: '/palenque-norte/speak/check/',
  closed: '/palenque-norte/speak/closed/',
  unavailable: '/palenque-norte/speak/unavailable/'
};

const redirect = (to) => new Response(null, { status: 303, headers: { Location: to, 'Cache-Control': 'no-store' } });
const note = (log, outcome, extra = {}) => log(JSON.stringify({ at: 'api/speak', outcome, ...extra }));

function sameOrigin(request) {
  const origin = request.headers.get('origin');
  return Boolean(origin) && origin !== 'null' && origin === new URL(request.url).origin;
}

const one = (form, name, max) => {
  const all = form.getAll(name).filter((v) => typeof v === 'string');
  // A browser sends a line break as two characters and counts it as one.
  const value = all.length === 1 ? all[0].replace(/\r\n?/g, '\n').trim() : '';
  return value.length <= max ? value : null;
};
const many = (form, name, allowed) => {
  const all = [...new Set(form.getAll(name).filter((v) => typeof v === 'string'))];
  return all.every((v) => (allowed ? allowed.includes(v) : v.length <= 20)) && all.length <= 7 ? all : null;
};

// What the form says, or the name of the first thing that is missing.
export function readProposal(form, call) {
  const p = {
    first_name: one(form, 'first_name', 60), last_name: one(form, 'last_name', 60), playa_name: one(form, 'playa_name', 60),
    email: one(form, 'email', 254), phone: one(form, 'phone', 40),
    camping: one(form, 'camping', 10), kind: one(form, 'kind', 20), title: one(form, 'title', 120),
    about: one(form, 'about', MAX_ABOUT), minutes: Number(one(form, 'minutes', 4)), days: many(form, 'days', call.days),
    times_note: one(form, 'times', 200), speaker: one(form, 'speaker', 120), bio: one(form, 'bio', MAX_BIO),
    needs: many(form, 'needs', NEEDS), needs_note: one(form, 'needs_note', 600), recording: one(form, 'recording', 3)
  };
  const need = ['first_name', 'last_name', 'email', 'phone', 'title', 'about', 'speaker', 'bio'].find((k) => !p[k]);
  if (need) return { missing: need };
  if (!validEmail(p.email)) return { missing: 'email' };
  if (!/\d.*\d.*\d.*\d.*\d.*\d/.test(p.phone)) return { missing: 'phone' };
  if (!CAMPING.includes(p.camping)) return { missing: 'camping' };
  if (!KINDS.includes(p.kind)) return { missing: 'kind' };
  if (!call.lengths.includes(p.minutes)) return { missing: 'minutes' };
  if (!p.days || !p.needs || p.times_note === null || p.needs_note === null || p.playa_name === null) return { missing: 'choices' };
  if (!['yes', 'no'].includes(p.recording)) return { missing: 'recording' };
  return { proposal: { ...p, recording: p.recording === 'yes' } };
}

function base64(bytes) {
  let text = '';
  for (let i = 0; i < bytes.length; i += 0x8000) text += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(text);
}

// The photo, if there is one we can pass on. `left` says one was left out.
async function readPhoto(form) {
  const file = form.get('photo');
  if (!file || typeof file === 'string' || !file.size) return { photo: null, left: false };
  if (!PHOTO_TYPES.includes(file.type) || file.size > MAX_PHOTO) return { photo: null, left: true };
  return { photo: { mime: file.type, data: base64(new Uint8Array(await file.arrayBuffer())) }, left: false };
}

export async function handleProposal(request, env, { site, fetch: fetchImpl = fetch, log = console.error } = {}) {
  const origin = new URL(request.url).origin;
  const go = (path) => redirect(origin + path);

  if (!sameOrigin(request)) { note(log, 'refused', { why: 'origin' }); return go(PATHS.unavailable); }
  const type = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (type !== 'multipart/form-data' && type !== 'application/x-www-form-urlencoded') { note(log, 'refused', { why: 'content-type' }); return go(PATHS.unavailable); }
  if (Number(request.headers.get('content-length') || 0) > MAX_BODY) { note(log, 'refused', { why: 'too-large' }); return go(PATHS.check); }

  let form;
  try { form = await request.formData(); } catch { note(log, 'refused', { why: 'unreadable' }); return go(PATHS.unavailable); }

  // Say nothing different to a script; just don't send it on.
  if (form.get(HONEYPOT)) { note(log, 'refused', { why: 'honeypot' }); return go(PATHS.sent); }

  const { proposal, missing } = readProposal(form, site.speakerCall);
  if (!proposal) { note(log, 'refused', { why: 'missing', field: missing }); return go(PATHS.check); }

  const key = (env && env.PROGRAM_INTAKE_KEY) || '';
  if (key.length < 24) { note(log, 'not-configured'); return go(PATHS.unavailable); }

  const { photo, left } = await readPhoto(form);
  try {
    const res = await fetchImpl(new URL('/api/program/proposal', site.membersUrl).href, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [KEY_HEADER]: key },
      body: JSON.stringify({ year: site.campYear, ...proposal, photo }),
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
    if (res.ok) {
      const body = await res.json().catch(() => ({}));
      return go(left || (photo && body.photo !== 'kept') ? PATHS.sentNoPhoto : PATHS.sent);
    }
    // The portal's words can repeat what the person wrote: only the status is logged.
    note(log, 'portal-error', { status: res.status });
    if (res.status === 400) return go(PATHS.check);
    if (res.status === 409) return go(PATHS.closed);
    return go(PATHS.unavailable);
  } catch (err) {
    note(log, 'portal-unreachable', { name: err && err.name });
    return go(PATHS.unavailable);
  }
}
