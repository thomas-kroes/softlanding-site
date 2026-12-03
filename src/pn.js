// Palenque Norte pieces shared by the home page and the program pages.

import { html, raw } from './lib/html.js';
import { items, featured, FILTERS } from './program.js';

const GLYPH = {
  practice: raw('<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10 2v2.4M10 15.6V18M2 10h2.4M15.6 10H18M4.3 4.3l1.7 1.7M14 14l1.7 1.7M4.3 15.7 6 14M14 6l1.7-1.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'),
  show: raw('<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="m10 2.5 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.8l5-.7Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'),
  music: raw('<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M8 15.5V4.5l9-2v11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="5.5" cy="15.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="14.5" cy="13.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>')
};

function faces(item, large = false) {
  const size = large ? ' av-lg' : '';
  if (!item.person) {
    const glyph = item.kind === 'Show' ? GLYPH.show : item.group === 'music' ? GLYPH.music : GLYPH.practice;
    return html`<span class="avs" aria-hidden="true"><span class="av av-icon${size}">${glyph}</span></span>`;
  }
  const shown = item.people.length > 3 ? item.people.slice(0, 2) : item.people;
  const extra = item.people.length > 3 ? item.people.length - 2 : 0;
  return html`<span class="avs" aria-hidden="true">${item.detail.speakers.slice(0, shown.length).map((s) => html`<span class="av tone-${s.tone}${size}">${s.ini}</span>`)}${extra ? html`<span class="av av-more${size}">+${extra}</span>` : ''}</span>`;
}

const DAY_CLASS = (day) => `pday pday-${day.toLowerCase()}`;

// The four-day program. `interactive` adds face stacks and talk details.
export function programGrid(program, { id, interactive = true, headingLevel = 3 }) {
  const all = items(program);
  const filters = html`<div class="filters" role="group" aria-label="Show only" data-filters="${id}" hidden>${FILTERS.map(([key, label], i) => html`<button type="button" data-filter="${key}" aria-pressed="${i === 0 ? 'true' : 'false'}">${label}</button>`)}</div>`;
  const columns = program.days.map((d) => {
    const dayItems = all.filter((x) => x.day === d.day);
    const label = new Date(`${d.date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    const heading = headingLevel === 2
      ? html`<h2 class="disp">${d.day}<span class="sr-only">day, ${d.name}</span></h2>`
      : html`<h3 class="disp">${d.day}<span class="sr-only">day, ${d.name}</span></h3>`;
    return html`<article class="${DAY_CLASS(d.day)} on-color" aria-label="${d.name}">
<div class="pday-head">${heading}<span>${label}</span></div>
<ol>${dayItems.map((x) => interactive
      ? html`<li class="talk" data-group="${x.group}" data-talk="${x.id}">${faces(x)}<span><span class="talk-meta">${x.time} · ${x.kindLabel}</span><span class="talk-title">${x.title}</span><span class="talk-who">${x.whoLine}</span></span></li>`
      : html`<li class="talk talk-plain" data-group="${x.group}"><span><span class="talk-meta">${x.time}</span><span class="talk-title">${x.title}</span><span class="talk-who">${x.whoLine}</span></span></li>`)}</ol>
</article>`;
  });
  return html`${filters}<div class="program" id="${id}">${columns}</div>`;
}

export function talkDialog(program) {
  const all = items(program);
  const payload = Object.fromEntries(all.map((x) => [x.id, x.detail]));
  const json = JSON.stringify(payload).replace(/</g, '\\u003c');
  return html`<dialog id="talk-dialog" class="talk-dlg" aria-labelledby="dlg-title">
<div class="dlg-top on-color">
<p class="eyebrow" data-dlg-eyebrow></p>
<h2 id="dlg-title" data-dlg-title>Talk details</h2>
<div class="avs" data-dlg-faces aria-hidden="true"></div>
<button type="button" class="dlg-close" data-dlg-close aria-label="Close">×</button>
</div>
<div class="dlg-body">
<ul class="dlg-people" data-dlg-people></ul>
<div class="stack"><h3 class="eyebrow" data-dlg-about-label>About the talk</h3><p data-dlg-about></p></div>
<div class="stack"><h3 class="eyebrow" data-dlg-bio-label>About the speaker</h3><p data-dlg-bio></p></div>
</div>
</dialog>
<script type="application/json" id="talk-data">${raw(json)}</script>`;
}

export function voices(program) {
  return html`<ul class="voices">${featured(program).map((x) => html`<li class="voice" data-talk="${x.id}" data-talk-class="voice-btn">
<span class="arch tone-${x.detail.speakers[0].tone}" aria-hidden="true">${x.detail.speakers[0].ini}</span>
<span class="talk-meta">${x.dayName} · ${x.time}</span>
<strong>${x.who}</strong>
<span class="body">${x.title}</span>
</li>`)}</ul>`;
}

export function sampleTalks(program, titles) {
  const all = items(program);
  return titles.map((t) => {
    const x = all.find((y) => y.title === t);
    if (!x) throw new Error(`Sample talk "${t}" is not in the ${program.year} program`);
    return x;
  });
}
