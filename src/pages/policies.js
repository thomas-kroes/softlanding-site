import { html, raw } from '../lib/html.js';
import { page } from '../layout.js';
import { site, mail, policies } from '../content.js';
import { md, block, plain } from './guide.js';

// The camp's policies: privacy, membership terms, refunds and the consumer
// health data notice. Each is a JSON file in src/content/policies/, written in
// the Guide's block format (README.md, "The Guide" and "Policies"), so every
// word, placeholder and date is copy, not code. Linked from the footer of
// every page and from /legal/.
//
// The member portal links to sections of these pages, so every h2 carries a
// fixed id in the JSON: rename a heading freely, but never change its id.

const RESERVED = new Set(['main', 'ftr-news', 'ftr-news-hint', 'pol-toc-h', 'pol-more-h']);
const REQUIRED = ['order', 'slug', 'path', 'short', 'title', 'description', 'lede', 'version', 'effective', 'blocks'];

for (const p of policies) {
  const W = `src/content/policies/${p.slug}.json`;
  for (const k of REQUIRED) if (p[k] === undefined) throw new Error(`${W}: missing "${k}"`);
  // Titles go into <title> and the footer, where a [placeholder] can't be highlighted.
  if (/[[\]]/.test(p.title + p.short)) throw new Error(`${W}: no [placeholders] in title or short`);
  if (p.path !== `/${p.slug}/`) throw new Error(`${W}: path should be /${p.slug}/`);
  const ids = new Set();
  for (const b of p.blocks) {
    if (b.type !== 'h2') continue;
    if (!b.id || !/^[a-z][a-z0-9-]*$/.test(b.id)) throw new Error(`${W}: every h2 needs a fixed id, in lower case ("${b.text}")`);
    if (ids.has(b.id) || RESERVED.has(b.id)) throw new Error(`${W}: id "${b.id}" is used twice`);
    ids.add(b.id);
  }
}

// The policies, then the legal information page, for the footer and the foot
// of each policy.
export const policyLinks = [...policies.map((p) => [p.path, p.short, p.title]), ['/legal/', 'Legal', 'Legal information']];
export const policyUrls = policies.map((p) => p.path);

const CHEVRON = raw('<svg class="ic g-jump-chev" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');

// "On this page": a list beside the policy on wide screens, a bar under the
// title on phones. The same markup as the Guide's, so site.js marks the
// section being read in both.
function toc(p, where) {
  const links = p.blocks.filter((b) => b.type === 'h2').map((b) => html`<li><a href="#${b.id}">${md(b.text, where, false)}</a></li>`);
  return {
    bar: html`<details class="g-jump m-only" data-guide-jump data-search-skip>
<summary><span class="wrap g-jump-in"><span class="g-jump-k">On this page</span><span class="g-jump-now" data-guide-now></span>${CHEVRON}</span></summary>
<nav class="g-jump-panel" aria-label="On this page"><div class="wrap"><ol>${links}</ol>
<p class="g-jump-foot"><a href="#pol-more-h">Our other policies</a></p></div></nav>
</details>`,
    list: html`<nav class="g-toc pol-toc d-only" aria-labelledby="pol-toc-h" data-guide-toc data-search-skip><p class="g-label" id="pol-toc-h">On this page</p>
<ol>${links}</ol></nav>`
  };
}

function policyPage(p) {
  const where = `src/content/policies/${p.slug}.json`;
  const t = toc(p, where);
  const others = policyLinks.filter(([path]) => path !== p.path);
  return html`<header class="g-head pol-head"><div class="wrap">
<p class="eyebrow">Policies</p>
<h1 class="disp g-title">${p.title}</h1>
<p class="lede">${md(p.lede, where)}</p>
<p class="g-meta" data-search-skip><strong>Version ${p.version}</strong> · Effective ${p.effective}</p>
</div></header>
${t.bar}
<div class="wrap pol-grid">
${t.list}
<div class="g-body pol-body">
${p.blocks.map((b, n) => block(b, n, where))}
</div>
<div class="pol-after" data-search-skip>
<p class="g-checked">Version ${p.version}, effective ${p.effective}. Questions about this policy? Write to <a href="${mail('info')}">${site.email.info}</a>.</p>
<section class="g-related" aria-labelledby="pol-more-h"><h2 class="g-label" id="pol-more-h">Our other policies</h2>
<ul class="g-cards">${others.map(([path, , title]) => html`<li><a href="${path}"><strong>${title}</strong></a></li>`)}</ul></section>
</div>
</div>`;
}

export const pages = policies.map((p) => ({
  path: p.path,
  render: (assets) => page({
    path: p.path,
    title: p.title,
    description: plain(p.description),
    assets,
    body: policyPage(p)
  })
}));
