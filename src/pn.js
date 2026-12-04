// Palenque Norte pieces shared by the home page and the program pages.

import { html, raw } from './lib/html.js';
import { picture } from './lib/img.js';
import { ICONS } from './parts.js';
import { site } from './content.js';
import { items, featured, dayRange, FILTERS } from './program.js';

// Line icons from the design boards, drawn on a 24px grid.
const svg = (size, paths) => raw(`<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`);
const PATHS = {
  practice: '<circle cx="12" cy="15" r="4"/><path d="M3 19h18M12 5v3M5.5 8.5l2 2M18.5 8.5l-2 2"/>',
  show: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  music: '<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>',
  talk: '<path d="M4 5h16v10H9l-5 4z"/>'
};
export const GLYPH = (name, size = 20) => svg(size, PATHS[name]);
const CHEVRON = raw('<svg class="talk-chev" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M6 3.5l4.5 4.5L6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const CLOSE = raw('<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>');
const DOWNLOAD = raw('<svg class="ic" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 3v9M6 8.5l4 4 4-4M4 16h12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>');

// Speakers' faces, overlapping. More than three show two and a count. A
// speaker without a photo is shown by their initials.
function faces(item, large = false) {
  const size = large ? ' av-lg' : '';
  if (!item.person) return html`<span class="avs" aria-hidden="true"><span class="av av-icon${size}">${GLYPH(item.icon, large ? 26 : 20)}</span></span>`;
  const many = item.faces.length > 3;
  const shown = item.faces.slice(0, many ? 2 : 3);
  return html`<span class="avs" aria-hidden="true">${shown.map((s) => html`<span class="av tone-${s.tone}${size}">${s.photo ? picture(s.photo, '', { sizes: large ? '56px' : '44px', cls: 'av-img' }) : s.ini}</span>`)}${many ? html`<span class="av av-more${size}">+${item.faces.length - 2}</span>` : ''}</span>`;
}

// Text with blank lines between paragraphs, as paragraphs.
const paras = (text) => text.split(/\n\s*\n/).map((t) => html`<p>${t.trim()}</p>`);

// The same words the talk details show, for anyone without JavaScript: a
// disclosure under the row. site.js removes it once the details can open.
function more(item) {
  const d = item.detail;
  if (!d.about && !d.bios.length) return '';
  return html`<details class="talk-more"><summary>More about this</summary>
${d.about && html`<p class="eyebrow">${d.aboutLabel}</p>${paras(d.about)}`}
${d.bios.length ? html`<p class="eyebrow">${d.bioLabel}</p>${d.bios.map((b) => html`${b.name && html`<p><strong>${b.name}</strong></p>`}${paras(b.text)}${b.credit && html`<p class="small">Photo: ${b.credit}</p>`}`)}` : ''}
</details>`;
}

const dateLabel = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const thingsOn = (n) => `${n} ${n === 1 ? 'thing' : 'things'} on`;

// "Save it for offline (PDF)": prints the week. It needs JavaScript, so it
// stays hidden until site.js shows it.
export function printButton() {
  return html`<button type="button" class="btn btn-ghost" data-print-program hidden>${DOWNLOAD}Save it for offline (PDF)</button>`;
}

// The week's program, a column a day. `interactive` adds face stacks, talk
// details, the phone day switcher and the day counts.
export function programGrid(program, { id, interactive = true, headingLevel = 3 }) {
  const all = items(program);
  const days = program.days.map((d) => ({ ...d, key: d.day.toLowerCase(), label: dateLabel(d.date), items: all.filter((x) => x.day === d.day) }));
  const filters = html`<div class="filters" role="group" aria-label="Show only" data-filters="${id}" hidden>${FILTERS.map(([key, label], i) => html`<button type="button" data-filter="${key}" aria-pressed="${i === 0 ? 'true' : 'false'}">${label}</button>`)}</div>`;
  // On phones the days stack, and this bar sticks to the top to jump between them.
  const jump = interactive && html`<nav class="day-jump days-${days.length}" aria-label="Jump to a day" data-day-jump="${id}"><ul>${days.map((d) => html`<li><a href="#${d.key}" data-day="${d.key}"><span class="dj-day">${d.day}</span><span class="dj-date">${d.label}</span></a></li>`)}</ul></nav>`;
  // Days and talks have short, stable ids (#tue, #tue-3) so they can be linked to.
  const columns = days.map((d) => {
    const hid = `${d.key}-h`;
    const name = html`<span class="day-short" aria-hidden="true">${d.day}</span><span class="day-long">${d.name}</span>`;
    const heading = headingLevel === 2 ? html`<h2 class="disp" id="${hid}">${name}</h2>` : html`<h3 class="disp" id="${hid}">${name}</h3>`;
    return html`<article class="pday" data-day="${d.key}" id="${d.key}" aria-labelledby="${hid}"${interactive ? raw(' tabindex="-1"') : ''}>
<div class="pday-head">${heading}<span class="pday-meta"><span>${d.label}</span>${interactive && html`<span class="pday-count" data-count>${thingsOn(d.items.length)}</span>`}</span></div>
<ol class="pday-list">${d.items.map((x) => interactive
      ? html`<li class="talk" id="${x.id}" data-group="${x.group}" data-talk="${x.id}">${faces(x)}<span class="talk-text"><span class="talk-meta">${x.time} · ${x.kind}</span><span class="talk-title">${x.title}</span><span class="talk-who">${x.whoLine}</span></span>${CHEVRON}${more(x)}</li>`
      : html`<li class="talk talk-plain" data-group="${x.group}"><span><span class="talk-meta">${x.time}</span><span class="talk-title">${x.title}</span><span class="talk-who">${x.whoLine}</span></span></li>`)}</ol>
</article>`;
  });
  const printTitle = interactive && html`<p class="pn-print-title">Palenque Norte ${program.year} · Camp Soft Landing, ${program.where} · ${dayRange(program)} of burn week · Times are playa time</p>`;
  return html`${filters}${jump}${printTitle}<div class="program days-${days.length}" id="${id}">${columns}</div>`;
}

// One dialog for every talk. Wide screens open it as a pop-over beside the
// row; phones get a sheet from the bottom. site.js fills it from #talk-data.
// Only the coming burn's program offers "Add to my calendar"; `only` limits
// the data to the talks a page can open.
export function talkDialog(program, { upcoming = false, only = null } = {}) {
  const all = items(program).filter((x) => !only || only.includes(x.id));
  const payload = Object.fromEntries(all.map((x) => [x.id, { ...x.detail, ics: upcoming ? x.detail.ics : null }]));
  const json = JSON.stringify(payload).replace(/</g, '\\u003c');
  return html`<dialog id="talk-dialog" class="talk-dlg" aria-labelledby="dlg-title" data-day="tue">
<span class="dlg-caret" aria-hidden="true"></span>
<div class="dlg-top on-color">
<span class="dlg-handle" aria-hidden="true"></span>
<div class="dlg-bar">
<span class="dlg-who" aria-hidden="true"><span class="avs" data-dlg-faces></span>${['practice', 'show', 'music'].map((k) => html`<span class="av av-lg av-icon" data-dlg-icon="${k}" hidden>${GLYPH(k, 26)}</span>`)}</span>
<button type="button" class="dlg-close" data-dlg-close aria-label="Close">${CLOSE}</button>
</div>
<p class="dlg-eyebrow" data-dlg-eyebrow></p>
</div>
<div class="dlg-body">
<h2 class="disp" id="dlg-title" data-dlg-title>Talk details</h2>
<ul class="dlg-people" data-dlg-people></ul>
<div class="dlg-about" data-dlg-about-box><h3 class="eyebrow" data-dlg-about-label>About the talk</h3><div data-dlg-about></div></div>
<div class="dlg-about" data-dlg-bio-box><h3 class="eyebrow" data-dlg-bio-label>About the speaker</h3><div data-dlg-bio></div></div>
</div>
<div class="dlg-foot">
${upcoming
    ? html`<a class="btn btn-acc" href="/palenque-norte/${program.year}/program.ics" download data-dlg-ics>${ICONS.calendar}Add to my calendar</a>
<p class="dlg-rec" data-dlg-rec>Recorded if the speaker says yes</p>`
    : html`<a class="lnk dlg-rec" href="${site.social.youtube}" data-dlg-rec>Recorded talks are on our YouTube channel</a>`}
</div>
</dialog>
<script type="application/json" id="talk-data">${raw(json)}</script>`;
}

// Featured voices: tall arches with the speaker's photo (or initials),
// edged in the colour of their day.
export function voices(program) {
  return html`<ul class="voices">${featured(program).map((x) => html`<li class="voice" data-day="${x.dayKey}" data-talk="${x.id}" data-talk-class="voice-btn">
<span class="arch tone-${x.faces[0].tone}" aria-hidden="true">${x.faces[0].photo ? picture(x.faces[0].photo, '', { sizes: '(min-width: 901px) 240px, 160px', cls: 'arch-img' }) : x.faces[0].ini}</span>
<strong class="voice-who">${x.who}</strong>
<span class="voice-title">${x.title}</span>
<span class="talk-meta">${x.dayName} · ${x.time}</span>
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
