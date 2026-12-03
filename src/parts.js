// Small pieces several pages use.

import { html, raw } from './lib/html.js';
import { site } from './content.js';

// An email sign-up. Until a mailing-list provider is chosen, `action` is empty:
// the form still renders, and site.js tells the visitor it isn't switched on
// yet and how to reach us instead. Until then the field has no name, so even
// without JavaScript the address never ends up in a URL or a server log.
export function emailForm({ id, label, button, action = '', cls = '', hint = '' }) {
  const target = action ? html` action="${action}" method="post"` : raw(' data-not-connected');
  const name = action ? raw(' name="email"') : '';
  return html`<form class="email-form ${cls}"${target}>
<label for="${id}">${label}</label>
${hint && html`<p class="form-hint" id="${id}-hint">${hint}</p>`}
<div class="email-row">
<input id="${id}"${name} type="email" autocomplete="email" required placeholder="you@example.org"${hint ? html` aria-describedby="${id}-hint"` : ''}>
<button type="submit" class="btn btn-acc">${button}</button>
</div>
<p class="form-status" role="status" data-form-status></p>
</form>`;
}

export function chips(list, cls = '') {
  return html`<ul class="chips ${cls}">${list.map((c) => html`<li class="chip"><span class="dot" aria-hidden="true"></span>${c}</li>`)}</ul>`;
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
  arrow: raw('<span aria-hidden="true" class="arrow">→</span>')
};

export const address = () => site.address;
