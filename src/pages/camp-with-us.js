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

// [when, what, detail, on playa, a note phones show under it]
const SEASON = [
  ['Mar', 'Apply', 'Account, sponsor, pod', false, 'Applications and Intent to Camp'],
  ['Apr', 'Gear sort', 'Meet the crew at storage'],
  ['Jun', 'Placement', 'We learn our address', false, 'Pods send their layouts'],
  ['Jul', 'Shifts', 'Pick shifts, pay your share', false, 'Shifts first, then dues'],
  ['Aug', 'Orientation', 'One hour with your pod', false, 'Required for everyone'],
  ['Build', 'Raise camp', 'Pick your arrival day', true, 'Or come early and help raise camp'],
  ['Burn', 'Pour and listen', 'Your shifts, then play', true],
  ['Strike', 'Pack it out', 'Leave no trace, together', true, 'Everyone helps pack camp away']
];

const ASK = [
  ['Shifts', 'Six-hour shifts: serving or running in the Teahouse, sound, recording and emceeing at Palenque Norte, Love Kitchen, or a day as Mayor, keeping camp humming. Teahouse night shifts from Thursday to Sunday count one and a half. The more you take, the lower your dues.'],
  ['Strike', "Everyone helps pack camp away. It's the hardest work of the year and the part that matters most. Each strike day counts as a shift, and the full strike crew gets up to $100 of their dues back."],
  ['An hour of orientation', 'Required for every camper, new and returning. One evening call with your pod in August, covering shifts, culture, arrival, consent and the ten principles, so nobody arrives a stranger.'],
  ['Consent and care', 'Our agreements apply to campers as much as visitors. The Community Care Team is there if something goes wrong.'],
  ['Leave no trace', 'What we bring in, we take home. MOOP sweeps are a camp activity, not a chore.']
];

const DUES = [['1 shift', '$450'], ['2 shifts', '$250'], ['3 or more shifts', '$150']];

const PROVIDES = ['Shade', 'Kitchen', 'Shower', 'Fire pit', 'Charging', 'Water, grey water and e-bike charging as add-ons'];
const BRING = ['Your food', 'Your water', 'Your shelter', 'No generators, please'];

const PODS = ['Adventure Time', 'Android Oasis', 'Da Hive', 'Dust Hazard', 'Friends of Zendo', 'Love Kitchen', 'Mars', 'Soul Tribe', 'WeFew'];

const STEPS = [
  ['Create your account.', 'Name, playa name if you like, email.'],
  ['Name your sponsor', "and choose this year's pod."],
  ['Camp welcome, then your pod says yes.', "We'll email you at each step."],
  ['Set up your season:', 'shifts, build and strike, arrival.']
];

const FAQ = [
  ['Can I bring my kids?', "[Answer from the camp FAQ, rewritten for people who haven't joined yet.]"],
  ['Can I bring an RV?', '[Answer from the camp FAQ.]'],
  ['I have medical or access needs', '[Answer from the camp FAQ.]'],
  ["I'm arriving late or leaving early", '[Answer from the camp FAQ. Strike still applies.]']
];

function body() {
  const { campYear, applications } = site;
  const applyCta = is.appsOpen ? `Apply for ${campYear}` : 'Get a heads-up when we open';
  // Out of season, the heads-up is the newsletter: the one email form for
  // updates on the page is the footer's "Dusty dispatches" (id ftr-news).
  // While applications are open, "Just get updates" links there too.
  const updatesHref = '#ftr-news';
  const applyHref = is.appsOpen ? membersUrl : updatesHref;
  const status = is.appsOpen ? `Applications for ${campYear} close ${applications.closes}` : `Applications for ${campYear} open in ${applications.opens}`;
  const readyNote = is.appsOpen
    ? `${status}.`
    : `${status}. Leave your email and we'll write the day they do.`;
  return html`
<section class="phero">
<div class="wrap phero-grid join-grid">
<div class="phero-copy join-copy">
<p class="eyebrow">Camp with us</p>
<h1 class="disp">Come for the tea. Stay for the crew.</h1>
<p class="lede">Soft Landing is a <strong>service camp</strong>. Everyone pours tea, helps run the talks, and builds and strikes camp together. About 150 of us, from the Bay Area, Colorado and beyond, and we value cooperation, transparency, creativity and radical self-reliance.</p>
<p class="status-pill"><span class="dot" aria-hidden="true"></span>${status}</p>
<div class="row join-ctas"><a class="btn btn-acc cta-lg join-apply" href="${applyHref}">${applyCta}</a><a class="btn btn-ghost cta-lg join-meet" href="#meet">No sponsor yet? Meet us</a></div>
<p class="small join-signin">Already a camper? <a href="${membersUrl}">Sign in</a> to choose your shifts.</p>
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
<div class="sec-head"><p class="eyebrow ph-only">A season with us</p><h2 class="disp" id="season-h"><span class="ph-hide">A season with us</span><span class="ph-only">From March to strike.</span></h2></div>
<p class="body">From applying in spring to packing out in September. [Exact dates for ${campYear}.]</p>
</div>
<ol class="season">${SEASON.map(([when, what, detail, playa, note]) => html`<li${playa ? html` class="on-playa"` : ''}><span class="when">${when}</span><strong>${what}</strong><span class="detail">${detail}</span>${note && html`<span class="note ph-only">${note}</span>`}</li>`)}</ol>
</div>
</section>

<section class="sec sec-cont ask-sec" aria-labelledby="ask-h">
<div class="wrap ask-grid">
<div>
<div class="sec-head"><p class="eyebrow ph-only">What we ask</p><h2 class="disp h2-48" id="ask-h"><span class="ph-hide">What we ask</span><span class="ph-only">Five things, all of them kind.</span></h2></div>
<div class="faq">${ASK.map(([q, a], i) => html`<details${i === 0 ? html` open` : ''}><summary>${q}</summary><p>${a}</p></details>`)}</div>
</div>
<div class="cost">
<div class="cost-head"><h2 class="h3" id="dues-h">What it costs</h2><span class="chip">${campYear} draft</span></div>
<p class="price-key" id="dues-key"><span>Shifts you take</span><span>Season dues</span></p>
<dl class="price" aria-labelledby="dues-key">${DUES.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
<p class="body">It pays for gear storage and transport, build-crew food, tea, water, power, propane and grey-water removal. It doesn't put money in the pocket of anyone; we're all hosts here. Full refunds until [AUG 10].</p>
</div>
</div>
</section>

<section class="sec sec-cont provide-sec" aria-labelledby="provide-h">
<div class="wrap provide-grid">
<div class="card"><h2 class="h3" id="provide-h">Camp provides</h2>${chips(PROVIDES, '', { plain: true })}</div>
<div class="card"><h2 class="h3">You bring</h2>${chips(BRING, '', { plain: true })}<p class="small">[Link to the packing list in Your first burn.]</p></div>
</div>
</section>

<section class="sec sec-alt" id="how" aria-labelledby="how-h">
<div class="wrap">
<div class="sec-head how-head"><p class="eyebrow">How joining works</p><h2 class="disp" id="how-h">Every newcomer has someone looking out for them.</h2>
<p class="body">A sponsor is a camper who knows you and agrees to help you find your feet. It's care, not gatekeeping. No sponsor yet? <a href="#meet">Meet us first.</a></p>
<p class="body how-pods">Every camper lives in a pod: a small crew that plans, cooks and looks out for each other. Last year's pods:</p>
${chips(PODS, '', { plain: true })}
</div>
<div class="how-grid">
<div class="card how-card how-sponsor" id="apply">
<h3 class="h3">I have a sponsor</h3>
<ol class="steps">${STEPS.map(([lead, rest]) => html`<li><span><strong>${lead}</strong> ${rest}</span></li>`)}</ol>
<div class="row"><a class="btn btn-acc" href="${applyHref}">${applyCta}</a></div>
</div>
<div class="card how-card" id="meet">
<h3 class="h3"><span class="ph-hide">Not yet</span><span class="ph-only">No sponsor yet?</span></h3>
<p class="body">Do what most of us did: hang around camp this year and make friends.</p>
<ul class="how-list">
<li><strong>Come by the Teahouse</strong> at ${site.address}, any hour, and ask for a camp host.</li>
<li><strong>Catch a talk at Palenque Norte</strong> and stay for the tea.</li>
<li>[An off-season tea in the Bay Area or Colorado, if we host one this year.]</li>
</ul>
${emailForm({ id: 'meet-email', label: 'Tell me when you host a meet-up', button: 'Meet us', action: site.forms.meetUs })}
</div>
</div>
<p class="small how-note">Camped with us before? Create your account with the email you used then, and you'll skip straight to your pod.</p>
</div>
</section>

<section class="sec" aria-labelledby="faq-h">
<div class="wrap split">
<div class="stack">
<div class="sec-head"><h2 class="disp h2-48" id="faq-h">Questions people ask</h2><p class="body">Something else? Write to <a href="${mail('info')}">${site.email.info}</a>.</p></div>
<figure class="quote on-color"><blockquote><p>"[A consented quote from a first-time camper about their first year with us.]"</p></blockquote><figcaption>First-time camper, 2026</figcaption></figure>
</div>
<div class="faq">
${FAQ.map(([q, a]) => html`<details><summary>${q}</summary><p>${a}</p></details>`)}
<details><summary>I used to camp with Zendo or a haven</summary><p>Welcome home. Former Zendo and haven members are welcome here; Friends of Zendo is one of our pods. Write to <a href="${mail('info')}">${site.email.info}</a> and we'll connect you.</p></details>
</div>
</div>
</section>

<section class="sec sec-cont" id="updates" aria-labelledby="ready-h">
<div class="wrap">
<div class="ready-banner on-color">
<div class="ready-top">
<div class="ready-copy"><h2 class="disp h2-52" id="ready-h">Ready when you are.</h2><p>${readyNote}</p></div>
<div class="row ready-ctas"><a class="btn btn-ink cta-lg" href="${applyHref}">${applyCta}</a><a class="btn btn-ink-line cta-lg" href="#meet">Meet us</a>${is.appsOpen && html`<a class="lnk" href="${updatesHref}">Just get updates</a>`}</div>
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
    description: 'Join Camp Soft Landing at Burning Man: a service camp of about 150 people who pour tea, run the talks, and build and strike camp together. How joining works, what we ask, and what it costs.',
    current: 'join',
    image: 'tent-silks',
    assets,
    body: body()
  })
}];
