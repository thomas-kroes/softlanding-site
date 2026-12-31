import { html, raw } from '../lib/html.js';
import { campScene, lanternRows } from '../lib/camp-scene.js';
import { page } from '../layout.js';
import { site, donate, legal, mail } from '../content.js';
import { md } from './guide.js';
import { disclosure, dollars } from '../lib/giving.js';
import { isTbd, unfilled } from '../lib/tbd.js';
import { typedDollars } from '../lib/raised.js';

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
  // On Stripe's sandbox key, say that no money moves (forms.donateIsTest).
  const notice = !action && html`<p class="give-notice"><span class="give-notice-nojs">Online giving isn’t switched on yet. To give now, write to <a href="${mail('info')}">${site.email.info}</a> and we’ll send you the details.</span><span class="give-notice-js">Online giving isn’t switched on yet. Pressing Donate opens an email to <a href="${mail('info')}">${site.email.info}</a> with your choices filled in.</span></p>`;
  const testing = action && site.forms.donateIsTest && html`<p class="give-notice"><span>We’re still testing this page. No card is charged and no real gift is made. To give now, write to <a href="${mail('info')}">${site.email.info}</a>.</span></p>`;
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
${notice}${testing}
<button type="submit" class="btn btn-acc btn-wide" data-give-submit>Donate $${d.defaults.once}</button>
<p class="give-summary" data-give-summary aria-live="polite">$${d.defaults.once} once.</p>
</div>
${disclosurePara()}
${manage()}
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

// Where someone who already gives monthly stops: Stripe's own page, whose
// address is in site.json → donorPortal. Always shown, so nobody has to start a
// gift to find it.
function manage() {
  const portal = site.donorPortal;
  const text = /^https:\/\//.test(portal) ? donate.manage.replace('{portal}', portal) : donate.manageNoPortal;
  return html`<p class="give-manage">${md(text, 'src/content/donate.json → manage')}</p>`;
}

// "$4,000 to $5,000", from whole dollars.
const range = (low, high) => `${dollars(low * 100)} to ${dollars(high * 100)}`;

// The total as a string of lanterns over camp, one for every $1,000. Gifts go
// into one fund, so the lanterns count the total. site.js asks /api/raised for it
// and lights them. What is written here is what stands without that: the figure
// typed in donate.json → goals.raised, or just the goal.
const LANTERN = 1000;
function progress() {
  const g = donate.goals;
  const sum = (key) => g.items.reduce((total, item) => total + item[key], 0);
  const [low, high] = [sum('low'), sum('high')];
  const known = !unfilled(HERE, g.raised);
  const updated = !unfilled(HERE, g.updated);
  const raised = typedDollars(g.raised);
  const at = (n) => ({ [n / LANTERN]: dollars(n * 100) });
  const lanterns = { count: Math.ceil(high / LANTERN), lit: Math.floor(raised / LANTERN), marks: { ...at(low / 2), ...at(low), ...at(high) } };
  return html`<div class="give-camp" data-raised data-lantern="${LANTERN}">
<p class="raised"><span data-raised-text data-need="${range(low, high)}">${known
    ? html`<strong>${g.raised} raised</strong> of the ${range(low, high)} we need${updated && `, as of ${g.updated}`}.`
    : html`<strong>Our goal: ${range(low, high)}.</strong>`}</span> ${g.lanterns}</p>
${lanternRows(lanterns)}
${campScene(lanterns)}
</div>`;
}

// What this round is for, on the ground under the drawing: an amount and a few
// lines for each goal, in the order they stand in the picture.
function goals() {
  const g = donate.goals;
  const proof = donate.proof.filter(([n]) => !unfilled(HERE, n));
  return html`<div class="give-goals" id="goals">
<h2 class="disp h2-panel">${g.title}</h2>
<ul class="goals">${g.items.map((item) => html`<li>
<h3 class="serif goal-name">${item.name}</h3>
<p class="goal-amount">${range(item.low, item.high)}</p>
<p>${item.text}</p>
</li>`)}</ul>
${proof.length > 0 && html`<dl class="proof">${proof.map(([n, label]) => html`<div><dt>${label}</dt><dd>${n}</dd></div>`)}</dl>`}
</div>`;
}

// Under the form beside the goals; after the goals where there is one column.
function fund() {
  const { title, text } = donate.goals.decide;
  return html`<p class="goals-fund"><strong>${title}</strong> ${text}</p>`;
}

// Names of supporters, once there are any.
function thanks() {
  const d = donate;
  if (unfilled(HERE, d.thanks)) return '';
  return html`<section class="sec-tight" aria-labelledby="thanks-h">
<div class="wrap">
<div class="card thanks-card">
<h2 class="disp h2-panel" id="thanks-h">Thank you</h2>
<p class="body">To everyone who kept the kettle on in ${d.thanksYear}, and especially those happy to be named:</p>
<p class="serif thanks-names">${d.thanks}</p>
</div>
</div>
</section>`;
}

function body() {
  const d = donate;
  return html`
<section class="hero give-hero">
<div class="wrap give-split">
<div class="give-intro">
<h1 class="disp">Keep the kettle on.</h1>
<p class="lede">Every cup we pour in Black Rock City is a gift, and campers and friends like you pay for it. This year we’re also raising money for three things that will make camp better for years.</p>
</div>
${progress()}
<div class="give-side">
${giveForm()}
${fund()}
</div>
${goals()}
</div>
</section>
${thanks()}

<aside class="give-bar" aria-label="Your gift" data-give-bar hidden>
<p data-give-bar-summary>$${d.defaults.once} once.</p>
<a class="btn btn-acc" href="#give" data-give-bar-link>Donate $${d.defaults.once}</a>
</aside>`;
}

// What a shared link to the donate page says. The pages a donor lands on after
// giving share the same, so passing one on brings people here.
export const DONATE_SHARE = {
  path: '/donate/',
  title: 'Donate to Camp Soft Landing',
  description: 'This year we’re raising money for our own Teahouse gear, a better shower, and solar and gear upgrades.'
};

export const pages = [{
  path: '/donate/',
  render: (assets) => page({
    path: '/donate/',
    over: true,
    title: 'Donate',
    description: 'Give to Camp Soft Landing. This year we’re raising money for our own Teahouse gear, a better shower, and solar and gear upgrades.',
    current: 'donate',
    card: 'donate',
    share: DONATE_SHARE,
    assets,
    body: body()
  })
}];
