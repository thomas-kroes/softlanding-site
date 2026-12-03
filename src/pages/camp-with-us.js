import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, is, membersUrl, mail } from '../content.js';
import { chips, emailForm } from '../parts.js';

const FIT = [
  'like to serve, and find joy in a well-made cup',
  'love a 4am conversation with a stranger',
  'can stay for strike and help pack camp away',
  'want a home base that looks after its people'
];
const NOT_YET = [
  'want a party base to sleep at',
  "can't stay for strike",
  'expect meals to be cooked for you',
  'would rather not take shifts'
];

const SEASON = [
  ['Mar', 'Apply', 'Account, sponsor, pod'],
  ['Apr', 'Gear sort', 'Meet the crew at storage'],
  ['Jun', 'Placement', 'We learn our address'],
  ['Jul', 'Shifts', 'Pick shifts, pay your share'],
  ['Aug', 'Orientation', 'One hour with your pod'],
  ['Build', 'Raise camp', 'Pick your arrival day', true],
  ['Burn', 'Pour and listen', 'Your shifts, then play', true],
  ['Strike', 'Pack it out', 'Leave no trace, together', true]
];

const ASK = [
  ['Shifts', 'Six-hour shifts: serving or running in the Teahouse, sound, recording and emceeing at Palenque Norte, Love Kitchen, or a day as Mayor, keeping camp humming. Teahouse night shifts from Thursday to Sunday count one and a half. The more you take, the lower your dues.'],
  ['Strike', "Everyone helps pack camp away. It's the hardest work of the year and the part that matters most. Each strike day counts as a shift, and the full strike crew gets up to $100 of their dues back."],
  ['An hour of orientation', 'Required for every camper, new and returning. One evening call with your pod in August, covering shifts, culture, arrival, consent and the ten principles, so nobody arrives a stranger.'],
  ['Consent and care', 'Our agreements apply to campers as much as visitors. The Community Care Team is there if something goes wrong.'],
  ['Leave no trace', 'What we bring in, we take home. MOOP sweeps are a camp activity, not a chore.']
];

const DUES = [['1 shift', '$450'], ['2 shifts', '$250'], ['3 or more shifts', '$150']];

const PODS = ['Adventure Time', 'Android Oasis', 'Da Hive', 'Dust Hazard', 'Friends of Zendo', 'Love Kitchen', 'Mars', 'Soul Tribe', 'WeFew'];

const FAQ = [
  ['Can I bring my kids?', "[Answer from the camp FAQ, rewritten for people who haven't joined yet.]"],
  ['Can I bring an RV?', '[Answer from the camp FAQ.]'],
  ['I have medical or access needs', '[Answer from the camp FAQ.]'],
  ["I'm arriving late or leaving early", '[Answer from the camp FAQ. Strike still applies.]']
];

function body() {
  const applyCta = is.appsOpen ? `Apply for ${site.campYear}` : 'Get a heads-up when applications open';
  const applyHref = is.appsOpen ? membersUrl : '#updates';
  return html`
<section class="phero">
<div class="wrap phero-grid">
<div class="phero-copy">
<p class="eyebrow">Camp with us</p>
<h1 class="disp">Come for the tea. Stay for the crew.</h1>
<p class="lede">Soft Landing is a service camp. Everyone pours tea, helps run the talks, and builds and strikes camp together. About 150 of us, from the Bay Area, Colorado and beyond, and we value cooperation, transparency, creativity and radical self-reliance.</p>
<p class="eyebrow">${is.appsOpen ? `Applications for ${site.campYear} close ${site.applications.closes}` : `Applications for ${site.campYear} open in ${site.applications.opens}`}</p>
<div class="row"><a class="btn btn-acc" href="${applyHref}">${applyCta}</a><a class="lnk" href="#meet">No sponsor yet? Meet us</a></div>
<p class="small">Already a camper? <a href="${membersUrl}">Sign in</a> to choose your shifts.</p>
</div>
<div class="phero-media">
${picture('tent-silks', 'Silk canopy and tapestries going up inside the tent', { eager: true, sizes: '(min-width: 900px) 45vw, 100vw' })}
${picture('build', 'A camper raises shade poles during build', { cls: 'inset', sizes: '(min-width: 900px) 20vw, 40vw' })}
</div>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="fit-h">
<div class="wrap">
<div class="sec-head"><h2 class="disp" id="fit-h">Is it for you?</h2></div>
<div class="fit">
<div class="card"><h3 class="h3">You'll fit in if you…</h3><ul>${FIT.map((x) => html`<li>${x}</li>`)}</ul></div>
<div class="card not"><h3 class="h3">Maybe not this year if you…</h3><ul>${NOT_YET.map((x) => html`<li>${x}</li>`)}</ul></div>
</div>
</div>
</section>

<section class="sec" aria-labelledby="season-h">
<div class="wrap">
<div class="sec-head"><h2 class="disp" id="season-h">A season with us</h2><p class="lede">From applying in spring to packing out in September. [Exact dates for ${site.campYear}.]</p></div>
<ol class="season">${SEASON.map(([when, what, detail, playa]) => html`<li${playa ? html` class="on-playa"` : ''}><span class="when">${when}</span><strong>${what}</strong><span>${detail}</span></li>`)}</ol>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="ask-h">
<div class="wrap split">
<div>
<div class="sec-head"><h2 class="disp" id="ask-h">What we ask</h2></div>
<div class="faq">${ASK.map(([q, a], i) => html`<details${i === 0 ? html` open` : ''}><summary>${q}</summary><p>${a}</p></details>`)}</div>
</div>
<div class="card stack">
<h2 class="h3" id="dues-h">What it costs <span class="badge">${site.campYear} draft</span></h2>
<dl class="price" aria-labelledby="dues-h">${DUES.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
<p class="body">It pays for gear storage and transport, build-crew food, tea, water, power, propane and grey-water removal. It doesn't put money in the pocket of anyone; we're all hosts here. Full refunds until [AUG 10].</p>
</div>
</div>
</section>

<section class="sec" aria-labelledby="provide-h">
<div class="wrap split-even">
<div class="stack"><h2 class="h3" id="provide-h">Camp provides</h2>${chips(['Shade', 'Kitchen', 'Shower', 'Fire pit', 'Charging'])}<p class="small">Water, grey water and e-bike charging as add-ons.</p></div>
<div class="stack"><h2 class="h3">You bring</h2>${chips(['Your food', 'Your water', 'Your shelter'])}<p class="small">No generators, please. [Link to the packing list in Your first burn.]</p></div>
</div>
</section>

<section class="sec sec-alt" id="how" aria-labelledby="how-h">
<div class="wrap">
<div class="sec-head"><p class="eyebrow">How joining works</p><h2 class="disp" id="how-h">Every newcomer has someone looking out for them.</h2>
<p class="lede">A sponsor is a camper who knows you and agrees to help you find your feet. It's care, not gatekeeping. Every camper lives in a pod: a small crew that plans, cooks and looks out for each other. Last year's pods:</p>
${chips(PODS)}
</div>
<div class="grid-2">
<div class="card stack" id="apply">
<h3 class="h3">I have a sponsor</h3>
<ol class="steps">
<li><span>Create your account. Name, playa name if you like, email.</span></li>
<li><span>Name your sponsor and choose this year's pod.</span></li>
<li><span>Camp welcome, then your pod says yes. We'll email you at each step.</span></li>
<li><span>Set up your season: shifts, build and strike, arrival.</span></li>
</ol>
<div class="row"><a class="btn btn-acc" href="${applyHref}">${applyCta}</a></div>
<p class="small">Camped with us before? Create your account with the email you used then, and you'll skip straight to your pod.</p>
</div>
<div class="card stack" id="meet">
<h3 class="h3">Not yet</h3>
<p class="body">Do what most of us did: hang around camp this year and make friends.</p>
<ul class="bullets">
<li><span>Come by the Teahouse at ${site.address}, any hour, and ask for a camp host.</span></li>
<li><span>Catch a talk at Palenque Norte and stay for the tea.</span></li>
<li><span>[An off-season tea in the Bay Area or Colorado, if we host one this year.]</span></li>
</ul>
${emailForm({ id: 'meet-email', label: 'Tell me when you host a meet-up', button: 'Meet us', action: site.forms.meetUs })}
</div>
</div>
</div>
</section>

<section class="sec" aria-labelledby="faq-h">
<div class="wrap split">
<div class="stack">
<div class="sec-head"><h2 class="disp" id="faq-h">Questions people ask</h2><p class="lede">Something else? Write to <a href="${mail('info')}">${site.email.info}</a>.</p></div>
<figure class="quote"><blockquote><p>"[A consented quote from a first-time camper about their first year with us.]"</p></blockquote><figcaption>First-time camper, 2026</figcaption></figure>
</div>
<div class="faq">
${FAQ.map(([q, a]) => html`<details><summary>${q}</summary><p>${a}</p></details>`)}
<details><summary>I used to camp with Zendo or a haven</summary><p>Welcome home. Former Zendo and haven members are welcome here; Friends of Zendo is one of our pods. Write to <a href="${mail('info')}">${site.email.info}</a> and we'll connect you.</p></details>
</div>
</div>
</section>

<section class="sec sec-alt" id="updates" aria-labelledby="ready-h">
<div class="wrap wrap-narrow ready">
<h2 class="disp" id="ready-h">Ready when you are.</h2>
${is.appsOpen
    ? html`<div class="row"><a class="btn btn-acc" href="${membersUrl}">Apply for ${site.campYear}</a><a class="btn btn-ghost" href="#meet">Meet us</a></div>`
    : html`<p class="lede">Applications for ${site.campYear} open in ${site.applications.opens}. Leave your email and we'll write the day they do.</p>`}
${emailForm({ id: 'updates-email', label: 'Just get updates', button: 'Keep me posted', action: site.forms.newsletter })}
</div>
</section>`;
}

export const pages = [{
  path: '/camp-with-us/',
  render: (assets) => page({
    path: '/camp-with-us/',
    title: 'Camp with us',
    description: 'Join Camp Soft Landing at Burning Man: a service camp of about 150 people who pour tea, run the talks, and build and strike camp together. How joining works, what we ask, and what it costs.',
    current: 'join',
    image: 'tent-silks',
    assets,
    body: body()
  })
}];
