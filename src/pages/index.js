import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, is, currentProgram, donate, membersUrl } from '../content.js';
import { chips, ICONS } from '../parts.js';
import { programGrid, sampleTalks } from '../pn.js';

const DAY = [
  [ICONS.sun, '9:30 am', 'Sound bowls and yoga', 'Ease into the day with a ceremony and a stretch.'],
  [ICONS.tent, 'Noon to 5 pm', 'Talks in the big tent', 'Palenque Norte speakers, about one an hour, with time for questions.'],
  [ICONS.lantern, 'From 6 pm', 'Ceremonies and DJ sets', 'The lanterns come on and the dance floor wakes up.'],
  [ICONS.moon, '4 am', 'Tea and quiet talk', 'The Teahouse never closes. Some say the best conversations happen now.']
];

const SAMPLE = [
  ['Fri · 5 pm', 'Psychedelic Research Update, with Q&A'],
  ['Wed · noon', 'Feeding Black Rock City'],
  ['Tue · 7:30 pm', 'Harm Reduction as a Spiritual Practice'],
  ['Thu · 9 pm to 4 am', 'PN Presents: Nectarpalooza!']
];

function pnBlock() {
  const year = currentProgram.year;
  if (is.burnNear) {
    return html`<div class="row split-head">
<div class="sec-head"><p class="eyebrow">Palenque Norte · visionary lecture series</p><h2 class="disp">The week in the big tent</h2>
<p class="lede">Tuesday to Friday at ${site.address}. Times are playa time.</p></div>
</div>
${programGrid(currentProgram, { id: 'home-program', interactive: false })}
<div class="row mt">
<a class="btn btn-acc" href="/palenque-norte/#program">Full program and speakers</a>
<a class="btn btn-ghost" href="/palenque-norte/${year}/program.ics">${ICONS.calendar}Add the week to your calendar</a>
</div>`;
  }
  const talks = sampleTalks(currentProgram, SAMPLE.map((s) => s[1]));
  return html`<div class="split">
<div class="sec-head"><p class="eyebrow">Palenque Norte · visionary lecture series</p><h2 class="disp">Back in the big tent next burn</h2>
<p class="lede">We post the full program about a month before the burn. Until then, here's a taste of ${year}.</p>
<div class="row"><a class="btn btn-acc" href="/palenque-norte/#notify">Email me the program</a><a class="lnk" href="/palenque-norte/#speak">Propose a talk for ${site.campYear}</a></div>
</div>
<ul class="sample-list">${talks.map((x, i) => html`<li><span class="eyebrow">${SAMPLE[i][0]}</span><span class="serif">${x.title}</span><span class="body">${x.person ? x.who : 'Dance floor'}</span></li>`)}</ul>
</div>`;
}

function body() {
  const f = donate.focus;
  return html`
<section class="hero on-photo" aria-labelledby="hero-title">
${picture('tea-pour', 'Hands pouring tea into blue and white cups beside jars of loose-leaf tea', { eager: true, sizes: '100vw' })}
<div class="wrap hero-copy">
<p class="eyebrow">Open 24 hours · ${site.address}</p>
<h1 class="disp" id="hero-title">The kettle never sleeps.</h1>
<p class="lede">A 24-hour refuge in the dust, and a thoughtful speaker series next door. Come at noon, or come at 4am.</p>
<div class="row"><a class="btn btn-acc" href="/teahouse/">The Teahouse</a><a class="btn btn-light" href="/palenque-norte/">Palenque Norte</a></div>
</div>
</section>

<section class="sec" aria-labelledby="gifts-h">
<div class="wrap">
<div class="gifts-top">
<div><p class="eyebrow" id="gifts-h">Two gifts, around the clock</p>
<p class="serif">Soft Landing is a collaborative, community-based art project and Burning Man camp. In Black Rock City we host a thoughtful speaker series and a 24-hour refuge in the dust.</p></div>
${chips(['Open 24 hours', 'Always free', site.address, 'Bay Area · Colorado · everywhere'])}
</div>
<div class="grid-2">
<article class="gift-card">
${picture('tea-tray', 'A bamboo gong fu tea tray with glass pitchers and celadon cups', { sizes: '(min-width: 900px) 25vw, 100vw' })}
<div><h2 class="h3 serif">Full Circle Teahouse</h2><p class="body">Tea, a listening ear, and space for thoughtful conversation and connection. Gong fu style, on rugs and cushions, at every hour.</p><a class="lnk" href="/teahouse/">What to expect</a></div>
</article>
<article class="gift-card">
${picture('sign-pn', 'The blue Palenque Norte sign: visionary lecture series', { sizes: '(min-width: 900px) 25vw, 100vw' })}
<div><h2 class="h3 serif">Palenque Norte</h2><p class="body">Talks and performances on altered states, psychedelic medicine and the mystical experience, with time for your questions.</p><a class="lnk" href="/palenque-norte/">About the series</a></div>
</article>
</div>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="day-h">
<div class="wrap">
<div class="sec-head"><h2 class="disp" id="day-h">A day at Soft Landing</h2><p class="lede">During burn week, from Tuesday to Friday. The Teahouse keeps pouring in between.</p></div>
<ol class="day-list">${DAY.map(([icon, when, title, text]) => html`<li>${icon}<p class="eyebrow">${when}</p><h3 class="h3">${title}</h3><p class="body">${text}</p></li>`)}</ol>
</div>
</section>

<section class="sec" id="pn" aria-label="Palenque Norte">
<div class="wrap">${pnBlock()}</div>
</section>

<section class="sec sec-tight" aria-label="Camp with us, and donate">
<div class="wrap duo">
<article class="join-card">
${picture('build', 'A camper raises shade poles during build', { sizes: '(min-width: 900px) 30vw, 100vw' })}
<div>
<p class="eyebrow">Camp with us</p>
${is.appsOpen
    ? html`<h2 class="disp">Camp with us in ${site.campYear}.</h2><p class="body">Applications close ${site.applications.closes}. Every new camper comes with a sponsor already in camp; returning campers skip straight to their pod.</p>`
    : html`<h2 class="disp">Pour tea at 4am. You'll get it.</h2><p class="body">Soft Landing is a service camp: everyone pours tea, helps run the talks, and builds and strikes camp together. Applications for ${site.campYear} open in ${site.applications.opens}.</p>`}
${chips(['Six-hour shifts', 'Everyone stays for strike', 'More shifts, lower dues'])}
<div class="row">
${is.appsOpen ? html`<a class="btn btn-acc" href="${membersUrl}">Apply for ${site.campYear}</a>` : html`<a class="btn btn-acc" href="/camp-with-us/">How joining works</a>`}
<a class="lnk" href="/camp-with-us/#meet">No sponsor yet? Meet us</a>
</div>
</div>
</article>
<article class="give-card on-color">
<p class="eyebrow">Donate</p>
<h2 class="disp">Keep the lanterns lit.</h2>
<p>This year's focus: ${f.title.replace(/^A /, 'a ').replace(/\.$/, '')}. Every gift also covers tea, shade, power and the stage.</p>
<div class="progress" role="img" aria-label="${f.raised} raised of ${f.goal}"><span class="w-${Math.round(f.percent / 10) * 10}"></span></div>
<p>${f.raised} raised of ${f.goal}</p>
<div class="row"><a class="btn btn-ink" href="/donate/">Donate to the camp</a><a class="lnk" href="/donate/#where">Where it goes</a></div>
</article>
</div>
</section>`;
}

export const pages = [{
  path: '/',
  render: (assets) => page({
    path: '/',
    title: 'Soft Landing',
    description: 'Camp Soft Landing at Burning Man: the Full Circle Teahouse, open 24 hours, and Palenque Norte, a visionary lecture series since 2002. Always free.',
    current: 'home',
    over: true,
    image: 'tea-pour',
    assets,
    body: body()
  })
}];
