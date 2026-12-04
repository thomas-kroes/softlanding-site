import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, is, programs, currentProgram, isUpcoming, mail } from '../content.js';
import { ICONS } from '../parts.js';
import { programGrid, talkDialog, voices, printButton, GLYPH } from '../pn.js';
import { talkCount, ics, items, talkIcs, featured, dayRange } from '../program.js';

const NUMBER = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
const daysWord = (program) => NUMBER[program.days.length] || String(program.days.length);
const shortRange = (program) => `${program.days[0].day} to ${program.days[program.days.length - 1].day}`;
// Every email sign-up on the site is the newsletter, in the footer.
const NEWSLETTER = '#ftr-news';

const PAST = ['Sasha and Ann Shulgin', 'Rick Doblin', 'Paul Stamets', 'Roland Griffiths', 'Alex and Allyson Grey', 'George Greer', 'Bruce Damer', 'Daniel Pinchbeck', 'Cory Doctorow', 'John Gilmore'];
const TOPICS = ['Psychedelic research', 'Harm reduction', 'Consciousness and the brain', 'Healing and bodywork', 'Spiritual practice', 'Building on the playa', 'Energy and off-grid tech', 'Community and care'];
// Mornings, afternoons and evenings, each in the colour of a program day.
const MOODS = [
  ['tue', 'practice', 'Mornings · from 9:30 am', 'Ceremony and movement', 'Sound bowls, cacao, yoga and meditation, to ease into another day in the dust.'],
  ['wed', 'talk', 'Afternoons · noon to 5 pm', 'Talks, about one an hour', "Researchers, healers, builders, Rangers and Burners share what they've learned, then take your questions."],
  ['thu', 'music', 'Evenings · from 6 pm', 'Music and shows', 'DJ sets, comedy, a talent show, and one big night that keeps going until 4am.']
];

const plainChips = (list) => html`<ul class="chips">${list.map((c) => html`<li class="chip">${c}</li>`)}</ul>`;

function programSection(program) {
  return html`<div class="pn-head-row">
<div class="sec-head">
<p class="eyebrow">This year's program</p>
<h2 class="disp" id="program-h">The week in the big tent</h2>
<p class="body pn-head-text"><span data-talk-hint hidden>Click any talk for more about it and the people giving it. </span>Times are playa time. There's barely any signal out there, so save a copy before you go.</p>
</div>
${isUpcoming(program) ? html`<div class="pn-actions"><a class="btn btn-ghost" href="/palenque-norte/${program.year}/program.ics">${ICONS.calendar}Add the week to your calendar</a>${printButton()}</div>` : ''}
</div>
${programGrid(program, { id: `program-${program.year}` })}
<p class="program-note">Every talk is also in the Burning Man guide. Dust and weather can move things around, so check the board at the tent.</p>`;
}

function explainer() {
  return html`<div class="sec-head pn-explain-head"><p class="eyebrow">Palenque Norte, explained</p><h2 class="disp" id="program-h">${daysWord(currentProgram)} days, three moods, one big tent.</h2>
<p class="lede">From ${dayRange(currentProgram)} of burn week, the big tent at Soft Landing fills up from morning until the small hours. It's all free and open to everyone, Burner or first-timer. Just wander in.</p></div>
<ol class="pn-moods">${MOODS.map(([day, icon, when, title, text]) => html`<li class="pn-mood on-color" data-day="${day}"><div class="pn-mood-top"><p class="eyebrow">${when}</p>${GLYPH(icon, 30)}</div><h3 class="h3">${title}</h3><p>${text}</p></li>`)}</ol>
<div class="pn-about">
<div class="card pn-topics"><h3 class="eyebrow">What the talks are about</h3><p class="body">Altered states, psychedelic medicine and the mystical experience, and everything they touch. Last year's program ranged from brain science to feeding Black Rock City.</p>${plainChips(TOPICS)}</div>
<dl class="card pn-facts">
<div><dt>on playa since</dt><dd>2003</dd></div>
<div><dt>of burn week</dt><dd>${shortRange(currentProgram)}</dd></div>
<div><dt>and open to everyone</dt><dd>Free</dd></div>
<div><dt>talks last year</dt><dd>${talkCount(currentProgram)}</dd></div>
</dl>
</div>
<div class="card pn-notify" id="notify">
<div class="pn-notify-copy">
<p class="eyebrow">Next program · burn week ${site.campYear}</p>
<h3 class="disp">Program announced in ${site.pnProgramOut}.</h3>
<p class="body">We post the full schedule about a month before the burn, and the newsletter tells you the day it's out. Until then, <a href="/palenque-norte/${currentProgram.year}/">here's the whole ${currentProgram.year} program</a>.</p>
</div>
<div class="pn-notify-act"><a class="btn btn-acc" href="${NEWSLETTER}">Get the newsletter</a></div>
</div>`;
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
  const speakState = is.appsOpen ? `The speaker call is open until ${site.speakerCall.closes}.` : `The speaker call opens in ${site.speakerCall.opens}.`;
  const years = Object.values(programs).sort((a, b) => b.year - a.year);
  return html`
<section class="phero pn-hero">
<div class="wrap phero-grid">
<div class="phero-copy">
<p class="eyebrow">Palenque Norte · visionary lecture series</p>
<h1 class="disp">A thoughtful speaker series, born on playa in 2003.</h1>
<p class="lede">Talks and performances on altered states, psychedelic medicine and the mystical experience, in the big tent at Soft Landing.<span class="pn-more"> Bring your questions. Mornings start with ceremony and movement; nights end on the dance floor.</span></p>
<ul class="chips pn-hero-chips"><li class="chip"><span class="dot" aria-hidden="true"></span>${dayRange(currentProgram)} of burn week</li><li class="chip"><span class="dot dot-olive" aria-hidden="true"></span>${site.address}</li><li class="chip"><span class="dot" aria-hidden="true"></span>Free and open to everyone</li></ul>
<div class="row pn-hero-cta"><a class="btn btn-acc" href="#program">${burn ? "See this year's program" : 'What happens in the big tent'}</a><a class="btn btn-ghost" href="#listen">Listen to past talks</a></div>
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
<div class="pn-head-row"><div class="sec-head"><p class="eyebrow">${burn ? 'Featured voices' : 'Last year in the big tent'}</p>
<h2 class="disp" id="voices-h">${burn ? 'A few voices from this year' : `A few voices from ${currentProgram.year}`}</h2></div>
${burn ? html`<a class="lnk" href="#program">Everyone is in the program above</a>` : html`<a class="lnk" href="/palenque-norte/${currentProgram.year}/">Everyone from ${currentProgram.year}</a>`}</div>
${voices(currentProgram)}
</div>
</section>

<section class="pn-follow" aria-labelledby="since-h">
<div class="wrap pn-duo">
<div class="card pn-since">
<p class="eyebrow">Since 2003</p>
<h2 class="disp" id="since-h">From the jungle to the Psychedelic Salon.</h2>
<p class="body">Palenque Norte began in 2003 as a reunion: friends from the Entheobotany Seminars in Palenque, Mexico, carried the talks north to Black Rock City. It's one of the oldest lecture series on the playa, and plenty of its talks live on in the Psychedelic Salon podcast. <a class="lnk" href="/our-story/#h-jungle">Read how it started</a></p>
<h3 class="eyebrow">Past speakers include</h3>
${plainChips(PAST)}
</div>
<div class="card pn-listen" id="listen">
<p class="eyebrow">Listen</p>
<h2 class="disp">Missed a talk?</h2>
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
<h2 class="disp" id="speak-h">Got something worth staying up for?</h2>
<p>We're choosing fewer, stronger talks for ${site.campYear}, with room for speakers from our own camp. ${speakState}</p>
${is.appsOpen ? speakOpen() : html`<p>The newsletter tells you when the call opens.</p><div class="row"><a class="btn btn-ink" href="${NEWSLETTER}">Get the newsletter</a></div>`}
<p class="pn-guide">[Link to the speaker guide]</p>
</div>
<dl class="pn-speak-list">
<div><dt>What we look for</dt><dd>Ideas you've lived with, told plainly, that people will still talk about at 4am</dd></div>
<div><dt>Format</dt><dd>[45] minutes plus questions, in the shaded tent</dd></div>
<div><dt>Dates</dt><dd>Applications open ${site.speakerCall.opens} and close ${site.speakerCall.closes}</dd></div>
<div><dt>Recording</dt><dd>Talks are recorded with your written OK</dd></div>
</dl>
</div>
</div>
</section>

<section class="pn-follow" aria-label="Recording, and helping out">
<div class="wrap grid-2">
<div class="card stack"><h2 class="h3">Recording and consent</h2><p class="body">Talks are recorded, and the venue says so at the door. We never film the audience, and some talks on sensitive subjects aren't recorded at all. [Link to how we handle photos and recordings.]</p></div>
<div class="card stack"><h2 class="h3">Help run it</h2><p class="body">Sound and A/V, recording and emcee shifts are real camp jobs. Campers pick them when they choose their shifts.</p><a class="lnk" href="/camp-with-us/">Camp with us</a></div>
</div>
</section>
${talkDialog(currentProgram, { upcoming: burn && isUpcoming(currentProgram), only: burn ? null : featured(currentProgram).map((x) => x.id) })}`;
}

function archiveBody(program) {
  return html`
<section class="phero">
<div class="wrap">
<div class="phero-copy">
<p class="eyebrow">Palenque Norte · ${program.year}</p>
<h1 class="disp">The ${program.year} program.</h1>
<p class="lede">${daysWord(program)} days in the big tent at ${program.where}, ${dayRange(program)}: ${talkCount(program)} talks, plus ceremonies, workshops, music and shows. Talks we recorded are on our <a href="${site.social.youtube}">YouTube channel</a>.</p>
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
      description: `Palenque Norte, the visionary lecture series at Camp Soft Landing since 2003: talks on altered states, psychedelic medicine and the mystical experience, ${dayRange(currentProgram)} of burn week. Free and open to everyone.`,
      current: 'pn',
      image: 'sign-pn',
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
        image: 'sign-pn',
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
