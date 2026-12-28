import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, is, camp, membersUrl, mail } from '../content.js';
import { facts } from '../parts.js';
import { unfilled } from '../lib/tbd.js';

const HERE = '/camp-with-us/index.html';

const comeBy = site.address === 'TBD'
  ? ', any hour, for a cup of tea and a chat. Address TBD.'
  : ` at ${site.address}, any hour, for a cup of tea and a chat.`;

const FIT = [
  'like to serve, and find joy in a well-made cup',
  'love a 4am conversation with a stranger',
  'can stay for Sunday strike, when we take camp down',
  'want a home base that looks after its people'
];
const NOT_YET = [
  'want somewhere to crash between parties',
  'expect meals to be cooked for you',
  'would rather not take shifts'
];

// [when, what, detail, on playa, a note phones show under it]
const SEASON = [
  ['Feb', 'Apply', 'Account, sponsor, pod', false, 'Applications open'],
  ['Apr', 'Gear sort', 'Help sort camp gear, some years'],
  ['Jun', 'Placement', 'We learn our address', false, 'Pod leads send layouts'],
  ['Jun', 'Shifts', 'Pick shifts, pay dues', false, 'Shifts first, then dues'],
  ['Aug', 'Orientation', 'One hour with your pod', false, 'Required for everyone'],
  ['Build', 'Raise camp', 'The build crew puts camp up', true, 'Join them to arrive early'],
  ['Burn', 'Pour and listen', 'Your shifts, then play', true],
  ['Strike', 'Pack it out', 'Everyone helps on Sunday', true, 'Leave no trace, together']
];

const ASK = [
  ['Shifts', 'Most shifts are six hours. You might pour or run for the Teahouse, emcee or handle sound and recording at Palenque Norte, or keep the Love Kitchen (our shared camp kitchen) going. A Camp Mayor shift runs twelve hours. Some shifts earn a premium and count for more. The more shifts you take, the lower your dues.'],
  ['Strike', "On the Sunday at the end of the burn, everyone helps take camp down. After that, a strike crew finishes the job, and we're hugely grateful to everyone who signs up for a strike shift."],
  ['An hour of orientation', 'Required for every camper, new and returning. An evening video call with your pod in August, covering shifts, camp culture, arriving, consent and Burning Man’s ten principles.'],
  ['Consent and care', 'Ask first, be real, be a friend. If something goes wrong, the Community Care Team is there for you.'],
  ['Leave no trace', 'What we bring in, we take home. Before you leave, sweep your own space for MOOP (matter out of place: anything that wasn’t there before you), and every car takes home at least one bag of camp trash or recycling.']
];

const PROVIDES = ['Shade', 'Kitchen', 'Shower', 'Fire pit', 'Charging', 'Water and grey-water service, some years'];
const BRING = ['Your food', 'Your water', 'Your shelter', 'No generators, please'];

const PODS = ['Adventure Time', 'Android Oasis', 'Da Hive', 'Dust Hazard', 'Friends of Zendo', 'Crystal Sparkle', 'Just One More', 'Mars', 'Soul Tribe', 'WeFeW'];

const STEPS = [
  ['Create your account.', 'Name, playa name if you like, email.'],
  ['Name your sponsor', "and choose this year's pod."],
  ['We check with your sponsor,', "then camp says yes and your pod welcomes you. We'll email you at each step."],
  ['Set up your season:', 'shifts, build and strike, your space and arrival.']
];

// Short answers here; the Guide has the whole story.
const FAQ = [
  ['Can I bring my kids?', html`Yes, but tell us before you make plans: <a href="${mail('info')}">${site.email.info}</a>. Under 10 camp free; 10 to 15 pay a flat $50, and from 12 they take one shift. From 16, it's full dues and shifts. <a href="/guide/dues/#kids">Kids, dues and shifts</a>`],
  ['Can I bring an RV?', html`Tell camp about it in the member app by the space deadline. Camp plans its layout from those requests, so an RV nobody registered may not fit. <a href="/guide/your-space/">Your space: tents, RVs and shade</a> explains how.`],
  ['I have medical or access needs', html`Tell camp in the member app, in confidence: the questions are optional, and only camp leadership sees the answers. <a href="/guide/health-and-access/">Health, safety and access needs</a> has more.`],
  ["I'm arriving late or leaving early", html`Put your dates in the member app. Arriving after 10pm? Rest in the Teahouse and check in in the morning. Leaving before strike? Tell camp when you check in, before you set up, so we can make sure you can drive out. Everyone helps take camp down on the Sunday, so plan to be there for that if you can. <a href="/guide/arriving/">Arriving and leaving</a> covers both.`]
];

function body() {
  const { campYear, applications } = site;
  const applyCta = is.appsOpen ? `Apply for ${campYear}` : 'Get the newsletter';
  // Every email sign-up on the site is the newsletter, the footer's
  // "Dusty dispatches" form (id ftr-news). Out of season it is how people
  // hear that applications are open; while they are open, "Just get
  // the newsletter" links there too.
  const updatesHref = '#ftr-news';
  const applyHref = is.appsOpen ? membersUrl : updatesHref;
  const status = is.appsOpen ? `Applications for ${campYear} close ${applications.closes}` : `Applications for ${campYear} open in ${applications.opens}`;
  const readyNote = is.appsOpen
    ? `${status}.`
    : `${status}. The newsletter tells you the day they do.`;
  return html`
<section class="phero">
<div class="wrap phero-grid join-grid">
<div class="phero-copy join-copy">
<h1 class="disp">Come for the tea. Stay for the crew.</h1>
<p class="lede">Soft Landing is a <strong>service camp</strong>. We run a 24-hour teahouse and the Palenque Norte talks, and every camper takes shifts to make them happen. There are about 150 of us, from the Bay Area, Colorado and beyond, and we value cooperation, transparency, creativity and radical self-reliance.</p>
<p class="join-status"><span class="dot" aria-hidden="true"></span>${status}</p>
<div class="row join-ctas"><a class="btn btn-acc cta-lg join-apply" href="${applyHref}">${applyCta}</a><a class="btn btn-ghost cta-lg join-meet" href="#meet">No sponsor yet? Meet us</a></div>
<p class="small join-signin">Already a camper? <a href="${membersUrl}">Sign in</a> to choose your shifts.</p>
<nav class="join-jump" aria-labelledby="join-jump-h"><span class="g-label" id="join-jump-h">On this page</span><a href="#ask">What we ask</a><a href="#cost">What it costs</a><a href="#how">How joining works</a><a href="#faq">Questions</a></nav>
</div>
<div class="join-media">
${picture('tent-silks', 'Silk canopy and tapestries going up inside the tent', { eager: true, cls: 'arch', sizes: '(min-width: 900px) 440px, 100vw' })}
${picture('build', 'A camper raises shade poles during build', { cls: 'join-circle', sizes: '220px' })}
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
<div class="head-row">
<div class="sec-head"><h2 class="disp" id="season-h">A season with us</h2></div>
<p class="body">From applying in February to packing out in September. Burning Man ${campYear} runs ${site.burn}.</p>
</div>
<ol class="season">${SEASON.map(([when, what, detail, playa, note]) => html`<li${playa ? html` class="on-playa"` : ''}><span class="when">${when}</span><strong>${what}</strong><span class="detail">${detail}</span>${note && html`<span class="note ph-only">${note}</span>`}</li>`)}</ol>
</div>
</section>

<section class="sec sec-cont ask-sec" id="ask" aria-labelledby="ask-h">
<div class="wrap ask-grid">
<div>
<div class="sec-head"><h2 class="disp" id="ask-h">What we ask</h2></div>
<div class="faq">${ASK.map(([q, a], i) => html`<details${i === 0 ? html` open` : ''}><summary>${q}</summary><p>${a}</p></details>`)}</div>
</div>
<div class="cost">
<div class="cost-head" id="cost"><h2 class="h3" id="dues-h">What it costs</h2><span class="cost-year">${campYear}</span></div>
<p class="price-key" id="dues-key"><span>Shifts you take</span><span>Season dues</span></p>
<dl class="price" aria-labelledby="dues-key">${site.dues.tiers.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
<p class="body">Sign up for shifts and pay your dues by ${site.dues.deadline}. Until then, you can ask for a full refund. Dues pay for storing and moving camp's gear, feeding the build crew, the Teahouse's tea and water, power for the Teahouse and Palenque Norte, and propane for the Love Kitchen. Nobody pockets any of it.</p>
</div>
</div>
</section>

<section class="sec sec-cont provide-sec" aria-labelledby="provide-h">
<div class="wrap provide-grid">
<div class="card"><h2 class="h3" id="provide-h">Camp provides</h2><ul class="plain">${PROVIDES.map((x) => html`<li>${x}</li>`)}</ul></div>
<div class="card"><h2 class="h3">You bring</h2><ul class="plain">${BRING.map((x) => html`<li>${x}</li>`)}</ul><p class="small"><a href="/guide/what-to-bring/#packing-list">The full packing list</a></p></div>
</div>
</section>

<section class="sec sec-alt" id="how" aria-labelledby="how-h">
<div class="wrap">
<div class="sec-head how-head"><p class="eyebrow">How joining works</p><h2 class="disp" id="how-h">Every newcomer has someone looking out for them.</h2>
<p class="body">A sponsor is someone camping with us this year who knows you and will help you find your feet. No sponsor yet? <a href="#meet">Meet us first.</a></p>
<p class="body how-pods">Every camper belongs to a pod, a small group that camps together. Pod leads place their campers and look out for them. Last year's pods:</p>
${facts(PODS)}
</div>
<div class="how-grid">
<div class="card how-card how-sponsor" id="apply">
<h3 class="h3">I have a sponsor</h3>
<ol class="steps">${STEPS.map(([lead, rest]) => html`<li><span><strong>${lead}</strong> ${rest}</span></li>`)}</ol>
${is.appsOpen && html`<div class="row"><a class="btn btn-acc" href="${applyHref}">${applyCta}</a></div>`}
</div>
<div class="card how-card" id="meet">
<h3 class="h3">Not yet</h3>
<p class="body">The best way in is to get to know us first. Hang around camp this year, make friends and stay in touch, and join us next year with a sponsor.</p>
<ul class="how-list">
<li><strong>Come by the Teahouse</strong>${comeBy}</li>
<li><strong>Catch a talk at Palenque Norte</strong> and stay for the tea.</li>
${!unfilled(HERE, camp.offSeasonTea) && html`<li>${camp.offSeasonTea}</li>`}
</ul>
<p class="body"><strong>Can't wait to camp with us?</strong> Apply anyway, and say you don't have a sponsor yet. Once you've applied, the member app shows you how to meet us, and we'll try to fit you in this year. We can't promise it.</p>
${is.appsOpen && html`<div class="row"><a class="btn btn-ghost" href="${applyHref}">Apply without a sponsor</a></div>`}
<p class="body">The newsletter is how we keep in touch.</p>
</div>
</div>
<p class="small how-note">Camped with us before? Create your account with the email you used then, and you'll skip camp approval and go straight to your pod. Every step, for new and returning campers, is in the Guide: <a href="/guide/joining/">Joining Soft Landing</a>.</p>
</div>
</section>

<section class="sec" id="faq" aria-labelledby="faq-h">
<div class="wrap split">
<div class="stack">
<div class="sec-head"><h2 class="disp" id="faq-h">Questions people ask</h2><p class="body">Something else? <a href="/guide/">The camper Guide</a> covers everything from dues to strike, or write to <a href="${mail('info')}">${site.email.info}</a>.</p></div>
${!unfilled(HERE, camp.quote.text) && html`<figure class="quote on-color"><blockquote><p>“${camp.quote.text}”</p></blockquote><figcaption>${camp.quote.by}</figcaption></figure>`}
</div>
<div class="faq">
${FAQ.map(([q, a]) => html`<details><summary>${q}</summary><p>${a}</p></details>`)}
<details><summary>I used to camp with Zendo or haven</summary><p>Welcome home. Former Zendo and haven members are welcome to join us, and Friends of Zendo is one of our pods. Write to <a href="${mail('info')}">${site.email.info}</a> and say hello.</p></details>
</div>
</div>
</section>

<section class="sec sec-cont" id="updates" aria-labelledby="ready-h">
<div class="wrap">
<div class="ready-banner on-color">
<div class="ready-top">
<div class="ready-copy"><h2 class="disp h2-panel" id="ready-h">Ready when you are.</h2><p>${readyNote}</p></div>
<div class="row ready-ctas"><a class="btn btn-ink cta-lg" href="${applyHref}">${applyCta}</a><a class="btn btn-ink-line cta-lg" href="#meet">Meet us</a>${is.appsOpen && html`<a class="lnk" href="${updatesHref}">Just get the newsletter</a>`}</div>
</div>
</div>
</div>
</section>`;
}

export const pages = [{
  path: '/camp-with-us/',
  render: (assets) => page({
    path: '/camp-with-us/',
    title: 'Camp with us',
    description: 'Join Camp Soft Landing: about 150 people at Burning Man running a 24-hour teahouse and the Palenque Norte talks. How joining works, what we ask, and costs.',
    current: 'join',
    card: 'camp-with-us',
    assets,
    body: body()
  })
}];
