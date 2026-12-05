import { html } from '../lib/html.js';
import { page } from '../layout.js';
import { legal } from '../content.js';
import { md } from './guide.js';

// Who the camp is on paper, and the 501(c)(6) disclosure that gifts and dues
// are not charitable deductions. Linked from the footer of every page, not
// from the main navigation. All the copy, placeholders included, is in
// src/content/legal.json, in the Guide's text format (**bold**, [links](to),
// {email.info}).

const W = 'src/content/legal.json';
if (/[[\]]/.test(legal.title)) throw new Error(`${W}: no [placeholders] in title`);

const t = (text, where) => md(text, `${W} → ${where}`);
const paras = (list, where) => list.map((p, i) => html`<p>${t(p, `${where}[${i}]`)}</p>`);

function body() {
  const { who, money, policies } = legal;
  return html`<section class="sec"><div class="wrap wrap-narrow">
<p class="eyebrow">${legal.eyebrow}</p>
<h1 class="disp">${legal.heading}</h1>
<p class="lede legal-lede">${legal.lede}</p>

<div class="g-body legal-body">
<h2 class="g-h2" id="who">${who.title}</h2>
<dl class="g-facts">${who.facts.map(([k, v], i) => html`<div><dt>${t(k, `who.facts[${i}]`)}</dt><dd>${t(v, `who.facts[${i}]`)}</dd></div>`)}</dl>
${paras(who.text, 'who.text')}

<h2 class="g-h2" id="money">${money.title}</h2>
<div class="g-note g-important legal-notice"><p class="g-note-label">Not tax-deductible</p><p>${t(money.notice, 'money.notice')}</p></div>
${paras(money.text, 'money.text')}

<h2 class="g-h2" id="policies">${policies.title}</h2>
<p>${t(policies.intro, 'policies.intro')}</p>
<ul class="g-cards legal-policies">${policies.items.map(([title, to, text], i) => html`<li><a href="${to}"><strong>${title}</strong><span>${md(text, `${W} → policies.items[${i}]`, false)}</span></a></li>`)}</ul>

<p class="small legal-updated">Last updated ${t(legal.updated, 'updated')}</p>
</div>
</div></section>`;
}

export const pages = [{
  path: '/legal/',
  render: (assets) => page({
    path: '/legal/',
    title: legal.title,
    description: legal.description,
    assets,
    body: body()
  })
}];
