import { html, raw } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, donate, legal, mail } from '../content.js';
import { md } from './guide.js';
import { disclosure, dollars } from '../lib/giving.js';
import { isTbd, unfilled } from '../lib/tbd.js';

const HERE = '/donate/index.html';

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
  const json = JSON.stringify({ impact: d.impact, fee: d.fee, limits: d.limits, email: site.email.info }).replace(/</g, '\\u003c');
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
<p class="give-summary" data-give-summary aria-live="polite">$${d.defaults.once} once.</p>
</div>
${disclosurePara()}
${action && html`<div class="give-fine">
<p class="give-lock">${LOCK}<span>${d.checkout}</span></p>
</div>`}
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

// "$4,000 to $5,000", from whole dollars.
const range = (low, high) => `${dollars(low * 100)} to ${dollars(high * 100)}`;

// What this round is for: an amount for each goal, then the total and how camp
// decides. Gifts go into one fund, so there is one bar, for the total, and only
// once donate.json has a figure for what has come in.
function goals() {
  const g = donate.goals;
  const sum = (key) => g.items.reduce((total, item) => total + item[key], 0);
  const low = sum('low');
  const figures = !unfilled(HERE, g.raised);
  const updated = !unfilled(HERE, g.updated);
  const share = figures ? Math.min(100, Math.round((Number(g.raised.replace(/[^0-9.]/g, '')) / low) * 10) * 10) : 0;
  return html`<section class="sec give-goals" id="goals" aria-labelledby="goals-h">
<div class="wrap">
<h2 class="disp" id="goals-h">${g.title}</h2>
<ul class="goals">${g.items.map((item) => html`<li><h3 class="h4">${item.name}</h3><p class="goal-amount">${range(item.low, item.high)}</p><p class="body">${item.text}</p></li>`)}</ul>
<div class="goals-total on-color">
<div class="goals-sum">
<p>All three together</p>
<p class="big">${range(low, sum('high'))}</p>
${figures && html`<div class="progress" role="img" aria-label="${g.raised} raised of ${dollars(low * 100)}"><span class="w-${share}"></span></div>
<p>${g.raised} raised of the first ${dollars(low * 100)}${updated && `, as of ${g.updated}`}</p>`}
</div>
<div class="goals-decide">
<h3 class="h4">${g.decide.title}</h3>
<p>${g.decide.text}</p>
<a class="btn btn-ink" href="#give">${g.decide.button}</a>
</div>
</div>
</div>
</section>`;
}

function ways() {
  const list = [
    [html`<a class="lnk" href="#freq-monthly" data-pick-monthly>Monthly</a>`, 'A small amount every month smooths the camp’s budget more than one big gift.'],
    ['Gear', 'Rugs, lanterns, teaware and shade.'],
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
  return html`
<section class="phero give-hero">
<div class="wrap give-split">
<div class="give-intro">
<h1 class="disp">Keep the kettle on.</h1>
<p class="lede">Campers and friends like you pay for every cup and every talk we give in Black Rock City. This year we’re also raising money for three things that will make camp better for years: our own Teahouse gear, a better shower, and solar and gear upgrades.</p>
</div>
${giveForm()}
${extras()}
</div>
</section>
${goals()}
${where()}
${ways()}
${thanks()}

<aside class="give-bar" aria-label="Your gift" data-give-bar hidden>
<p data-give-bar-summary>$${d.defaults.once} once.</p>
<a class="btn btn-acc" href="#give" data-give-bar-link>Donate $${d.defaults.once}</a>
</aside>`;
}

export const pages = [{
  path: '/donate/',
  render: (assets) => page({
    path: '/donate/',
    title: 'Donate',
    description: 'Give to Camp Soft Landing. This year we’re raising money for our own Teahouse gear, a better shower, and solar and gear upgrades.',
    current: 'donate',
    image: 'tea-tray',
    assets,
    body: body()
  })
}];
