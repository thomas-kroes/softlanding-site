import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, is, programs, currentProgram, isUpcoming, mail, addressLabel } from '../content.js';
import { ICONS } from '../parts.js';
import { programGrid, talkDialog, voices, printButton, GLYPH } from '../pn.js';
import { unfilled } from '../lib/tbd.js';
import { facts } from '../parts.js';
import { talkCount, ics, items, talkIcs, featured, dayRange } from '../program.js';

const NUMBER = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
const daysWord = (program) => NUMBER[program.days.length] || String(program.days.length);
const shortRange = (program) => `${program.days[0].day} to ${program.days[program.days.length - 1].day}`;
// Every email sign-up on the site is the newsletter, at /newsletter/.
const NEWSLETTER = '/newsletter/';

const PAST = ['Sasha and Ann Shulgin', 'Rick Doblin', 'Paul Stamets', 'Roland Griffiths', 'Alex and Allyson Grey', 'George Greer', 'Bruce Damer', 'Daniel Pinchbeck', 'Cory Doctorow', 'John Gilmore'];
const TOPICS = ['Psychedelic research', 'Harm reduction', 'Consciousness and the brain', 'Healing and bodywork', 'Spiritual practice', 'Building on the playa', 'Energy and off-grid tech', 'Community and care'];
// Mornings, afternoons and evenings, each in the colour of a program day.
const MOODS = [
  ['tue', 'practice', 'Mornings · from 9:30 am', 'Ceremony and movement', 'Sound bowls, cacao, yoga and meditation, to ease into another day in the dust.'],
  ['wed', 'talk', 'Afternoons · noon to 5 pm', 'Talks, about one an hour', "Researchers, healers, builders, Rangers and Burners share what they've learned, then take your questions."],
  ['thu', 'music', 'Evenings · from 6 pm', 'Music and shows', 'DJ sets, comedy, a talent show, and one big night that runs into the early hours.']
];

const HERE = '/palenque-norte/index.html';

function programSection(program) {
  return html`<div class="pn-head-row">
<div class="sec-head">
<p class="eyebrow">This year's program</p>
<h2 class="disp" id="program-h">The week at Palenque Norte</h2>
<p class="body pn-head-text"><span data-talk-hint hidden>Click any talk for more about it and the people giving it. </span>Times are playa time. There's barely any signal out there, so save a copy before you go.</p>
</div>
${isUpcoming(program) ? html`<div class="pn-actions"><a class="btn btn-ghost" href="/palenque-norte/${program.year}/program.ics">${ICONS.calendar}Add the week to your calendar</a>${printButton()}</div>` : ''}
</div>
${programGrid(program, { id: `program-${program.year}` })}
<p class="program-note">Every talk is also in the Burning Man guide. Dust and weather can move things around, so check the board at the tent.</p>`;
}

// The next program. Until site.json says which month it comes out, the heading
// says how long before the burn.
function notify() {
  const known = !unfilled(HERE, site.pnProgramOut);
  return html`<div class="card pn-notify" id="notify">
<div class="pn-notify-copy">
${known && html`<p class="eyebrow">Next program · burn week ${site.campYear}</p>`}
<h3 class="disp h2-panel">${known ? `Program announced in ${site.pnProgramOut}.` : `The ${site.campYear} program comes out about a month before the burn.`}</h3>
<p class="body">${known ? 'We post the full schedule about a month before the burn, and the newsletter tells you the day it’s out.' : 'The newsletter tells you the day it’s out.'} Until then, <a href="/palenque-norte/${currentProgram.year}/">here's the whole ${currentProgram.year} program</a>.</p>
</div>
<div class="pn-notify-act"><a class="btn btn-acc" href="${NEWSLETTER}">Get the newsletter</a></div>
</div>`;
}

function explainer() {
  return html`<div class="sec-head pn-explain-head"><h2 class="disp" id="program-h">${daysWord(currentProgram)} days in one tent.</h2>
<p class="lede">From ${dayRange(currentProgram)} of burn week, the Palenque Norte tent at Soft Landing fills up from morning until the small hours. Everyone is welcome, first-timers included. Wander in.</p></div>
<ol class="pn-moods">${MOODS.map(([day, icon, when, title, text]) => html`<li class="pn-mood on-color" data-day="${day}"><div class="pn-mood-top"><p class="eyebrow">${when}</p>${GLYPH(icon, 30)}</div><h3 class="h3">${title}</h3><p>${text}</p></li>`)}</ol>
<div class="pn-about">
<div class="card pn-topics"><h3 class="eyebrow">What the talks are about</h3><p class="body">Altered states, psychedelic medicine and the mystical experience, and the subjects around them. Last year's program had ${talkCount(currentProgram)} talks, ranging from brain science to feeding Black Rock City.</p>${facts(TOPICS)}</div>
</div>
${notify()}`;
}

// While the speaker call is open: what to send, and where. Until a speaker
// form is connected, ideas come by email.
function speakOpen() {
  return html`<p>Send a working title, two or three sentences on the question and why it matters out here, and a short bio with one link to your work.</p>
<div class="row">${site.forms.speak
    ? html`<a class="btn btn-ink" href="${site.forms.speak}">Apply to speak</a>`
    : html`<a class="btn btn-ink" href="${mail('info')}">Email your idea to ${site.email.info}</a>`}</div>`;
}

function mainBody() {
  const burn = is.burnNear;
  const call = site.speakerCall;
  const opens = !unfilled(HERE, call.opens);
  const closes = !unfilled(HERE, call.closes);
  const speakState = is.appsOpen
    ? (closes ? `The speaker call is open until ${call.closes}.` : 'The speaker call is open.')
    : (opens ? `The speaker call opens in ${call.opens}.` : '');
  const dates = [opens && `open ${call.opens}`, closes && `close ${call.closes}`].filter(Boolean).join(' and ');
  const years = Object.values(programs).sort((a, b) => b.year - a.year);
  return html`
<section class="phero pn-hero">
<div class="wrap phero-grid">
<div class="phero-copy">
<p class="eyebrow">Palenque Norte · visionary lecture series</p>
<h1 class="disp">A speaker series born on the playa in 2003.</h1>
<p class="lede">Talks and performances on altered states, psychedelic medicine and the mystical experience, in the Palenque Norte tent at Soft Landing.<span class="pn-more"> Bring your questions. Mornings start with ceremony and movement; nights end on the dance floor.</span></p>
${facts([`${dayRange(currentProgram)} of burn week`, addressLabel, 'Open to everyone'], 'pn-hero-facts')}
<div class="row pn-hero-cta">${burn ? html`<a class="btn btn-acc" href="#program">See this year's program</a>` : html`<a class="btn btn-acc" href="/palenque-norte/${currentProgram.year}/">See the ${currentProgram.year} program</a>`}<a class="btn btn-ghost" href="#listen">Listen to past talks</a></div>
</div>
<div class="pn-media">
${picture('sign-pn', 'The blue Palenque Norte sign: visionary lecture series', { eager: true, cls: 'pn-arch', sizes: '(min-width: 900px) 420px, 80vw' })}
${picture('pn-screen', 'The words palenque norte projected inside the lit tent', { cls: 'pn-circle', sizes: '210px' })}
</div>
</div>
</section>

<section class="sec sec-alt pn-program" id="program" aria-labelledby="program-h">
<div class="wrap">${burn ? programSection(currentProgram) : explainer()}</div>
</section>

<section class="sec pn-voices" id="voices" aria-labelledby="voices-h">
<div class="wrap">
<div class="pn-head-row"><div class="sec-head"><h2 class="disp" id="voices-h">${burn ? 'A few voices from this year' : `A few voices from ${currentProgram.year}`}</h2></div>
${burn ? html`<a class="lnk" href="#program">Everyone is in the program above</a>` : html`<a class="lnk" href="/palenque-norte/${currentProgram.year}/">Everyone from ${currentProgram.year}</a>`}</div>
${voices(currentProgram)}
</div>
</section>

<section class="pn-follow" aria-labelledby="since-h">
<div class="wrap pn-duo">
<div class="card pn-since">
<p class="eyebrow">Since 2003</p>
<h2 class="disp h2-panel" id="since-h">From the jungle to the Psychedelic Salon.</h2>
<p class="body">Palenque Norte began in 2003 as a reunion: friends from the Entheobotany Seminars in Palenque, Mexico, carried the talks north to Black Rock City. It's one of the oldest lecture series on the playa, and plenty of its talks live on in the Psychedelic Salon podcast. <a class="lnk" href="/our-story/#h-jungle">Read how it started</a></p>
<h3 class="eyebrow">Past speakers include</h3>
${facts(PAST)}
</div>
<div class="card pn-listen" id="listen">
<h2 class="disp h2-panel">Missed a talk?</h2>
<ul class="pn-listen-links">
<li><a href="${site.listen.podcast}"><span><strong>Psychedelic Salon podcast</strong><span class="small">Recordings going back years</span></span>${ICONS.arrow}</a></li>
<li><a href="${site.social.youtube}"><span><strong>Video on our YouTube channel</strong><span class="small">Talks from recent years</span></span>${ICONS.arrow}</a></li>
</ul>
<ul class="chips pn-years" aria-label="Programs by year">${years.map((p) => html`<li><a class="chip" href="/palenque-norte/${p.year}/">${p.year}</a></li>`)}<li><a class="chip" href="${site.social.youtube}">Earlier years</a></li></ul>
</div>
</div>
</section>

<section class="pn-follow" id="speak" aria-labelledby="speak-h">
<div class="wrap">
<div class="pn-speak on-color">
<div class="pn-speak-copy">
<p class="eyebrow">Speak at Palenque Norte</p>
<h2 class="disp h2-panel" id="speak-h">Propose a talk worth staying up for.</h2>
<p>We're choosing fewer, stronger talks for ${site.campYear}, with room for speakers from our own camp. ${speakState}</p>
${is.appsOpen ? speakOpen() : html`<p>The newsletter tells you when the call opens.</p><div class="row"><a class="btn btn-ink" href="${NEWSLETTER}">Get the newsletter</a></div>`}
${!unfilled(HERE, call.guide) && html`<p class="pn-guide"><a href="${call.guide}">Read the speaker guide</a></p>`}
</div>
<dl class="pn-speak-list">
<div><dt>What we look for</dt><dd>Ideas you've lived with, told plainly, that people will still be talking about that night</dd></div>
${!unfilled(HERE, call.minutes) && html`<div><dt>Format</dt><dd>${call.minutes} minutes plus questions, in the shaded tent</dd></div>`}
${dates && html`<div><dt>Dates</dt><dd>Applications ${dates}</dd></div>`}
<div><dt>Recording</dt><dd>Talks are recorded with your written OK</dd></div>
</dl>
</div>
</div>
</section>

<section class="pn-follow" aria-label="Recording, and helping out">
<div class="wrap grid-2">
<div class="card stack"><h2 class="h3">Recording and consent</h2><p class="body">Talks are recorded, and the venue says so at the door. Speakers agree when they sign up to speak, we ask before we record anyone else, and some talks on sensitive subjects aren't recorded at all. [Link to how we handle photos and recordings.]</p></div>
<div class="card stack"><h2 class="h3">Help run it</h2><p class="body">Sound and A/V, recording and emceeing are camp jobs. Campers sign up for them along with their other shifts.</p><a class="lnk" href="/camp-with-us/">Camp with us</a></div>
</div>
</section>
${talkDialog(currentProgram, { upcoming: burn && isUpcoming(currentProgram), only: burn ? null : featured(currentProgram).map((x) => x.id) })}`;
}

function archiveBody(program) {
  return html`
<section class="phero archive-hero">
<div class="wrap">
<div class="phero-copy">
<p class="eyebrow">Palenque Norte · ${program.year}</p>
<h1 class="disp">The ${program.year} program.</h1>
<p class="lede">${daysWord(program)} days in the Palenque Norte tent at ${program.where}, ${dayRange(program)}: ${talkCount(program)} talks, plus ceremonies, workshops, music and shows. Talks we recorded are on our <a href="${site.social.youtube}">YouTube channel</a>.</p>
<div class="row pn-actions">${isUpcoming(program) ? html`<a class="btn btn-ghost" href="/palenque-norte/${program.year}/program.ics">${ICONS.calendar}Download the calendar</a>${printButton()}` : ''}<a class="lnk" href="/palenque-norte/">About Palenque Norte</a></div>
</div>
</div>
</section>
<section class="sec sec-alt pn-program" aria-label="Program">
<div class="wrap">
${programGrid(program, { id: `program-${program.year}`, headingLevel: 2 })}
<p class="program-note">Times are playa time.</p>
</div>
</section>
${talkDialog(program, { upcoming: isUpcoming(program) })}`;
}

export const pages = [
  {
    path: '/palenque-norte/',
    render: (assets) => page({
      path: '/palenque-norte/',
      title: 'Palenque Norte',
      description: `Palenque Norte, Camp Soft Landing’s lecture series since 2003: altered states, psychedelic medicine and mystical experience. Open to everyone.`,
      current: 'pn',
      card: 'palenque-norte',
      assets,
      body: mainBody()
    })
  },
  ...Object.values(programs).flatMap((program) => [
    {
      path: `/palenque-norte/${program.year}/`,
      render: (assets) => page({
        path: `/palenque-norte/${program.year}/`,
        title: `Palenque Norte ${program.year}`,
        description: `The full ${program.year} Palenque Norte program at Camp Soft Landing, Burning Man: every talk, ceremony, workshop and set, ${dayRange(program)}.`,
        current: 'pn',
        card: 'palenque-norte',
        assets,
        body: archiveBody(program)
      })
    },
    // Calendars only for the coming burn's program: the week, and one small
    // file per item for "Add to my calendar" in the talk details.
    ...(isUpcoming(program) ? [
      { path: `/palenque-norte/${program.year}/program.ics`, body: ics(program, site.origin) },
      ...items(program).map((x) => ({ path: talkIcs(program, x.id), body: ics(program, site.origin, [x.id]) }))
    ] : [])
  ])
];
