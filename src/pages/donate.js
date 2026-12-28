import { html, raw } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { campScene, lanternStrings } from '../lib/camp-scene.js';
import { page } from '../layout.js';
import { site, donate, legal, mail } from '../content.js';
import { md } from './guide.js';
import { disclosure, dollars } from '../lib/giving.js';
import { isTbd, unfilled } from '../lib/tbd.js';

const HERE = '/donate/index.html';

// Line icons on a 24px grid, the same weight as the rest of the site.
const icon = (paths) => raw(`<svg class="give-ic" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`);
const ICON = {
  cup: icon('<path d="M4 10h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 11h1.5a2.5 2.5 0 0 1 0 5H17M8.5 3c-1.3 1.8 1.3 2.6 0 4.4M12.5 3c-1.3 1.8 1.3 2.6 0 4.4"/>'),
  hands: icon('<circle cx="8" cy="7.5" r="3"/><circle cx="16.5" cy="8.5" r="2.5"/><path d="M2.5 19.5c.4-4 2.4-6 5.5-6s5.1 2 5.5 6M15 13.7c3.3-.700 5.9 1.3 6.5 5"/>'),
  leaf: icon('<path d="M5 19C4 10 9 4 20 4c0 11-5 16-13 14.5M5 20c2-5 5-8 9-10"/>'),
  drop: icon('<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9.5 14.5a2.8 2.8 0 0 0 2.5 2.5"/>'),
  flame: icon('<path d="M12 3c1 4 6 6 6 11.5a6 6 0 0 1-12 0c0-2.5 1.5-4 2.5-5.5.5 1.5 1 2 2 2.5C10.5 8.5 10.5 6 12 3z"/>'),
  box: icon('<path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>'),
  screen: icon('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M3 9h18M9 21h6"/>'),
  card: icon('<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.5h18M7 15h4"/>'),
  moon: icon('<path d="M15.5 3.5a9 9 0 1 0 5.3 12.7A7.5 7.5 0 0 1 15.5 3.5z"/>'),
  lantern: icon('<path d="M9.5 3h5M12 3v2.5M7 9.5c0-2.5 2-4 5-4s5 1.5 5 4v6c0 2.5-2 4-5 4s-5-1.5-5-4zM7 12.5h10M9.5 21.5h5"/>'),
  truck: icon('<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3.5 3.5v3h-7.5"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>'),
  tool: icon('<path d="M14.5 6.5a4.5 4.5 0 0 1 5.5-3l-2.7 2.7.5 2 2 .5L22 6.5a4.5 4.5 0 0 1-6.3 5L7 20.2a2.2 2.2 0 0 1-3.2-3.2l8.7-8.7"/>')
};
const SPEND_ICONS = { Tea: 'leaf', Water: 'drop', Fuel: 'flame', 'Gear storage': 'box', Website: 'screen', 'Payment fees': 'card' };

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

// Three things that are true whatever the year's figures turn out to be, on the
// photo beside the form. The figures join them once donate.json → proof has
// real numbers.
function extras() {
  const d = donate;
  const proof = d.proof.filter(([n]) => !unfilled(HERE, n));
  return html`<div class="give-extras">
<ul class="give-facts">
<li>${ICON.cup}Always free to whoever walks in.</li>
<li>${ICON.hands}Everyone in camp takes shifts to run it.</li>
<li>${ICON.leaf}A whole season of tea costs about ${d.seasonOfTea}.</li>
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
<ul class="spend-list">${categories.map(([k, v], i) => html`<li>${known ? html`<span class="swatch s${i + 1}" aria-hidden="true"></span><span>${k}</span><span class="spend-share">${v}</span>` : html`${ICON[SPEND_ICONS[k]]}<span>${k}</span>`}</li>`)}</ul>
</div>
</div>
</section>`;
}

// "$4,000 to $5,000", from whole dollars.
const range = (low, high) => `${dollars(low * 100)} to ${dollars(high * 100)}`;

// What this round is for: a picture and an amount for each goal, then the total
// as a string of lanterns, one for every $1,000. Gifts go into one fund, so the
// lanterns count the total. They light up once donate.json → goals.raised has a
// figure.
const LANTERN = 1000;
function goals() {
  const g = donate.goals;
  const sum = (key) => g.items.reduce((total, item) => total + item[key], 0);
  const [low, high] = [sum('low'), sum('high')];
  const figures = !unfilled(HERE, g.raised);
  const updated = !unfilled(HERE, g.updated);
  const raised = figures ? Number(g.raised.replace(/[^0-9.]/g, '')) : 0;
  const at = (n) => ({ [n / LANTERN]: dollars(n * 100) });
  return html`<section class="sec give-goals" id="goals" aria-labelledby="goals-h">
<div class="wrap">
<div class="goals-head">
<h2 class="disp" id="goals-h">${g.title}</h2>
<p class="lede">${g.intro}</p>
</div>
<ul class="goals">${g.items.map((item) => html`<li>
${campScene(item.scene)}
<div class="goal-copy">
<h3 class="serif goal-name">${item.name}</h3>
<p class="goal-amount">${range(item.low, item.high)}</p>
<p class="body">${item.text}</p>
</div>
</li>`)}</ul>
</div>
<div class="wrap">
<div class="night">
<div class="night-copy">
<h3 class="disp h2-panel">${g.lanterns}</h3>
<p>All three goals together come to ${range(low, high)}.${figures && ` So far we’ve raised ${g.raised}${updated ? `, as of ${g.updated}` : ''}.`}</p>
</div>
<div class="strings">${lanternStrings({ count: Math.ceil(high / LANTERN), lit: Math.floor(raised / LANTERN), marks: { ...at(low), ...at(high) } })}</div>
<div class="night-foot">
<p><strong>${g.decide.title}</strong> ${g.decide.text}</p>
<a class="btn btn-acc btn-lg" href="#give">${g.decide.button}</a>
</div>
</div>
</div>
</section>`;
}

function ways() {
  const list = [
    [html`<a class="lnk" href="#freq-monthly" data-pick-monthly>Monthly</a>`, 'moon', 'A small amount every month smooths the camp’s budget more than one big gift.'],
    ['Gear', 'lantern', 'Rugs, lanterns, teaware and shade.'],
    ['Storage and transport', 'truck', 'A dry corner for winter, or space on a truck to Black Rock City.'],
    ['Skills', 'tool', 'Welding, sewing, sound, solar, photography. Tell us what you’re good at.']
  ];
  return html`<section class="sec give-ways" aria-labelledby="ways-h">
<div class="wrap ways-grid">
<div>
<h2 class="disp" id="ways-h">Other ways to give</h2>
<p class="body mt">Gear, storage or skills to offer? Write to <a href="${mail('info')}">${site.email.info}</a>.</p>
</div>
<ul class="ways">${list.map(([h, i, t]) => html`<li>${ICON[i]}<h3 class="h4">${h}</h3><p class="body">${t}</p></li>`)}</ul>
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
<section class="hero give-hero">
${picture('tea-pour', 'Hands pouring tea into blue and white cups beside jars of loose-leaf tea', { cls: 'give-photo', eager: true })}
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
    over: true,
    title: 'Donate',
    description: 'Give to Camp Soft Landing. This year we’re raising money for our own Teahouse gear, a better shower, and solar and gear upgrades.',
    current: 'donate',
    image: 'tea-tray',
    assets,
    body: body()
  })
}];
