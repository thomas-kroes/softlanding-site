import { html, raw } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, donate, legal, mail } from '../content.js';
import { md } from './guide.js';
import { disclosure, dollars } from '../lib/giving.js';

const WAYS = [
  ['Monthly', 'A small amount every month smooths the camp’s budget more than one big gift.'],
  ['Gear', 'Rugs, lanterns, teaware and shade. Check the wishlist before the truck leaves.'],
  ['Storage and transport', 'A dry corner for winter, or space on a truck to Black Rock City.'],
  ['Skills', 'Welding, sewing, sound, solar, photography. Tell us what you’re good at.']
];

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
<p class="impact" data-impact>${d.impact.once[String(d.defaults.once)]}</p>
</fieldset>
<div class="other">
<label for="give-other">Or another amount</label>
<input id="give-other" name="other" type="text" inputmode="decimal" autocomplete="off" placeholder="$">
<p class="other-msg" id="give-other-msg" data-other-msg hidden>Enter an amount in numbers, ${range}.</p>
</div>
<fieldset>
<legend>Where should it go?</legend>
<div class="pills funds">${d.funds.map(([id, label], i) => html`<label><input type="radio" name="fund" value="${id}"${i === 0 ? raw(' checked') : ''}><span>${label}</span></label>`)}</div>
</fieldset>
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

// One bar split by category. The shares come from donate.json; until they are
// real numbers every category gets an equal slice, so the bar claims nothing.
// SVG attributes carry the widths, since the security policy blocks inline styles.
function spendBar(categories, year) {
  const nums = categories.map(([, v]) => parseFloat(String(v).replace(/[^0-9.]/g, '')));
  const known = nums.every((n) => n > 0);
  const weights = known ? nums : categories.map(() => 1);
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
  const label = known
    ? `Spending by category, ${year}: ${categories.map(([k, v]) => `${k} ${v}`).join(', ')}.`
    : `Spending by category, ${year}. Figures to come.`;
  return html`<div class="spend-bar" role="img" aria-label="${label}"><svg viewBox="0 0 100 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">${raw(rects.join(''))}</svg></div>`;
}

function body() {
  const d = donate;
  const f = d.focus;
  const year = d.spending.year;
  const giveLink = (id, label, cls = 'btn btn-ghost', extra = '') => html`<a class="${cls}" href="?fund=${id}#give" data-pick-fund="${id}"${extra}>${label}</a>`;
  return html`
<section class="phero give-hero">
<div class="wrap give-split">
<div class="give-intro">
<p class="eyebrow">Donate</p>
<h1 class="disp">Keep the kettle on.</h1>
<p class="lede">Everything we give in Black Rock City, every cup and every talk, is paid for by campers and friends like you. If you'd like to help us bring it back to the playa, we'd be eternally grateful.</p>
</div>
${giveForm()}
<div class="give-extras">
<div class="season-row">${picture('tea-tray', 'A bamboo gong fu tea tray with glass pitchers and celadon cups', { cls: 'thumb-round', sizes: '120px' })}<p class="body">A whole season of tea costs about ${d.seasonOfTea}. Every gift counts toward it.</p></div>
<div class="proof-row">
<dl class="proof">${d.proof.map(([n, label]) => html`<div><dt>${label}</dt><dd>${n}</dd></div>`)}</dl>
<a class="lnk" href="#where">See where the money goes</a>
</div>
</div>
</div>
</section>

<section class="give-focus" aria-labelledby="focus-h">
<div class="wrap">
<div class="focus-panel">
<div class="focus-copy">
<p class="eyebrow">This year's focus</p>
<h2 class="disp" id="focus-h">${f.title}</h2>
<p>${f.text}</p>
<div class="row">${giveLink(f.fund, f.button, 'btn btn-ink')}</div>
</div>
<div class="focus-figure">
<p class="big">${f.raised}</p>
<p>raised of ${f.goal} · ${f.supporters} supporters</p>
<div class="progress" role="img" aria-label="${f.raised} raised of ${f.goal}"><span class="w-${Math.round(f.percent / 10) * 10}"></span></div>
<p class="focus-updated">Updated by hand, ${f.updated}</p>
</div>
</div>
</div>
</section>

<section class="sec give-ways" aria-labelledby="ways-h">
<div class="wrap">
<div class="sec-head"><h2 class="disp" id="ways-h">Other ways to give</h2></div>
<ul class="ways">${WAYS.map(([h, t]) => html`<li class="card"><h3 class="h3">${h}</h3><p class="body">${t}</p></li>`)}</ul>
<p class="body mt">Gear, storage or skills to offer? Write to <a href="${mail('info')}">${site.email.info}</a>.</p>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="wish-h">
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
${d.wishlist.map((w) => html`<tr><th scope="row">${w.group}</th>${WISH_COLS.map(([k]) => html`<td>${w[k][0]}<span class="cost">${w[k][1]}</span></td>`)}<td class="give-cell">${giveLink(w.fund, 'Give', 'btn btn-ghost', html` aria-label="Give to ${w.group}"`)}</td></tr>`)}
</tbody>
</table>
</div>
<div class="faq wish-acc">
${d.wishlist.map((w, i) => html`<details${i === 0 ? raw(' open') : ''}><summary>${w.group}</summary><p>${WISH_COLS.map(([k, label], j) => html`${j ? raw('<br>') : ''}<strong>${label}:</strong> ${w[k][0]}, ${w[k][1]}`)}</p>${giveLink(w.fund, `Give to ${w.group}`)}</details>`)}
</div>
</div>
</section>

<section class="sec" id="where" aria-labelledby="where-h">
<div class="wrap where-grid">
<div class="card spend-card">
<div class="spend-head"><h2 class="h3" id="where-h">Where the money goes</h2><p class="body">${year} · [to fill in]</p></div>
${spendBar(d.spending.categories, year)}
<ul class="spend-key">${d.spending.categories.map(([k, v], i) => html`<li><span class="swatch s${i + 1}" aria-hidden="true"></span><span>${k} · ${v}</span></li>`)}</ul>
<a class="lnk" href="${mail('info')}">Ask for the full ${year} budget</a>
</div>
<div class="card thanks-card">
<h2 class="h3">Thank you</h2>
<p class="body">To everyone who kept the kettle on in ${year}, and especially those happy to be named:</p>
<p class="serif thanks-names">${d.thanks}</p>
</div>
</div>
</section>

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
