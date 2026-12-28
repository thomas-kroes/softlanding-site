// Small pieces several pages use.

import { html, raw } from './lib/html.js';
import { site } from './content.js';

export const ENVELOPE = raw('<svg class="ic" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m3.5 6 6.5 5 6.5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>');

// The newsletter sign-up. It posts to site.json → forms.newsletter
// (/api/newsletter, this site's own function) and works without JavaScript.
// The hidden field catches scripts that fill in every box.
export function emailForm({ id, label, button, action, cls = '' }) {
  return html`<form class="email-form ${cls}" action="${action}" method="post">
<label for="${id}">${label}</label>
<div class="email-row">
<input id="${id}" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.org" aria-describedby="${id}-consent">
<button type="submit" class="btn btn-acc">${button}</button>
</div>
<div class="sr-only" aria-hidden="true"><label for="${id}-extra">Leave this empty</label><input id="${id}-extra" name="leave_empty" type="text" tabindex="-1" autocomplete="off"></div>
<p class="form-hint" id="${id}-consent">News from camp, including when applications open, sent through Mailchimp. Unsubscribe from any issue. <a href="/privacy/">Privacy</a></p>
</form>`;
}

// A line of facts, as text: pills are only for things you can press.
export function facts(list, cls = '') {
  return html`<ul class="facts ${cls}">${list.map((x) => html`<li>${x}</li>`)}</ul>`;
}

export function sectionHead({ eyebrow, title, intro, id, level = 2 }) {
  const h = level === 1
    ? html`<h1 class="disp"${id ? html` id="${id}"` : ''}>${title}</h1>`
    : html`<h2 class="disp"${id ? html` id="${id}"` : ''}>${title}</h2>`;
  return html`<div class="sec-head">${eyebrow && html`<p class="eyebrow">${eyebrow}</p>`}${h}${intro && html`<p class="lede">${intro}</p>`}</div>`;
}

export const ICONS = {
  sun: raw('<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" class="ic-lg"><circle cx="16" cy="16" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'),
  tent: raw('<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" class="ic-lg"><path d="M3 27 16 5l13 22H3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 5v22M12 27l4-8 4 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'),
  lantern: raw('<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" class="ic-lg"><path d="M13 4h6M16 4v3M10 11c0-2 2-4 6-4s6 2 6 4v10c0 2-2 4-6 4s-6-2-6-4V11Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 13c-1.5 2-2 3-2 4a2 2 0 0 0 4 0c0-1-.5-2-2-4Z" fill="currentColor"/><path d="M13 28h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'),
  moon: raw('<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" class="ic-lg"><path d="M21 4a12 12 0 1 0 7 17A10 10 0 0 1 21 4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'),
  calendar: raw('<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" class="ic"><rect x="3" y="4.5" width="14" height="12.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 8.5h14M7 2.5v4M13 2.5v4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'),
  arrow: raw('<span aria-hidden="true" class="arrow">→</span>'),
  // The Teahouse: a cup of tea, a conversation, a bench to rest on, and wind for dust storms.
  cup: raw('<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true" class="ic-lg"><path d="M6 15h20v6a10 10 0 0 1-20 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M26 17h2a4 4 0 0 1 0 8h-3M12 4c-2 3 2 5 0 8M18 4c-2 3 2 5 0 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'),
  talk: raw('<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true" class="ic-lg"><path d="M6 8h24v14H16l-7 6v-6H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'),
  rest: raw('<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true" class="ic-lg"><path d="M4 26h28M6 26V16a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v10M10 12V8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'),
  wind: raw('<svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true" class="ic ic-lg"><path d="M2 8h11a3 3 0 1 0-3-3M2 13h15a3 3 0 1 1-3 3M2 18h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>')
};

export const address = () => site.address;
