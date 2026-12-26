import { html, raw } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, is, currentProgram, isUpcoming, donate, membersUrl, atAddress } from '../content.js';
import { facts, ICONS } from '../parts.js';
import { unfilled } from '../lib/tbd.js';
import { programGrid, sampleTalks } from '../pn.js';
import { dayRange } from '../program.js';

// ---------------------------------------------------------------- the hero
// Four chapters, one photo each. On wide screens site.js turns this into a
// slideshow that goes round and round: the brushed ensō draws a quarter of
// itself while each chapter is on screen (seven seconds for the very first,
// six after that), and the next chapter fades in as each quarter is done. It
// holds while the pointer rests on the words, and stops for good once a
// visitor clicks a chapter, presses pause or moves into the hero with the
// keyboard. Without JavaScript, and on phones, only the first chapter shows,
// as a still.

const SLIDES = [
  ['tea-pour', 'Hands pouring tea into blue and white cups beside jars of loose-leaf tea'],
  ['signage', "The camp's signs on the playa: Full Circle Teahouse, Camp Soft Landing and Palenque Norte"],
  ['tent-silks', 'Silk canopy and tapestries going up inside the tent'],
  ['dusk-camp', 'Sunrise over camp and the mountains beyond']
];

// The brushed circle from the Full Circle Teahouse sign, traced as one stroke.
const ENSO = 'M 154.7 34.9 C 157.0 37.3 164.5 44.4 168.5 49.8 C 172.4 55.2 176.0 61.3 178.5 67.5 C 181.0 73.7 182.9 80.5 183.7 87.1 C 184.5 93.8 184.3 100.7 183.3 107.3 C 182.3 113.8 180.3 120.4 177.8 126.4 C 175.4 132.5 172.1 138.2 168.5 143.7 C 165.0 149.1 160.9 154.2 156.4 158.9 C 151.9 163.7 147.0 168.3 141.6 172.1 C 136.2 175.9 130.2 179.4 123.9 181.8 C 117.5 184.2 110.6 185.9 103.8 186.4 C 97.0 186.9 89.8 186.3 83.1 184.7 C 76.5 183.2 69.9 180.5 63.9 177.4 C 58.0 174.2 52.3 170.1 47.3 165.7 C 42.3 161.3 37.6 156.2 33.7 150.9 C 29.7 145.5 26.2 139.7 23.6 133.6 C 21.0 127.5 19.0 121.0 18.0 114.5 C 17.0 108.0 16.8 101.1 17.4 94.6 C 18.1 88.1 19.6 81.5 21.7 75.3 C 23.7 69.1 26.5 63.1 29.7 57.4 C 33.0 51.7 36.7 46.1 41.1 41.1 C 45.4 36.1 50.3 30.9 55.8 27.2 C 61.4 23.5 68.0 20.3 74.4 18.9 C 80.9 17.6 88.2 18.0 94.7 19.1 C 101.1 20.2 110.1 24.4 113.2 25.4';

function chapters() {
  const year = site.campYear;
  return [
    {
      label: 'Teahouse',
      eyebrow: 'Full Circle Teahouse',
      title: 'The kettle never sleeps.',
      text: 'A comfortable refuge for tea, connection and visionary conversation amid the mayhem of the playa. Come at noon, or come at 4am.',
      cta: ['Visit the Teahouse', '/teahouse/'],
      aside: html`<span class="hero-note">Open 24/7, Sunday to Sunday${atAddress}</span>`
    },
    {
      label: 'Palenque Norte',
      eyebrow: 'Palenque Norte',
      title: 'Ideas worth staying up for.',
      text: 'Our thoughtful speaker series, born on playa in 2003. Altered states, psychedelic medicine and the mystical experience by day; ceremonies, comedy and dance floors by night.',
      cta: is.burnNear ? ['See the program', '/palenque-norte/#program'] : ['About the series', '/palenque-norte/'],
      aside: html`<a class="lnk" href="/palenque-norte/#speak">Propose a talk</a>`
    },
    {
      label: 'Camp with us',
      eyebrow: 'Camp with us',
      title: 'Find your night shift.',
      text: 'We build it, pour it and take it down together, with members from the Bay Area, Colorado and beyond.',
      cta: is.appsOpen ? [`Apply for ${year}`, membersUrl] : ['How joining works', '/camp-with-us/'],
      aside: html`<a class="lnk" href="${membersUrl}">Already a camper? Sign in</a>`
    },
    {
      label: 'Donate',
      eyebrow: 'Donate',
      title: 'Keep the lanterns lit.',
      text: "Everything here is a gift. If you'd like to help us bring it back to the playa, we'd be eternally grateful.",
      cta: ['Donate to the camp', '/donate/'],
      aside: html`<a class="lnk" href="/donate/#where">Where it goes</a>`
    }
  ];
}

const PAUSE = raw('<svg class="ic-pause" width="20" height="20" viewBox="0 0 18 18" aria-hidden="true"><path d="M6 3v12M12 3v12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>');
const PLAY = raw('<svg class="ic-play" width="20" height="20" viewBox="0 0 18 18" aria-hidden="true"><path d="M5.5 3.5v11l9-5.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/></svg>');

function hero() {
  const ch = chapters();
  return html`<section class="hero hero-home on-photo" aria-roledescription="carousel" aria-label="Soft Landing chapters" data-hero>
<div class="hero-slides">
${SLIDES.map(([name, alt], n) => n === 0
    ? picture(name, alt, { eager: true, sizes: '100vw', cls: `hero-img hs-${n} is-on` })
    : html`<div class="hero-later" data-hero-later><template>${picture(name, alt, { sizes: '100vw', cls: `hero-img hs-${n}` })}</template></div>`)}
</div>
<div class="wrap hero-in">
<div class="hero-chapters" aria-live="polite" data-hero-live>
${ch.map((c, n) => html`<div class="hero-ch" data-ch="${n}"${n ? raw(' hidden') : ''}>
${n === 0
    ? html`<p class="eyebrow"><span class="d-only">${c.eyebrow}</span><span class="m-only">Open 24/7, Sunday to Sunday</span></p>
<h2 class="disp hero-title">${c.title}</h2>
<p class="hero-lede d-only">${c.text}</p>
<p class="hero-lede m-only">A 24-hour refuge in the dust, and a thoughtful speaker series next door. Come at noon, or come at 4am.</p>
<div class="hero-act d-only"><a class="btn btn-acc btn-lg" href="${c.cta[1]}">${c.cta[0]}</a>${c.aside}</div>
<div class="hero-act-m m-only"><a class="btn btn-acc" href="/teahouse/">The Teahouse</a><a class="btn btn-ghost" href="/palenque-norte/">Palenque Norte</a><a class="btn btn-ghost hero-join" href="/camp-with-us/">Camp with us</a></div>`
    : html`<p class="eyebrow">${c.eyebrow}</p>
<h2 class="disp hero-title">${c.title}</h2>
<p class="hero-lede">${c.text}</p>
<div class="hero-act"><a class="btn btn-acc btn-lg" href="${c.cta[1]}">${c.cta[0]}</a>${c.aside}</div>`}
</div>`)}
</div>
<div class="hero-dial">
<div class="enso">
<svg class="enso-svg" viewBox="0 0 200 200" aria-hidden="true"><defs><filter id="brush" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs><path class="enso-track" d="${ENSO}" filter="url(#brush)"/><path class="enso-arc" d="${ENSO}" pathLength="100" filter="url(#brush)"/></svg>
<button type="button" class="enso-play" aria-label="Play the slideshow" data-hero-play>${PAUSE}${PLAY}</button>
</div>
<div class="hero-chs" role="group" aria-label="Choose a chapter">
${ch.map((c, n) => html`<button type="button" aria-pressed="${n === 0 ? 'true' : 'false'}" data-go="${n}">${c.label}</button>`)}
</div>
</div>
</div>
</section>`;
}

// A string of lanterns between the hero and the page. A few of them flicker.
function lights() {
  const BULBS = [
    [90, 25, 'a', 'f1'], [180, 36, 'o', ''], [270, 43, 'a', 'f2'], [360, 45, 's', ''], [450, 43, 'a', 'f3'],
    [540, 36, 'o', ''], [630, 25, 'a', 'f1'], [810, 25, 'a', 'f2'], [900, 36, 's', ''], [990, 43, 'a', 'f3'],
    [1080, 45, 'o', ''], [1170, 43, 'a', 'f1'], [1260, 36, 's', ''], [1350, 25, 'a', 'f2']
  ];
  return html`<div class="lights" aria-hidden="true"><svg viewBox="0 0 1440 90" width="1440" height="90" preserveAspectRatio="xMidYMin meet"><defs><radialGradient id="glow"><stop offset="0" class="glow-in"/><stop offset="1" class="glow-out"/></radialGradient></defs><path class="lw" d="M0 10 Q 360 80 720 10 Q 1080 80 1440 10"/>${BULBS.map(([x, y, c, f]) => html`<g${f ? html` class="${f}"` : ''}><line class="lw" x1="${x}" y1="${y}" x2="${x}" y2="${y + 8}"/><circle cx="${x}" cy="${y + 15}" r="20" fill="url(#glow)"/><circle class="bulb b-${c}" cx="${x}" cy="${y + 15}" r="6"/></g>`)}</svg></div>`;
}

// ---------------------------------------------------------------- a day at camp
const I36 = (paths) => raw(`<svg class="day-ic" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">${paths}</svg>`);
const DAY_ICONS = {
  sun: I36('<circle cx="18" cy="18" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M18 3v5M18 28v5M3 18h5M28 18h5M7.4 7.4l3.5 3.5M25.1 25.1l3.5 3.5M7.4 28.6l3.5-3.5M25.1 10.9l3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  tent: I36('<path d="M4 30L18 6l14 24z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M18 6v24M13 30l5-9 5 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
  moon: I36('<path d="M24 5a13 13 0 1 0 8 20A11 11 0 0 1 24 5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
  cup: I36('<path d="M6 15h20v6a10 10 0 0 1-20 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M26 17h2a4 4 0 0 1 0 8h-3M12 4c-2 3 2 5 0 8M18 4c-2 3 2 5 0 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')
};

const DAY = [
  ['sun', '9:30 am', 'Sound bowls and yoga', 'Ease into the day with a ceremony and a stretch.'],
  ['tent', 'Noon to 5 pm', 'Talks in the big tent', 'Palenque Norte speakers, about one an hour, with time for questions.'],
  ['moon', 'From 6 pm', 'Ceremonies and DJ sets', 'The lanterns come on and the dance floor wakes up.'],
  ['cup', '4 am', 'Tea and quiet talk', 'The Teahouse never closes. Some say the best conversations happen now.']
];

// ---------------------------------------------------------------- Palenque Norte
function pnBlock() {
  const year = currentProgram.year;
  const ics = `/palenque-norte/${year}/program.ics`;
  if (is.burnNear) {
    return html`<div class="pn-home-head">
<div class="sec-head"><p class="eyebrow">Palenque Norte · visionary lecture series</p><h2 class="disp pn-home-title">The week in the big tent</h2>
<p class="body">${dayRange(currentProgram)}${atAddress}. Times are playa time.</p></div>
<div class="pn-home-act">
${isUpcoming(currentProgram) && html`<a class="btn btn-ghost" href="${ics}">${ICONS.calendar}Add the week to your calendar</a>`}
<a class="btn btn-acc" href="/palenque-norte/#program">Full program and speakers</a>
</div>
</div>
<div class="pn-home-grid">${programGrid(currentProgram, { id: 'home-program', interactive: false })}</div>`;
  }
  // A taste of last year, chosen in the program file.
  const talks = sampleTalks(currentProgram, currentProgram.taste);
  return html`<div class="pn-home-off">
<div class="pn-home-intro">
<p class="eyebrow">Palenque Norte · visionary lecture series</p>
<h2 class="disp pn-home-title">Back in the big tent next burn</h2>
<p class="body">We post the full program about a month before the burn. Until then, here's a taste of ${year}.</p>
<div class="row pn-home-cta d-only"><a class="btn btn-acc" href="/palenque-norte/#speak">Propose a talk for ${site.campYear}</a><a class="btn btn-ghost" href="#ftr-news">Get the newsletter</a></div>
</div>
<ul class="pn-taste">${talks.map((x, i) => html`<li class="taste-${i}"><span class="eyebrow">${x.day} · ${x.time}</span><span class="serif">${x.title}</span><span>${x.person ? x.who : 'Dance floor'}</span></li>`)}</ul>
<div class="pn-home-cta-m m-only"><a class="btn btn-acc" href="#ftr-news">Get the newsletter</a><a class="btn btn-ghost" href="/palenque-norte/#speak">Propose a talk for ${site.campYear}</a></div>
</div>`;
}

// The donate card. Until there are figures for this year's focus, it says what
// a season of tea costs instead.
function giveCard() {
  const f = donate.focus;
  const figures = !unfilled('/index.html', f.raised, f.goal);
  return html`<article class="give-card on-color">
${figures && html`<p class="eyebrow">This year's focus</p>`}
<h2 class="disp h2-panel">Keep the lanterns lit.</h2>
${figures
    ? html`<p>${f.title} Every gift also covers tea, shade, power and the stage.</p>
<div class="progress" role="img" aria-label="${f.raised} raised of ${f.goal}"><span class="w-${Math.round(f.percent / 10) * 10}"></span></div>
<p class="small-ink">${f.raised} raised of ${f.goal}</p>`
    : html`<p>A season of tea costs about ${donate.seasonOfTea}. That's every leaf poured for eight days and nights.</p>`}
<div class="give-act"><a class="btn btn-ink" href="/donate/">Donate to the camp</a><a class="lnk" href="/donate/#where">Where it goes</a></div>
</article>`;
}

function body() {
  return html`
<h1 class="sr-only">Camp Soft Landing: the Full Circle Teahouse and the Palenque Norte lecture series</h1>
${hero()}
${lights()}

<section class="sec gifts" aria-labelledby="gifts-h">
<div class="wrap">
<div class="gifts-top">
<div><p class="eyebrow" id="gifts-h">Two gifts, around the clock</p>
<p class="serif gifts-intro">Soft Landing is a collaborative, community-based art project and Burning Man camp. In Black Rock City we host a thoughtful speaker series and a 24-hour refuge in the dust.</p>
${facts(['Always free', 'Members from the Bay Area, Colorado and beyond'])}</div>
</div>
<div class="gift-grid">
<article class="gift">
<div class="gift-media">${picture('tea-tray', 'A bamboo gong fu tea tray with glass pitchers and celadon cups', { sizes: '(min-width: 1100px) 640px, (min-width: 900px) 50vw, 100vw' })}</div>
<div class="gift-text"><h2 class="serif gift-title">Full Circle Teahouse</h2><p class="body">Tea, a listening ear, and space for thoughtful conversation and connection. Gong fu style, on rugs and cushions, at every hour.</p><a class="lnk" href="/teahouse/">What to expect</a></div>
</article>
<article class="gift">
<div class="gift-media gift-pn">${picture('sign-pn', 'The blue Palenque Norte sign: visionary lecture series', { sizes: '(min-width: 1100px) 640px, (min-width: 900px) 50vw, 100vw' })}</div>
<div class="gift-text"><h2 class="serif gift-title">Palenque Norte</h2><p class="body">Talks and performances on altered states, psychedelic medicine and the mystical experience, with time for your questions.</p><a class="lnk" href="/palenque-norte/">About the series</a></div>
</article>
</div>
</div>
</section>

<section class="sec sec-alt day" aria-labelledby="day-h">
<div class="wrap">
<div class="day-head"><h2 class="disp" id="day-h">A day at Soft Landing</h2><p class="body">During burn week. The Teahouse pours around the clock from Sunday to Sunday, and the talks run ${dayRange(currentProgram)}.</p></div>
<ol class="day-list">${DAY.map(([icon, when, title, text]) => html`<li>${DAY_ICONS[icon]}<p class="eyebrow">${when}</p><h3 class="h3">${title}</h3><p class="body">${text}</p></li>`)}</ol>
</div>
</section>

<section class="sec pn-home" id="pn" aria-label="Palenque Norte">
<div class="wrap">${pnBlock()}</div>
</section>

<section class="sec-tight duo-sec" aria-label="Camp with us, and donate">
<div class="wrap duo">
<article class="join-card on-color">
${picture('build', 'A camper raises shade poles during build', { sizes: '(min-width: 900px) 200px, 100vw', cls: 'join-photo' })}
<div class="join-text">
${is.appsOpen
    ? html`<h2 class="disp h2-panel">Camp with us in ${site.campYear}.</h2><p>Applications close ${site.applications.closes}. Every new camper comes with a sponsor already in camp; returning campers skip straight to their pod.</p>`
    : html`<h2 class="disp h2-panel">Pour tea at 4am. You'll get it.</h2><p>Soft Landing is a service camp: we run a 24-hour teahouse and the Palenque Norte talks, and every camper takes shifts to make them happen. Applications for ${site.campYear} open in ${site.applications.opens}.</p>`}
${facts(['Six-hour shifts', 'All hands for Sunday strike', 'More shifts, lower dues'])}
<div class="join-act">
${is.appsOpen ? html`<a class="btn btn-ink" href="${membersUrl}">Apply for ${site.campYear}</a>` : html`<a class="btn btn-ink" href="/camp-with-us/">How joining works</a>`}
<a class="lnk" href="/camp-with-us/#meet">No sponsor yet? Meet us</a>
<a class="lnk m-only" href="${membersUrl}">Camper? Sign in</a>
</div>
</div>
</article>
${giveCard()}
</div>
</section>`;
}

export const pages = [{
  path: '/',
  render: (assets) => page({
    path: '/',
    title: 'Soft Landing',
    description: 'Camp Soft Landing at Burning Man: the Full Circle Teahouse, open 24 hours, and Palenque Norte, a visionary lecture series since 2003. Always free.',
    current: 'home',
    over: true,
    image: 'tea-pour',
    assets,
    body: body()
  })
}];
