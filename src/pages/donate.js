import { html, raw } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, donate, mail } from '../content.js';

const WAYS = [
  ['Monthly', 'A small amount every month smooths the camp’s budget more than one big gift.'],
  ['Gear', 'Rugs, lanterns, teaware and shade. Check the wishlist before the truck leaves.'],
  ['Storage and transport', 'A dry corner for winter, or space on a truck to Black Rock City.'],
  ['Skills', 'Welding, sewing, sound, solar, photography. Tell us what you’re good at.']
];

function giveForm() {
  const d = donate;
  const action = site.forms.donate;
  const target = action ? html` action="${action}" method="post"` : raw(' data-not-connected');
  const ladder = (freq) => html`<div class="pills amounts ladder-${freq}">${d.ladders[freq].map((n) => html`<label><input type="radio" name="amount_${freq}" value="${n}"${n === d.defaults[freq] ? raw(' checked') : ''}><span>$${n}</span></label>`)}</div>`;
  const json = JSON.stringify({ impact: d.impact, funds: d.funds }).replace(/</g, '\\u003c');
  return html`<form class="give" id="give" data-give${target} aria-labelledby="give-h">
<h2 class="h3" id="give-h">Make a gift</h2>
<fieldset>
<legend>How often</legend>
<div class="seg">
<label><input type="radio" name="frequency" value="once" id="freq-once" checked><span>One time</span></label>
<label><input type="radio" name="frequency" value="monthly" id="freq-monthly"><span>Monthly</span></label>
</div>
</fieldset>
<fieldset>
<legend>Amount</legend>
${ladder('once')}${ladder('monthly')}
<p class="impact" aria-live="polite" data-impact>${d.impact.once[String(d.defaults.once)]}</p>
<label class="other" for="give-other">Or another amount<input id="give-other" name="other" type="text" inputmode="decimal" autocomplete="off" placeholder="$"></label>
</fieldset>
<fieldset>
<legend>Where should it go?</legend>
<div class="pills funds">${d.funds.map(([id, label], i) => html`<label><input type="radio" name="fund" value="${id}"${i === 0 ? raw(' checked') : ''}><span>${label}</span></label>`)}</div>
</fieldset>
<div class="checks">
<label><input type="checkbox" name="cover_fees">Add ${d.feePercent} to cover the payment fees</label>
<label><input type="checkbox" name="thank_by_name">Thank me by name on this page</label>
</div>
<button type="submit" class="btn btn-acc btn-wide" data-give-submit>Donate $${d.defaults.once}</button>
<p class="give-summary" data-give-summary aria-live="polite">$${d.defaults.once} once, to ${d.funds[0][2]}.</p>
<p class="form-status" role="status" data-form-status></p>
<div class="give-fine">
<p>${d.checkout}</p>
<p>${d.tax}</p>
<p>Questions about giving? <a href="${mail('info')}">${site.email.info}</a></p>
</div>
<script type="application/json" id="give-data">${raw(json)}</script>
</form>`;
}

function body() {
  const d = donate;
  const f = d.focus;
  const fundPhrase = (id) => d.funds.find((x) => x[0] === id)[2];
  const giveBtn = (id, label, cls = 'btn btn-ghost') => html`<a class="${cls}" href="?fund=${id}#give" data-pick-fund="${id}">${label}</a>`;
  return html`
<section class="phero">
<div class="wrap split">
<div class="phero-copy">
<p class="eyebrow">Donate</p>
<h1 class="disp">Keep the kettle on.</h1>
<p class="lede">Everything we give in Black Rock City, every cup and every talk, is paid for by campers and friends like you. If you'd like to help us bring it back to the playa, we'd be eternally grateful.</p>
${picture('tea-tray', 'A bamboo gong fu tea tray with glass pitchers and celadon cups', { cls: 'rounded', eager: true, sizes: '(min-width: 900px) 40vw, 100vw' })}
<p class="body">A whole season of tea costs about ${d.seasonOfTea}. Every gift counts toward it.</p>
<dl class="proof">${d.proof.map(([n, label]) => html`<div><dt>${label}</dt><dd>${n}</dd></div>`)}</dl>
<a class="lnk" href="#where">See where the money goes</a>
</div>
${giveForm()}
</div>
</section>

<section class="sec sec-alt" aria-labelledby="focus-h">
<div class="wrap focus">
<div class="stack">
<p class="eyebrow">This year's focus</p>
<h2 class="disp" id="focus-h">${f.title}</h2>
<p class="lede">${f.text}</p>
<div class="row">${giveBtn(f.fund, `Give to ${fundPhrase(f.fund)}`, 'btn btn-acc')}</div>
</div>
<div class="card focus-figure">
<p class="big">${f.raised}</p>
<p class="body">raised of ${f.goal} · ${f.supporters} supporters</p>
<div class="progress on-bg" role="img" aria-label="${f.raised} raised of ${f.goal}"><span class="w-${Math.round(f.percent / 10) * 10}"></span></div>
<p class="small">Updated by hand, ${f.updated}</p>
</div>
</div>
</section>

<section class="sec" aria-labelledby="ways-h">
<div class="wrap">
<div class="sec-head"><h2 class="disp" id="ways-h">Other ways to give</h2></div>
<div class="ways">${WAYS.map(([h, t]) => html`<div><h3 class="h4">${h}</h3><p class="body">${t}</p></div>`)}</div>
<p class="body mt">Gear, storage or skills to offer? Write to <a href="${mail('info')}">${site.email.info}</a>.</p>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="wish-h">
<div class="wrap">
<div class="sec-head"><p class="eyebrow">Needs by working group</p><h2 class="disp" id="wish-h">Need, nice, dream.</h2>
<p class="lede">Each group's wishlist, with what it costs. Pick a group to give straight to it; funded items move to the thank-you list.</p></div>
<div class="table-wrap">
<table class="wish">
<caption class="sr-only">Wishlist by working group</caption>
<thead><tr><th scope="col">Group</th><th scope="col">Need</th><th scope="col">Nice to have</th><th scope="col">Dream</th><th scope="col"><span class="sr-only">Give</span></th></tr></thead>
<tbody>
${d.wishlist.map((w) => html`<tr><th scope="row">${w.group}</th>${['need', 'nice', 'dream'].map((k) => html`<td>${w[k][0]}<span>${w[k][1]}</span></td>`)}<td>${html`<a class="btn btn-ghost" href="?fund=${w.fund}#give" data-pick-fund="${w.fund}" aria-label="Give to ${w.group}">Give</a>`}</td></tr>`)}
</tbody>
</table>
</div>
</div>
</section>

<section class="sec" id="where" aria-labelledby="where-h">
<div class="wrap split-even">
<div class="stack">
<h2 class="disp" id="where-h">Where the money goes</h2>
<p class="eyebrow">${d.spending.year} · [to fill in]</p>
<ul class="spend" aria-label="Spending by category, ${d.spending.year}">${d.spending.categories.map(([k, v]) => html`<li><span>${k}</span><span class="bar" aria-hidden="true"><span></span></span><span>${v}</span></li>`)}</ul>
<p><a class="lnk" href="${mail('info')}">Ask for the full ${d.spending.year} budget</a></p>
</div>
<div class="stack">
<h2 class="disp">Thank you</h2>
<p class="lede">To everyone who kept the kettle on in ${d.spending.year}, and especially those happy to be named:</p>
<p class="body">${d.thanks}</p>
</div>
</div>
</section>`;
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
