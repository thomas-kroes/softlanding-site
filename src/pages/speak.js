import { html, raw } from '../lib/html.js';
import { page } from '../layout.js';
import { site, mail } from '../content.js';
import { GLYPH } from '../pn.js';
import { unfilled } from '../lib/tbd.js';
import { HONEYPOT, KINDS as KIND_KEYS, NEEDS as NEED_KEYS, MAX_ABOUT, MAX_BIO } from '../lib/speak-proposal.js';

// Propose a session for Palenque Norte. Anybody can: campers, other camps,
// people who have never been. No account. The form posts to site.json →
// forms.speak, which hands the proposal to the member portal, where the
// program crew reads it. Until that is set, the page says so and gives the
// email address instead. It works without JavaScript.

const HERE = '/palenque-norte/speak/index.html';
const KINDS = [
  ['talk', 'talk', 'Talk', 'You speak, then take questions'],
  ['workshop', 'hands', 'Workshop', 'People do something with you'],
  ['practice', 'practice', 'Practice', 'Yoga, breath, ceremony, sound'],
  ['music', 'music', 'Music', 'A set, live or DJ'],
  ['show', 'show', 'Show', 'Comedy, theatre, anything staged']
];
const NEEDS = [['mic', 'A microphone'], ['screen', 'A screen for slides'], ['sound', 'Sound from my laptop or phone'], ['table', 'A table']];

// The page and the function must offer the same choices.
if (KINDS.map(([k]) => k).join() !== KIND_KEYS.join() || NEEDS.map(([k]) => k).join() !== NEED_KEYS.join()) throw new Error('speak.js and speak-proposal.js disagree on the choices');

const ic = (paths, size = 22) => raw(`<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`);
const MARK = {
  hands: ic('<path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11M10 11V4.5a1.5 1.5 0 0 1 3 0V11M13 11V6a1.5 1.5 0 0 1 3 0v7M16 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-5-2.7L4 14.5a1.5 1.5 0 0 1 2.5-1.6L7 13.5"/>'),
  send: ic('<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>', 26),
  read: ic('<path d="M3 5.5c3-1.5 6-1.5 9 0v14c-3-1.5-6-1.5-9 0zM21 5.5c-3-1.5-6-1.5-9 0v14c3-1.5 6-1.5 9 0z"/>', 26),
  tent: ic('<path d="M2.5 20 12 4l9.500 16zM12 4v16M9 20l3-6 3 6"/>', 26),
  lock: ic('<rect x="5" y="10.5" width="14" height="9.500" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.500"/>', 20),
  camera: ic('<path d="M4 8h3l1.500-2.500h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>', 26)
};
const mark = (name) => MARK[name] || GLYPH(name, 22);

const text = (id, label, { hint = '', type = 'text', max = 120, auto = 'off', required = true, placeholder = '' } = {}) => html`<div class="sp-field">
<label for="sp-${id}">${label}${!required && html` <span class="sp-opt">optional</span>`}</label>
${hint && html`<p class="sp-hint" id="sp-${id}-hint">${hint}</p>`}
<input id="sp-${id}" name="${id}" type="${type}" maxlength="${max}" autocomplete="${auto}"${placeholder ? html` placeholder="${placeholder}"` : ''}${hint ? html` aria-describedby="sp-${id}-hint"` : ''}${required ? raw(' required') : ''}>
</div>`;
// The limit is in the hint, so it is there without JavaScript; site.js counts down.
const area = (id, label, hint, max, rows) => html`<div class="sp-field">
<label for="sp-${id}">${label}</label>
<p class="sp-hint" id="sp-${id}-hint">${hint} Up to ${max.toLocaleString("en-US")} characters.</p>
<textarea id="sp-${id}" name="${id}" rows="${rows}" maxlength="${max}" aria-describedby="sp-${id}-hint" data-speak-count="sp-${id}-count" required></textarea>
<p class="sp-count" id="sp-${id}-count" hidden></p>
</div>`;
const step = (n, title, sub, body) => html`<section class="sp-step" aria-labelledby="sp-h${n}">
<div class="sp-step-head">
<h2 class="sp-step-h" id="sp-h${n}"><span class="sp-num" aria-hidden="true">${n}</span>${title}</h2>
${sub}
</div>
<div class="sp-step-body">${body}</div>
</section>`;
const sub = (words) => html`<p class="sp-step-sub">${words}</p>`;

function form() {
  const call = site.speakerCall;
  const action = site.forms.speak;
  const target = action ? html` action="${action}" method="post" enctype="multipart/form-data"` : raw(' data-not-connected');
  return html`<form class="sp-form"${target} aria-label="Propose a session">
${step(1, 'You', html`<p class="sp-private">${MARK.lock}<span>Only the program crew sees how to reach you. It never goes on the website. <a href="/privacy/">Privacy</a></span></p>`, html`
<div class="sp-two">
${text('first_name', 'First name', { auto: 'given-name', max: 60 })}
${text('last_name', 'Last name', { auto: 'family-name', max: 60 })}
</div>
${text('playa_name', 'Playa name', { required: false, max: 60 })}
<div class="sp-two">
${text('email', 'Email', { type: 'email', auto: 'email', max: 200 })}
${text('phone', 'Phone number', { type: 'tel', auto: 'tel', max: 40, placeholder: '+1 415 555 0100' })}
</div>
<fieldset class="sp-set">
<legend>Are you camping with Soft Landing this year?</legend>
<div class="pills sp-pills">${[['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure yet']].map(([v, l]) => html`<label><input type="radio" name="camping" value="${v}" required><span>${l}</span></label>`)}</div>
</fieldset>`)}
${step(2, 'Your session', sub('What you’d like to do, and when you can.'), html`
<fieldset class="sp-set">
<legend>What is it?</legend>
<div class="pills sp-kinds">${KINDS.map(([v, icon, l, sub]) => html`<label><input type="radio" name="kind" value="${v}" required><span>${mark(icon)}<b>${l}</b><small>${sub}</small></span></label>`)}</div>
</fieldset>
${text('title', 'Title of the session', { hint: 'A working title is fine.' })}
${area('about', 'What’s it about?', 'Two or three sentences: the question, and why it matters out here.', MAX_ABOUT, 5)}
<fieldset class="sp-set">
<legend>How long?</legend>
<div class="pills sp-pills">${call.lengths.map((m) => html`<label><input type="radio" name="minutes" value="${m}" required><span>${m} min</span></label>`)}</div>
</fieldset>
<fieldset class="sp-set">
<legend>Which days work for you?</legend>
<p class="sp-hint">Tick every day you can do.</p>
<div class="checks sp-days">${call.days.map((d) => html`<label><input type="checkbox" name="days" value="${d}"><span>${d}</span></label>`)}</div>
</fieldset>
${text('times', 'Anything about timing?', { required: false, max: 200, placeholder: 'Mornings only, not Thursday night…' })}`)}
${step(3, 'Your name and bio', sub('What people read when they choose what to come to.'), html`
${text('speaker', 'Name we show with your session', { hint: 'Your name, playa name, or the name of your group.' })}
${area('bio', 'Short bio', 'A few sentences, and one link to your work if you have one.', MAX_BIO, 4)}
<div class="sp-photo">
<span class="sp-photo-ic">${MARK.camera}</span>
<div class="sp-field">
<label for="sp-photo">A picture of you <span class="sp-opt">optional, but please do</span></label>
<p class="sp-hint" id="sp-photo-hint">People come for a face they recognise. A clear photo of you, JPEG or PNG. It goes next to your session.</p>
<input id="sp-photo" name="photo" type="file" accept="image/jpeg,image/png" aria-describedby="sp-photo-hint" data-speak-photo>
<p class="sp-hint" data-speak-photo-note hidden aria-live="polite">We made the picture smaller so it sends quickly.</p>
</div>
</div>`)}
${step(4, 'What you need', sub('What we set up for you. The tent has no chairs.'), html`
<fieldset class="sp-set">
<legend>Tick what we should set up</legend>
<div class="checks">${NEEDS.map(([v, l]) => html`<label><input type="checkbox" name="needs" value="${v}"><span>${l}</span></label>`)}</div>
</fieldset>
<div class="sp-field">
<label for="sp-needs_note">Anything else you need, in your own words <span class="sp-opt">optional</span></label>
<textarea id="sp-needs_note" name="needs_note" rows="3" maxlength="600"></textarea>
</div>
<fieldset class="sp-set">
<legend>We record the talks and share them afterward. OK with you?</legend>
<div class="pills sp-pills">${[['yes', 'Yes, record it'], ['no', 'Please don’t']].map(([v, l]) => html`<label><input type="radio" name="recording" value="${v}" required><span>${l}</span></label>`)}</div>
</fieldset>`)}
<p class="sp-trap" aria-hidden="true"><label for="sp-trap">Leave this empty</label><input id="sp-trap" name="${HONEYPOT}" type="text" tabindex="-1" autocomplete="off"></p>
<div class="sp-go">
${!action && html`<p class="give-notice"><span>This form isn’t switched on yet. Until it is, email your idea to <a href="${mail('info')}">${site.email.info}</a>.</span></p>`}
<button type="submit" class="btn btn-acc btn-lg btn-wide"${action ? '' : raw(' disabled')}>Send your proposal</button>
<p class="sp-after">${unfilled(HERE, call.replyBy) ? 'The program crew reads every proposal and writes back.' : `The program crew reads every proposal and writes back by ${call.replyBy}.`}</p>
</div>
</form>`;
}

const NEXT = [
  ['send', 'You send it', 'One page. No account.'],
  ['read', 'The crew reads it', 'Campers who run the tent. They write back to everybody.'],
  ['tent', 'You get a day and a time', 'And an audience that came to listen.']
];

function body() {
  return html`<section class="sec sp"><div class="wrap">
<div class="sp-top">
<div class="sp-intro">
<p class="eyebrow"><a href="/palenque-norte/">Palenque Norte</a> · ${site.campYear}</p>
<h1 class="disp">Speak at Palenque Norte.</h1>
<p class="lede">A talk, a workshop, a practice, a set, a show. You don’t have to camp with us, and you don’t have to have done this before.</p>
</div>
<div class="sp-how">
<ol class="sp-next">${NEXT.map(([icon, title, sub]) => html`<li><span class="sp-next-ic">${MARK[icon]}</span><span><b>${title}</b><span>${sub}</span></span></li>`)}</ol>
<p class="sp-help">Questions first? <a href="${mail('info')}">${site.email.info}</a></p>
</div>
</div>
${form()}
</div></section>`;
}

export const pages = [{
  path: '/palenque-norte/speak/',
  render: (assets) => page({
    path: '/palenque-norte/speak/',
    title: 'Propose a session for Palenque Norte',
    description: 'Propose a talk, workshop, practice, set or show for Palenque Norte, the speaker series at Camp Soft Landing. Open to everybody.',
    current: 'pn',
    assets,
    body: body()
  })
}];
