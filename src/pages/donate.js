import { html, raw } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, donate, legal, mail } from '../content.js';
import { md } from './guide.js';
import { disclosure, dollars } from '../lib/giving.js';
import { isTbd, filled, unfilled } from '../lib/tbd.js';

const HERE = '/donate/index.html';

const WISH_COLS = [['need', 'Need'], ['nice', 'Nice to have'], ['dream', 'Dream']];

const LOCK = raw('<svg class="ic" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="4" y="9" width="12" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>');

function giveForm() {
  const d = donate;
  // forms.donate is /api/donate, the Pages Function in functions/, which
  // sends the donor on to Stripe. Empty, the form falls back to email.
  const action = site.forms.donate;
  const range = `${dollars(d.limits.min * 100)} to ${dollars(d.limits.max * 100)}`;
  const target = action ? html` action="${action}" method="post"` : raw(' data-not-connected');
  // Until checkout is connected, say so before anyone presses Donate. With
  // JavaScript the button opens an email with the gift filled in (site.js
  // swaps the two sentences); without it, the address is right there.
  const notice = !action && html`<p class="give-notice"><span class="give-notice-nojs">Online giving isn’t switched on yet. To give now, write to <a href="${mail('info')}">${site.email.info}</a> and we’ll send you the details.</span><span class="give-notice-js">Online giving isn’t switched on yet. Pressing Donate opens an email to <a href="${mail('info')}">${site.email.info}</a> with your choices filled in.</span></p>`;
  const firstImpact = d.impact.once[String(d.defaults.once)];
  const ladder = (freq) => html`<div class="pills amounts ladder-${freq}">${d.ladders[freq].map((n) => html`<label><input type="radio" name="amount_${freq}" value="${n}"${n === d.defaults[freq] ? raw(' class="dflt" checked') : ''}><span>$${n}</span></label>`)}</div>`;
  const json = JSON.stringify({ impact: d.impact, funds: d.funds, fee: d.fee, limits: d.limits, email: site.email.info }).replace(/</g, '\\u003c');
  return html`<form class="give" id="give" data-give${target} aria-labelledby="give-h">
<h2 class="sr-only" id="give-h">Make a gift</h2>
<fieldset>
<legend class="sr-only">How often</legend>
<div class="seg">
<label><input type="radio" name="frequency" value="once" id="freq-once" checked><span>One time</span></label>
<label><input type="radio" name="frequency" value="monthly" id="freq-monthly"><span>Monthly</span></label>
</div>
</fieldset>
<fieldset>
<legend class="sr-only">Amount</legend>
${ladder('once')}${ladder('monthly')}
<p class="impact" data-impact>${isTbd(firstImpact) ? '' : firstImpact}</p>
</fieldset>
<div class="other">
<label for="give-other">Or another amount</label>
<input id="give-other" name="other" type="text" inputmode="decimal" autocomplete="off" placeholder="$">
<p class="other-msg" id="give-other-msg" data-other-msg hidden>Enter an amount in numbers, ${range}.</p>
</div>
<details class="give-fund" data-give-fund>
<summary>Give to something specific</summary>
<fieldset>
<legend class="sr-only">Where should it go?</legend>
<div class="pills funds">${d.funds.map(([id, label], i) => html`<label><input type="radio" name="fund" value="${id}"${i === 0 ? raw(' checked') : ''}><span>${label}</span></label>`)}</div>
</fieldset>
</details>
<div class="checks">
<label><input type="checkbox" name="cover_fees"><span>${d.coverFee.replace('{fee}', d.fee.label)}</span></label>
<label><input type="checkbox" name="thank_by_name"><span>Thank me by name on this page</span></label>
<div class="thank-name">
<label for="give-thank-name">${d.thankName}</label>
<input id="give-thank-name" name="thank_name" type="text" maxlength="80" autocomplete="name">
</div>
</div>
<p class="monthly-note">${d.monthlyNote}</p>
<div class="give-go">
${notice}
<button type="submit" class="btn btn-acc btn-wide" data-give-submit>Donate $${d.defaults.once}</button>
<p class="give-summary" data-give-summary aria-live="polite">$${d.defaults.once} once, to ${d.funds[0][2]}.</p>
</div>
${disclosurePara()}
<div class="give-fine">
<p class="give-lock">${LOCK}<span>${d.checkout}</span></p>
</div>
<input type="hidden" name="nonce" value="" data-give-nonce>
<script type="application/json" id="give-data">${raw(json)}</script>
</form>`;
}

// The disclosure the law asks for wherever we ask for money (Nevada NRS
// 82A.200, IRC 6113): its own paragraph, in body-size type, right under the
// button. The not-deductible sentence leads, as IRS Notice 88-120 asks. The
// wording and the name come from legal.json, shared with /legal/; the purpose
// from donate.json. Stripe's page repeats it (src/lib/giving.js).
function disclosurePara() {
  const x = disclosure(legal, donate);
  return html`<p class="give-disclosure">${md(x.notice, 'src/content/legal.json → money.notice')} ${x.name} is a ${x.kind} organization registered in ${x.place}. ${x.purpose} Questions: <a href="${mail('info')}">${site.email.info}</a>. <a href="/legal/">Who we are, on paper</a>.</p>`;
}

// One bar split by category, shown only once every share in donate.json is a
// real number. SVG attributes carry the widths, since the security policy
// blocks inline styles.
function spendBar(categories, year) {
  const weights = categories.map(([, v]) => parseFloat(String(v).replace(/[^0-9.]/g, '')));
  const total = weights.reduce((a, b) => a + b, 0);
  const gap = 0.5;
  let x = 0;
  const rects = weights.map((w, i) => {
    const width = (w / total) * 100;
    const drawn = Math.max(0, width - (i < weights.length - 1 ? gap : 0));
    const rect = `<rect class="s${i + 1}" x="${x.toFixed(2)}" y="0" width="${drawn.toFixed(2)}" height="1"/>`;
    x += width;
    return rect;
  });
  const label = `Spending by category, ${year}: ${categories.map(([k, v]) => `${k} ${v}`).join(', ')}.`;
  return html`<div class="spend-bar" role="img" aria-label="${label}"><svg viewBox="0 0 100 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">${raw(rects.join(''))}</svg></div>`;
}

const giveLink = (id, label, cls = 'btn btn-ghost', extra = '') => html`<a class="${cls}" href="?fund=${id}#give" data-pick-fund="${id}"${extra}>${label}</a>`;

// Three things that are true whatever the year's figures turn out to be. The
// figures join them once donate.json → proof has real numbers.
function extras() {
  const d = donate;
  const proof = d.proof.filter(([n]) => !unfilled(HERE, n));
  return html`<div class="give-extras">
${picture('tea-pour', 'Hands pouring tea into blue and white cups beside jars of loose-leaf tea', { cls: 'give-photo', eager: true, sizes: '(min-width: 901px) 620px, 100vw' })}
<ul class="give-facts">
<li>Always free to whoever walks in.</li>
<li>Everyone in camp takes shifts to run it.</li>
<li>A whole season of tea costs about ${d.seasonOfTea}.</li>
</ul>
${proof.length > 0 && html`<div class="proof-row">
<dl class="proof">${proof.map(([n, label]) => html`<div><dt>${label}</dt><dd>${n}</dd></div>`)}</dl>
<a class="lnk" href="#where">See where the money goes</a>
</div>`}
</div>`;
}

// Where the money goes: the categories, and the bar once their shares are in.
function where() {
  const { year, categories, total } = donate.spending;
  const known = !unfilled(HERE, ...categories.map(([, v]) => v));
  const hasTotal = !unfilled(HERE, total);
  return html`<section class="sec sec-alt" id="where" aria-labelledby="where-h">
<div class="wrap where-grid">
<div class="where-head">
<h2 class="disp" id="where-h">Where the money goes</h2>
${hasTotal && html`<p class="body">${year} · ${total}</p>`}
<a class="lnk" href="${mail('info')}">Ask for the full ${year} budget</a>
</div>
<div class="where-body">
${known && spendBar(categories, year)}
<ul class="spend-list">${categories.map(([k, v], i) => html`<li>${known ? html`<span class="swatch s${i + 1}" aria-hidden="true"></span><span>${k}</span><span class="spend-share">${v}</span>` : html`<span>${k}</span>`}</li>`)}</ul>
</div>
</div>
</section>`;
}

// This year's focus. Until there are figures to show, it is the words alone.
function focus() {
  const f = donate.focus;
  const figures = !unfilled(HERE, f.raised, f.goal);
  const text = unfilled(HERE, f.text) ? filled(f.text) : f.text;
  const supporters = !unfilled(HERE, f.supporters);
  const updated = !unfilled(HERE, f.updated);
  return html`<section class="sec give-focus" aria-labelledby="focus-h">
<div class="wrap">
<div class="focus-panel on-color${figures ? '' : ' is-copy'}">
<div class="focus-copy">
<p class="eyebrow">This year's focus</p>
<h2 class="disp h2-panel" id="focus-h">${f.title}</h2>
<p>${text}</p>
</div>
<div class="focus-act">${giveLink(f.fund, f.button, 'btn btn-ink')}</div>
${figures && html`<div class="focus-figure">
<p class="big">${f.raised}</p>
<p>raised of ${f.goal}${supporters && ` · ${f.supporters} supporters`}</p>
<div class="progress" role="img" aria-label="${f.raised} raised of ${f.goal}"><span class="w-${Math.round(f.percent / 10) * 10}"></span></div>
${updated && html`<p class="focus-updated">Updated by hand, ${f.updated}</p>`}
</div>`}
</div>
</div>
</section>`;
}

// The wishlist shows the groups that have a real need, once at least three do.
function wishlist() {
  const real = (w) => !unfilled(HERE, ...w.need);
  const groups = donate.wishlist.filter(real);
  for (const w of donate.wishlist) unfilled(HERE, ...w.nice, ...w.dream);
  return groups.length >= 3 ? groups : [];
}

// One cell's words, without whatever isn't filled in yet.
const wish = (cell) => cell.filter((x) => !isTbd(x));

function ways(hasWishlist) {
  const list = [
    [html`<a class="lnk" href="#freq-monthly" data-pick-monthly>Monthly</a>`, 'A small amount every month smooths the camp’s budget more than one big gift.'],
    ['Gear', hasWishlist ? 'Rugs, lanterns, teaware and shade. Check the wishlist before the truck leaves.' : 'Rugs, lanterns, teaware and shade.'],
    ['Storage and transport', 'A dry corner for winter, or space on a truck to Black Rock City.'],
    ['Skills', 'Welding, sewing, sound, solar, photography. Tell us what you’re good at.']
  ];
  return html`<section class="sec give-ways" aria-labelledby="ways-h">
<div class="wrap ways-grid">
<div>
<h2 class="disp" id="ways-h">Other ways to give</h2>
<p class="body mt">Gear, storage or skills to offer? Write to <a href="${mail('info')}">${site.email.info}</a>.</p>
</div>
<ul class="ways">${list.map(([h, t]) => html`<li><h3 class="h4">${h}</h3><p class="body">${t}</p></li>`)}</ul>
</div>
</section>`;
}

function wishSection(groups) {
  return html`<section class="sec sec-alt" aria-labelledby="wish-h">
<div class="wrap">
<div class="wish-head">
<div class="wish-title"><p class="eyebrow">Needs by working group</p><h2 class="disp" id="wish-h">Need, nice, dream.</h2></div>
<p class="body">Each group's wishlist, with what it costs. Pick a group to give straight to it; funded items move to the thank-you list.</p>
</div>
<div class="table-wrap">
<table class="wish">
<caption class="sr-only">Wishlist by working group</caption>
<thead><tr><th scope="col">Group</th>${WISH_COLS.map(([k, label]) => html`<th scope="col" class="col-${k}">${label}</th>`)}<th scope="col"><span class="sr-only">Give</span></th></tr></thead>
<tbody>
${groups.map((w) => html`<tr><th scope="row">${w.group}</th>${WISH_COLS.map(([k]) => html`<td>${wish(w[k]).map((x, i) => (i ? html`<span class="wish-cost">${x}</span>` : x))}</td>`)}<td class="give-cell">${giveLink(w.fund, 'Give', 'btn btn-ghost', html` aria-label="Give to ${w.group}"`)}</td></tr>`)}
</tbody>
</table>
</div>
<div class="faq wish-acc">
${groups.map((w, i) => html`<details${i === 0 ? raw(' open') : ''}><summary>${w.group}</summary><p>${WISH_COLS.filter(([k]) => wish(w[k]).length).map(([k, label], j) => html`${j ? raw('<br>') : ''}<strong>${label}:</strong> ${wish(w[k]).join(', ')}`)}</p>${giveLink(w.fund, `Give to ${w.group}`)}</details>`)}
</div>
</div>
</section>`;
}

// Names of supporters, once there are any.
function thanks() {
  const d = donate;
  if (unfilled(HERE, d.thanks)) return '';
  return html`<section class="sec-tight" aria-labelledby="thanks-h">
<div class="wrap">
<div class="card thanks-card">
<h2 class="disp h2-panel" id="thanks-h">Thank you</h2>
<p class="body">To everyone who kept the kettle on in ${d.spending.year}, and especially those happy to be named:</p>
<p class="serif thanks-names">${d.thanks}</p>
</div>
</div>
</section>`;
}

function body() {
  const d = donate;
  const groups = wishlist();
  return html`
<section class="phero give-hero">
<div class="wrap give-split">
<div class="give-intro">
<h1 class="disp">Keep the kettle on.</h1>
<p class="lede">Everything we give in Black Rock City, every cup and every talk, is paid for by campers and friends like you. If you'd like to help us bring it back to the playa, we'd be eternally grateful.</p>
</div>
${giveForm()}
${extras()}
</div>
</section>
${where()}
${focus()}
${ways(groups.length > 0)}
${groups.length > 0 && wishSection(groups)}
${thanks()}

<aside class="give-bar" aria-label="Your gift" data-give-bar hidden>
<p data-give-bar-summary>$${d.defaults.once} once, to ${d.funds[0][2]}.</p>
<a class="btn btn-acc" href="#give" data-give-bar-link>Donate $${d.defaults.once}</a>
</aside>`;
}

export const pages = [{
  path: '/donate/',
  render: (assets) => page({
    path: '/donate/',
    title: 'Donate',
    description: 'Give to Camp Soft Landing. Every cup of tea and every talk at Burning Man is paid for by campers and friends. This year’s focus is a new camp shower.',
    current: 'donate',
    image: 'tea-tray',
    assets,
    body: body()
  })
}];
