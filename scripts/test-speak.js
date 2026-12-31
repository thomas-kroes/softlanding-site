// Tests for POST /api/speak (functions/api/speak.js → src/lib/speak-proposal.js),
// run by `npm run check`. No network: the member portal is a stubbed fetch.
// Node built-ins only.

import assert from 'node:assert/strict';
import { onRequestGet } from '../functions/api/speak.js';
import { handleProposal, readProposal, HONEYPOT, KEY_HEADER, PATHS, MAX_PHOTO, KINDS, NEEDS, MAX_ABOUT, MAX_BIO } from '../src/lib/speak-proposal.js';
import site from '../src/content/site.json' with { type: 'json' };

const ORIGIN = 'https://campsoftlanding.co';
// Not a real key. Assembled here so secret scanners do not mistake it for one.
const KEY = 'intake-'.repeat(5);
const ENV = { PROGRAM_INTAKE_KEY: KEY };
const at = (path) => ORIGIN + path;

const logged = [];
const log = (line) => logged.push(String(line));
for (const k of ['log', 'info', 'warn', 'error', 'debug']) console[k] = (...a) => logged.push(a.join(' '));

const GOOD = {
  first_name: 'Maya', last_name: 'Okafor', playa_name: 'Dustdevil', email: 'maya@example.org', phone: '+1 415 555 0100', camping: 'no', kind: 'talk',
  title: 'What the desert teaches about rest', about: 'Why rest is a skill, and how to practise it out here.',
  minutes: '45', days: ['Tuesday', 'Thursday'], times: 'Not before noon', speaker: 'Maya O.', bio: 'Sleep researcher.',
  needs: ['mic', 'screen'], needs_note: 'A stool, if there is one.', recording: 'yes'
};

function form(fields, photo) {
  const data = new FormData();
  for (const [k, v] of Object.entries(fields)) for (const one of [].concat(v)) data.append(k, one);
  if (photo) data.append('photo', photo, 'me.jpg');
  return data;
}
const request = (fields, { origin = ORIGIN, photo } = {}) => new Request(`${ORIGIN}/api/speak`, {
  method: 'POST', headers: origin === null ? {} : { origin }, body: form(fields, photo)
});

// A fake portal. `reply` decides each answer; every call is recorded.
function portal(reply = () => ({ status: 200, body: { ok: true, id: 'x', photo: 'kept' } })) {
  const calls = [];
  const fetch = async (url, init) => {
    calls.push({ url, init, body: JSON.parse(init.body) });
    const r = reply();
    if (r instanceof Error) throw r;
    return new Response(JSON.stringify(r.body), { status: r.status });
  };
  return { calls, fetch };
}
const send = async (fields, { env = ENV, stub = portal(), ...rest } = {}) => {
  const res = await handleProposal(request(fields, rest), env, { site, fetch: stub.fetch, log });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  return { to: res.headers.get('location'), calls: stub.calls };
};

let checks = 0;
const eq = (label, actual, expected) => { assert.deepEqual(actual, expected, label); checks++; };

// -- a good proposal reaches the portal, whole
{
  const { to, calls } = await send(GOOD);
  eq('a good proposal lands on the thank-you page', to, at(PATHS.sent));
  eq('the portal is asked once', calls.length, 1);
  eq('at its own address', calls[0].url, new URL('/api/program/proposal', site.membersUrl).href);
  eq('with the shared key', calls[0].init.headers[KEY_HEADER], KEY);
  eq('and everything the person wrote', calls[0].body, {
    year: site.campYear, first_name: 'Maya', last_name: 'Okafor', playa_name: 'Dustdevil', email: GOOD.email, phone: GOOD.phone, camping: 'no', kind: 'talk', title: GOOD.title, about: GOOD.about,
    minutes: 45, days: GOOD.days, times_note: GOOD.times, speaker: GOOD.speaker, bio: GOOD.bio, needs: GOOD.needs, needs_note: GOOD.needs_note,
    recording: true, photo: null
  });
}

// -- the picture
{
  const small = new Blob([new Uint8Array([255, 216, 255, 1, 2, 3])], { type: 'image/jpeg' });
  let got = await send(GOOD, { photo: small });
  eq('a picture travels as base64', got.calls[0].body.photo, { mime: 'image/jpeg', data: Buffer.from([255, 216, 255, 1, 2, 3]).toString('base64') });
  eq('and lands on the thank-you page', got.to, at(PATHS.sent));
  got = await send(GOOD, { photo: small, stub: portal(() => ({ status: 200, body: { ok: true, photo: 'refused' } })) });
  eq('a picture the portal refuses is said so', got.to, at(PATHS.sentNoPhoto));
  got = await send(GOOD, { photo: new Blob([new Uint8Array(MAX_PHOTO + 1)], { type: 'image/jpeg' }) });
  eq('a picture that is too large is left out, and the rest still goes', [got.to, got.calls[0].body.photo], [at(PATHS.sentNoPhoto), null]);
  got = await send(GOOD, { photo: new Blob(['GIF89a'], { type: 'image/gif' }) });
  eq('so is one that is not a JPEG or PNG', [got.to, got.calls[0].body.photo], [at(PATHS.sentNoPhoto), null]);
}

// -- what is missing sends them back, and the portal never hears of it
for (const [label, change] of [
  ['no first name', { first_name: '' }], ['no last name', { last_name: '' }], ['a description over the limit', { about: 'x'.repeat(MAX_ABOUT + 1) }], ['a bio over the limit', { bio: 'x'.repeat(MAX_BIO + 1) }], ['no email', { email: '' }], ['a bad email', { email: 'maya at example' }],
  ['no phone', { phone: '' }], ['a phone with no number in it', { phone: 'call me' }], ['no camping answer', { camping: '' }],
  ['an unknown kind', { kind: 'party' }], ['no title', { title: '' }], ['no description', { about: '' }],
  ['a length we do not offer', { minutes: '240' }], ['a day we do not offer', { days: ['Sunday'] }], ['no name for the program', { speaker: '' }],
  ['no bio', { bio: '' }], ['an unknown need', { needs: ['chairs'] }], ['no recording answer', { recording: '' }],
  ['a title that is too long', { title: 'x'.repeat(121) }]
]) {
  const { to, calls } = await send({ ...GOOD, ...change });
  eq(`${label}: back to the form`, [to, calls.length], [at(PATHS.check), 0]);
}
eq('a playa name is optional', (await send({ ...GOOD, playa_name: '' })).calls[0].body.playa_name, '');
eq('a description at the limit is fine, line breaks counted once', (await send({ ...GOOD, about: ('x'.repeat(99) + '\r\n').repeat(MAX_ABOUT / 100).slice(0, -2) })).to, at(PATHS.sent));
eq('no days at all is fine: the crew will ask', (await send({ ...GOOD, days: [] })).to, at(PATHS.sent));
eq('chairs are not something to ask for', NEEDS.includes('floor') || NEEDS.includes('chairs'), false);
eq('a party is not something to propose', KINDS.includes('party'), false);
eq('reading a proposal names what is missing', readProposal(form({ ...GOOD, phone: '' }), site.speakerCall), { missing: 'phone' });

// -- who may ask
{
  let got = await send(GOOD, { origin: 'https://elsewhere.example' });
  eq('another site cannot post the form', [got.to, got.calls.length], [at(PATHS.unavailable), 0]);
  got = await send(GOOD, { origin: null });
  eq('nor a request without an origin', [got.to, got.calls.length], [at(PATHS.unavailable), 0]);
  got = await send({ ...GOOD, [HONEYPOT]: 'x' });
  eq('a robot is thanked and not passed on', [got.to, got.calls.length], [at(PATHS.sent), 0]);
  got = await send(GOOD, { env: {} });
  eq('without the key nothing is sent', [got.to, got.calls.length], [at(PATHS.unavailable), 0]);
  got = await send(GOOD, { env: { PROGRAM_INTAKE_KEY: 'short' } });
  eq('a key too short to be one counts as none', [got.to, got.calls.length], [at(PATHS.unavailable), 0]);
}

// -- what the portal answers
for (const [status, path] of [[400, PATHS.check], [409, PATHS.closed], [403, PATHS.unavailable], [429, PATHS.unavailable], [500, PATHS.unavailable]]) {
  eq(`the portal's ${status}`, (await send(GOOD, { stub: portal(() => ({ status, body: { error: `About ${GOOD.email}` } })) })).to, at(path));
}
eq('a portal that cannot be reached', (await send(GOOD, { stub: portal(() => new Error('down')) })).to, at(PATHS.unavailable));

// -- opening the address directly
{
  const res = onRequestGet({ request: new Request(`${ORIGIN}/api/speak`) });
  eq('GET goes to the form', [res.status, res.headers.get('location')], [303, at('/palenque-norte/speak/')]);
}

// -- nothing about the person, and no key, in any log line
const all = logged.join('\n');
for (const secret of [KEY, GOOD.email, GOOD.last_name, GOOD.playa_name, GOOD.phone, GOOD.title, 'Sleep researcher']) eq('the logs hold nothing of theirs', all.includes(secret), false);
eq('but they do say what happened', /"outcome":"portal-error","status":500/.test(all), true);

process.stdout.write(`${checks} speak checks passed\n`);
