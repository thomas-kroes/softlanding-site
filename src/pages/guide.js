// The Guide: how camp works, one page per topic. Each page is a JSON file in
// src/content/guide/ (README.md, "The Guide", has the format); the hub at
// /guide/ comes from src/content/guide.json, which also decides the sections
// and their order. Past newsletters, from src/content/dispatches/, are an
// archive at /guide/dispatches/.
//
// The JSON is copy, not markup: text is escaped (guardrail 4), and the only
// formatting is **bold**, [links](target) and {tokens} from site.json.
// Anything else in square brackets stays a placeholder (guardrail 7).

import { html, raw, esc } from '../lib/html.js';
import { guideDrawing } from '../lib/guide-drawings.js';
import { page } from '../layout.js';
import { site, season, membersUrl, mail, guide, guidePages, dispatches } from '../content.js';

const bySlug = new Map(guidePages.map((p) => [p.slug, p]));
const ORDER = guide.sections.flatMap((s) => s.pages);
const sectionOf = new Map(guide.sections.flatMap((s) => s.pages.map((slug) => [slug, s])));
const url = (slug) => `/guide/${slug}/`;

// guide.json and the page files stay in step, or the build stops.
for (const slug of ORDER) {
  if (!bySlug.has(slug)) throw new Error(`src/content/guide.json lists "${slug}", but src/content/guide/${slug}.json is missing`);
}
for (const p of guidePages) {
  if (!sectionOf.has(p.slug)) throw new Error(`src/content/guide/${p.slug}.json is in no section of src/content/guide.json`);
  for (const r of p.related || []) if (!bySlug.has(r)) throw new Error(`guide/${p.slug}.json: related page "${r}" doesn't exist`);
  // Titles go into <title>, where a [placeholder] can't be highlighted.
  if (/[[\]]/.test(p.title + p.nav)) throw new Error(`guide/${p.slug}.json: no [placeholders] in title or nav`);
}

const FOR = { everyone: 'For everyone', new: 'For new campers', camper: 'For campers', lead: 'For pod leads' };

// The lowest and highest dues, from the tiers in site.json, for "{dues.min} to
// {dues.max}". While an amount is still a [placeholder] they are the first and
// last tier as written.
const duesByAmount = site.dues.tiers.map(([, amount]) => amount);
if (duesByAmount.every((a) => /\d/.test(a))) duesByAmount.sort((a, b) => Number(a.replace(/[^\d.]/g, '')) - Number(b.replace(/[^\d.]/g, '')));

const TOKENS = {
  campYear: site.campYear,
  programYear: site.programYear,
  address: site.address,
  'dues.deadline': site.dues.deadline,
  'dues.min': duesByAmount[0],
  'dues.max': duesByAmount.at(-1),
  'applications.opens': site.applications.opens,
  'applications.closes': site.applications.closes,
  // {email.info}, {email.care}, and any role address added to site.json → email.
  ...Object.fromEntries(Object.entries(site.email).map(([k, v]) => [`email.${k}`, v]))
};

// A link target in the JSON → an href. "members" and "members:<screen>" go to
// the member portal; "mail:<key>" to a role address in site.json.
function href(target, where) {
  if (target === 'members') return membersUrl;
  if (target.startsWith('members:')) {
    const u = new URL(membersUrl);
    u.searchParams.set('screen', target.slice(8));
    return u.href;
  }
  if (target.startsWith('mail:')) {
    if (!site.email[target.slice(5)]) throw new Error(`${where}: no address "${target}" in site.json`);
    return mail(target.slice(5));
  }
  if (/^(\/|#|https:\/\/)/.test(target)) return target;
  throw new Error(`${where}: unknown link target "${target}"`);
}

// Camp words (guide.json, "words") get a small pop-up the first time each one
// appears in a page's running text: not in headings, links, bold or the
// word's own page. It is plain markup shown by the stylesheet on hover, tap or
// focus, so it works without scripts, and a screen reader reads it in place.
// guidePage() turns it on for one page at a time.
const WORDS = guide.words || [];
let wordsLeft = null;
function explain(text) {
  if (!wordsLeft || !wordsLeft.length) return esc(text);
  let pieces = [text];
  for (const w of [...wordsLeft]) {
    const re = new RegExp(`(^|[^A-Za-z-])(${w.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![A-Za-z])`);
    for (let n = 0; n < pieces.length; n++) {
      if (typeof pieces[n] !== 'string') continue;
      const m = re.exec(pieces[n]);
      if (!m) continue;
      const at = m.index + m[1].length;
      pieces.splice(n, 1, pieces[n].slice(0, at), { word: m[2], means: w.means }, pieces[n].slice(at + m[2].length));
      wordsLeft.splice(wordsLeft.indexOf(w), 1);
      break;
    }
  }
  return pieces.map((p) => (typeof p === 'string'
    ? esc(p)
    : `<span class="term" tabindex="0">${esc(p.word)}<span class="term-tip" role="note" data-search-skip><span class="sr-only">: </span>${esc(p.means)}</span></span>`)).join('');
}

// **bold**, [text](target) and {token}. Text is escaped first; tokens become
// text, and an email token outside a link becomes a mailto link.
const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|\{([\w.]+)\}/g;
function inline(text, where, links = true, words = false) {
  const say = words ? explain : esc;
  let out = '';
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const [whole, label, target, bold, token] = m;
    out += say(text.slice(last, m.index));
    if (label !== undefined) {
      out += links ? `<a href="${esc(href(target, where))}">${inline(label, where, false)}</a>` : inline(label, where, false);
    } else if (bold !== undefined) {
      out += `<strong>${inline(bold, where, links)}</strong>`;
    } else {
      if (!(token in TOKENS)) throw new Error(`${where}: unknown token {${token}}`);
      const value = esc(TOKENS[token]);
      out += links && token.startsWith('email.') ? `<a href="${esc(mail(token.slice(6)))}">${value}</a>` : value;
    }
    last = m.index + whole.length;
  }
  return out + say(text.slice(last));
}
// Also used by other pages whose copy is JSON in the same format (legal.js).
export const md = (text, where, links = true, words = false) => raw(inline(text, where, links, words));
export const plain = (text) => text.replace(INLINE, (whole, label, target, bold, token) => label ?? bold ?? TOKENS[token] ?? whole);

// Ids for the h2s, for "On this page". An id given in the JSON wins; the rest
// come from the heading's words.
const RESERVED = new Set(['main']);
function withIds(blocks) {
  const used = new Set([...RESERVED, ...blocks.filter((b) => b.type === 'h2' && b.id).map((b) => b.id)]);
  return blocks.map((b) => {
    if (b.type !== 'h2' || b.id) return b;
    let base = plain(b.text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || 'section';
    if (/^\d/.test(base)) base = `s-${base}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return { ...b, id };
  });
}

// Where a link in a "links" block goes, in a word or two.
function source(target) {
  if (!target.startsWith('https://')) return 'In the Guide';
  const u = new URL(target);
  if (u.hostname === 'docs.google.com' && u.pathname.startsWith('/spreadsheets/')) return 'Google Sheets';
  // The site's own name, without www. or a subdomain: survival.burningman.org → burningman.org.
  const host = u.hostname.split('.').slice(-2).join('.');
  return u.pathname.toLowerCase().endsWith('.pdf') ? `${host} · PDF` : host;
}

function duesTable(n) {
  const key = `g-dues-key-${n}`;
  return html`<div class="g-dues">
<p class="price-key" id="${key}"><span>Shifts you take</span><span>Season dues</span></p>
<dl class="price" aria-labelledby="${key}">${site.dues.tiers.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
</div>`;
}

// Also used by the policy pages (policies.js), whose copy is in the same format.
export function block(b, i, where) {
  const w = `${where}, block ${i} (${b.type})`;
  const t = (s) => md(s, w);
  const tx = (s) => md(s, w, true, true); // running text: camp words get their pop-up
  switch (b.type) {
    case 'h2': return html`<h2 class="g-h2" id="${b.id}">${t(b.text)}</h2>`;
    case 'h3': return html`<h3 class="g-h3">${t(b.text)}</h3>`;
    case 'p': return html`<p>${tx(b.text)}</p>`;
    case 'list': return html`<ul class="g-list">${b.items.map((x) => html`<li>${tx(x)}</li>`)}</ul>`;
    case 'steps': return html`<ol class="g-steps">${b.items.map((x) => html`<li>${tx(x)}</li>`)}</ol>`;
    case 'links': return html`<ul class="g-links">${b.items.map((x) => html`<li><a href="${href(x.to, w)}"><small>${source(x.to)}</small><strong>${x.title}</strong>${x.text && html`<span>${md(x.text, w, false)}</span>`}</a></li>`)}</ul>`;
    case 'facts': return html`<dl class="g-facts">${b.rows.map(([k, v]) => html`<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`)}</dl>`;
    case 'table': return html`<table class="g-table">
<thead><tr>${b.head.map((h) => html`<th scope="col">${t(h)}</th>`)}</tr></thead>
<tbody>${b.rows.map((row) => html`<tr>${row.map((c, j) => (j === 0
      ? html`<th scope="row">${t(c)}</th>`
      : html`<td data-label="${plain(b.head[j] || '')}">${t(c)}</td>`))}</tr>`)}</tbody>
</table>`;
    case 'note': return html`<div class="g-note${b.tone === 'important' ? ' g-important' : ''}">${b.tone === 'important' && html`<p class="g-note-label">Important</p>`}<p>${tx(b.text)}</p></div>`;
    case 'yearly': return html`<div class="g-note g-yearly"><p class="g-note-label">Set each year</p><p>${tx(b.text)}</p></div>`;
    case 'action': return html`<div class="g-action"><a class="btn btn-acc" href="${href(b.href, w)}">${md(b.text, w, false)}</a>${b.note && html`<p class="small">${t(b.note)}</p>`}</div>`;
    case 'faq': return html`<div class="faq g-faq">${b.items.map(([q, a]) => html`<details><summary>${md(q, w, false)}</summary><p>${t(a)}</p></details>`)}</div>`;
    case 'dues': return duesTable(i);
    case 'drawing': return guideDrawing(b.name, w);
    default: throw new Error(`${w}: unknown block type`);
  }
}

function crumbs(items) {
  return html`<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([label, to]) => html`<li><a href="${to}">${label}</a></li>`)}</ol></nav>`;
}

// The whole Guide, with this page's section open. Beside the page on wide
// screens, after it on phones.
// Links a section lists besides its pages (guide.json, "also"): the ways to
// get help, which are parts of other pages, and the newsletter archive.
const ALSO = guide.sections.flatMap((s) => s.also || []);
for (const x of ALSO) if (!/^\/guide\//.test(x.to)) throw new Error(`src/content/guide.json: "also" links stay inside the Guide (${x.to})`);

function sideNav(current) {
  const here = sectionOf.get(current);
  return html`<nav class="g-side" aria-label="Guide">
<a class="g-side-home" href="/guide/">All of the Guide</a>
<ul>${guide.sections.map((s) => (s === here
    ? html`<li class="on"><a class="g-side-sec" href="/guide/#${s.key}">${s.title}</a><ul>${s.pages.map((slug) => html`<li><a href="${url(slug)}"${slug === current ? raw(' aria-current="page"') : ''}>${bySlug.get(slug).nav}</a></li>`)}</ul></li>`
    : html`<li><a class="g-side-sec" href="/guide/#${s.key}">${s.title}</a></li>`))}</ul>
<ul class="g-side-more">
<li class="g-js"><a href="/guide/#g-q">Search everything</a></li>
${ALSO.map((x) => html`<li><a href="${x.to}">${x.title}</a></li>`)}</ul>
</nav>`;
}

const CHEVRON = raw('<svg class="ic g-jump-chev" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');

// "On this page", twice: a list beside the page on wide screens, and on
// phones a closed bar under the title, so the page itself starts on the first
// screen. site.js keeps that bar at the top while you read and names the
// section you're in; without it the bar is a plain list that opens in place.
function toc(blocks, where) {
  const h2s = blocks.filter((b) => b.type === 'h2');
  if (h2s.length < 2) return { bar: '', list: '' };
  const links = h2s.map((b) => html`<li><a href="#${b.id}">${md(b.text, where, false)}</a></li>`);
  return {
    bar: html`<details class="g-jump m-only" data-guide-jump data-search-skip>
<summary><span class="wrap g-jump-in"><span class="g-jump-k">On this page</span><span class="g-jump-now" data-guide-now></span>${CHEVRON}</span></summary>
<nav class="g-jump-panel" aria-label="On this page"><div class="wrap"><ol>${links}</ol>
<p class="g-jump-foot"><a href="/guide/">All of the Guide</a><a class="g-js" href="/guide/#g-q">Search</a></p></div></nav>
</details>`,
    list: html`<nav class="g-toc d-only" aria-labelledby="g-toc-h" data-guide-toc><p class="g-label" id="g-toc-h">On this page</p>
<ol>${links}</ol></nav>`
  };
}

function guidePage(p) {
  const where = `src/content/guide/${p.slug}.json`;
  const section = sectionOf.get(p.slug);
  const blocks = withIds(p.blocks);
  const i = ORDER.indexOf(p.slug);
  const prev = bySlug.get(ORDER[i - 1]);
  const next = bySlug.get(ORDER[i + 1]);
  const related = (p.related || []).map((r) => bySlug.get(r));
  const onThisPage = toc(blocks, where);
  wordsLeft = WORDS.filter((w) => w.home !== p.slug);
  const body = blocks.map((b, n) => block(b, n, where));
  wordsLeft = null;
  // A drawing that opens the page goes in its head: title, drawing, text.
  const art = blocks[0].type === 'drawing' && body.shift();
  return html`<header class="g-head${art && ' g-head-art'}"><div class="wrap">
${crumbs([['Guide', '/guide/'], [section.title, `/guide/#${section.key}`]])}
<h1 class="disp g-title">${p.title}</h1>
${art && html`<div class="g-art">${art}</div>`}
<div class="g-intro">
<p class="lede">${md(p.lede, where)}</p>
<p class="g-meta" data-search-skip><strong>${FOR[p.for] || FOR.everyone}</strong> · Checked ${p.checked}</p>
</div>
</div></header>
${onThisPage.bar}
<div class="wrap g-grid">
${sideNav(p.slug)}
${onThisPage.list}
<div class="g-body">
${body}
</div>
<div class="g-after" data-search-skip>
<p class="g-checked">Checked ${p.checked}. Something wrong, missing or out of date? Write to <a href="${mail('info')}">${site.email.info}</a>.</p>
${related.length > 0 && html`<section class="g-related" aria-labelledby="g-rel-h"><h2 class="g-label" id="g-rel-h">Read next</h2>
<ul class="g-cards">${related.map((r) => html`<li><a href="${url(r.slug)}"><strong>${r.title}</strong><span>${md(r.summary, where, false)}</span></a></li>`)}</ul></section>`}
${pager(prev && [url(prev.slug), prev.title], next && [url(next.slug), next.title], ['Previous', 'Next'])}
</div>
</div>`;
}

function pager(prev, next, [prevLabel, nextLabel]) {
  if (!prev && !next) return '';
  return html`<nav class="g-pn" aria-label="${prevLabel} and ${nextLabel.toLowerCase()}">
${prev && html`<a class="g-prev" href="${prev[0]}" rel="prev"><small>${prevLabel}</small>${prev[1]}</a>`}
${next && html`<a class="g-next" href="${next[0]}" rel="next"><small>${nextLabel}</small>${next[1]}</a>`}
</nav>`;
}

// ------------------------------------------------------------------ the hub

function hub() {
  const now = guide.now[season];
  const w = 'src/content/guide.json';
  const link = (slug) => html`<a href="${url(slug)}">${bySlug.get(slug).nav}</a>`;
  return html`<section class="phero g-hub-hero">
<div class="wrap g-hub-grid">
<div class="phero-copy g-hub-copy">
<h1 class="disp">${guide.heading}</h1>
<p class="lede">${md(guide.lede, w)}</p>
<form class="g-search" role="search" data-guide-search="/search.json">
<label for="g-q">Search everything</label>
<input id="g-q" name="q" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Water, strike, dues, RV…">
<p class="small" role="status" data-guide-status></p>
</form>
</div>
<section class="g-now on-color g-off-search" aria-labelledby="g-now-h">
<h2 class="eyebrow" id="g-now-h">Right now</h2>
<p class="g-now-text">${md(now.text, w)}</p>
<ul class="g-now-links">${now.pages.map((slug) => html`<li>${link(slug)}</li>`)}</ul>
</section>
</div>
</section>

<section class="g-results-sec" aria-labelledby="g-results-h" data-guide-results hidden>
<div class="wrap">
<h2 class="sr-only" id="g-results-h">Search results</h2>
<div data-guide-main><ol class="g-results"></ol>
<button type="button" class="btn btn-ghost g-res-more" data-guide-more hidden></button></div>
<div class="g-res-news" data-guide-news hidden><h3 class="g-label">In past newsletters</h3>
<p class="small">Old issues, kept as they were sent. Dates and plans in them may have changed since.</p>
<ol class="g-results"></ol>
<button type="button" class="btn btn-ghost g-res-more" data-guide-more hidden></button></div>
<p class="body g-results-ask">Not what you were looking for? Write to <a href="${mail('info')}">${site.email.info}</a>, and we'll answer and add it to the Guide.</p>
</div>
</section>

<section class="sec-tight g-paths-sec g-off-search" aria-labelledby="g-paths-h">
<div class="wrap">
<div class="sec-head"><h2 class="disp" id="g-paths-h">Start where you are</h2></div>
<ul class="g-paths">${guide.paths.map((path) => html`<li class="card"><h3 class="h4">${path.title}</h3><p class="small">${path.text}</p>
<ol>${path.pages.map((slug) => html`<li>${link(slug)}</li>`)}</ol></li>`)}</ul>
</div>
</section>

<section class="sec g-index-sec g-off-search" aria-labelledby="g-all-h">
<div class="wrap">
<div class="sec-head"><h2 class="disp" id="g-all-h">Everything in the Guide</h2></div>
<div class="g-secs">
${guide.sections.map((s) => html`<section class="g-sec" id="${s.key}" aria-labelledby="${s.key}-h">
<h3 class="h3" id="${s.key}-h">${s.title}</h3>
<p class="small">${s.intro}</p>
<ul class="g-index">${s.pages.map((slug) => {
    const p = bySlug.get(slug);
    return html`<li data-guide-page="${url(slug)}" data-guide-group="${s.title}"><a href="${url(slug)}"><strong>${p.title}</strong><span class="g-hint">${p.hint}</span><span class="g-sum">${md(p.summary, w, false)}</span></a></li>`;
  })}${(s.also || []).map((x) => html`<li data-guide-page="${x.to}" data-guide-group="${s.title}"><a href="${x.to}"><strong>${x.title}</strong><span class="g-hint">${x.hint}</span><span class="g-sum">${x.summary}</span></a></li>`)}</ul>
</section>`)}
</div>
<p class="body g-ask">Can't find it? Write to <a href="${mail('info')}">${site.email.info}</a>, and we'll answer and add it here.</p>
</div>
</section>`;
}

// ------------------------------------------------------------ the newsletters

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};
export const issueUrl = (d) => `/guide/dispatches/${d.year}/${d.slug}/`;
export const issues = [...dispatches].sort((a, b) => b.date.localeCompare(a.date));
const years = [...new Set(issues.map((d) => d.year))];

function archive() {
  const w = 'src/content/guide.json';
  return html`<header class="g-head"><div class="wrap">
${crumbs([['Guide', '/guide/']])}
<h1 class="disp g-title">${guide.dispatches.title}</h1>
<p class="lede">${guide.dispatches.lede}</p>
</div></header>
<div class="wrap g-arch">
<div class="g-note"><p>${md(guide.dispatches.note, w)} To get the next issue, <a href="/newsletter/">sign up here</a>.</p></div>
${years.map((y) => html`<section aria-labelledby="y${y}">
<h2 class="g-h2" id="y${y}">${y}</h2>
<ol class="g-issues">${issues.filter((d) => d.year === y).map((d) => html`<li><time datetime="${d.date}">${longDate(d.date)}</time><div><h3 class="h4"><a href="${issueUrl(d)}">${d.title}</a></h3><p class="small">${d.summary}</p></div></li>`)}</ol>
</section>`)}
</div>`;
}

function issuePage(d) {
  const where = `src/content/dispatches/${d.year}-${d.slug}.json`;
  const i = issues.indexOf(d);
  const newer = issues[i - 1];
  const older = issues[i + 1];
  const blocks = withIds(d.blocks);
  return html`<header class="g-head"><div class="wrap">
${crumbs([['Guide', '/guide/'], [guide.dispatches.title, '/guide/dispatches/'], [String(d.year), `/guide/dispatches/#y${d.year}`]])}
<h1 class="disp g-title">${d.title}</h1>
<p class="g-meta" data-search-skip>Sent <time datetime="${d.date}">${longDate(d.date)}</time></p>
</div></header>
<div class="wrap g-arch">
<div class="g-note" data-search-skip><p>An old issue of the camp newsletter, kept as it was sent. Some of it is out of date: for what's true now, see the <a href="/guide/">Guide</a>.</p></div>
<div class="g-body g-issue">
${blocks.map((b, n) => block(b, n, where))}
</div>
${pager(older && [issueUrl(older), older.title + ', ' + longDate(older.date)], newer && [issueUrl(newer), newer.title + ', ' + longDate(newer.date)], ['Older', 'Newer'])}
</div>`;
}

// ------------------------------------------------------------------ pages

const onPage = (path, title, description, body) => ({
  path,
  render: (assets) => page({ path, title, description, current: 'guide', card: 'guide', assets, body })
});

export const pages = [
  onPage('/guide/', 'Guide', 'How Camp Soft Landing works, from joining and dues to shifts, packing, arriving and strike: the camper Guide.', hub()),
  ...ORDER.map((slug) => {
    const p = bySlug.get(slug);
    return onPage(url(slug), p.title, plain(p.summary), guidePage(p));
  }),
  onPage('/guide/dispatches/', guide.dispatches.title, 'Past issues of the Soft Landing Newsletter, kept as they were sent.', archive()),
  ...issues.map((d) => onPage(issueUrl(d), `${d.title}, ${d.year}`, plain(d.summary), issuePage(d)))
];

// For the sitemap and the redirects from the old site.
export const guideUrls = ['/guide/', ...ORDER.map(url), '/guide/dispatches/', ...issues.map(issueUrl)];
export const oldIssueUrls = issues.map((d) => [d.old, issueUrl(d)]);
export const issueYears = years;
