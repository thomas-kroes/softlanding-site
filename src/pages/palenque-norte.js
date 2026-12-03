import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, is, programs, currentProgram } from '../content.js';
import { chips, emailForm, ICONS } from '../parts.js';
import { programGrid, talkDialog, voices } from '../pn.js';
import { talkCount, ics } from '../program.js';

const PAST = ['Rick Doblin', 'Roland Griffiths', 'George Greer', 'Bruce Damer', 'Daniel Pinchbeck', 'Cory Doctorow', 'John Gilmore'];
const TOPICS = ['Psychedelic research', 'Harm reduction', 'Consciousness and the brain', 'Healing and bodywork', 'Spiritual practice', 'Building on the playa', 'Energy and off-grid tech', 'Community and care'];

function programSection(program) {
  return html`<div class="sec-head">
<p class="eyebrow">Burn week ${program.year} · ${program.where}</p>
<h2 class="disp" id="program-h">The program</h2>
<p class="lede">Tuesday to Friday in the big tent. Pick a talk for more about it and the people giving it.</p>
<div class="row"><a class="btn btn-ghost" href="/palenque-norte/${program.year}/program.ics">${ICONS.calendar}Add the week to your calendar</a></div>
</div>
${programGrid(program, { id: `program-${program.year}` })}
<p class="program-note">Times are playa time. Every talk is also in the Burning Man guide. Dust and weather can move things around, so check the board at the tent.</p>`;
}

function explainer() {
  return html`<div class="sec-head"><p class="eyebrow">Palenque Norte, explained</p><h2 class="disp" id="program-h">Four days, three moods, one big tent.</h2>
<p class="lede">From Tuesday to Friday of burn week, the big tent at Soft Landing fills up from morning until the small hours. It's all free and open to everyone, Burner or first-timer. Just wander in.</p></div>
<div class="pillars">
<div class="pillar card">${ICONS.sun}<p class="eyebrow">Mornings · from 9:30 am</p><h3 class="h3">Ceremony and movement</h3><p class="body">Sound bowls, cacao, yoga and meditation, to ease into another day in the dust.</p></div>
<div class="pillar card">${ICONS.tent}<p class="eyebrow">Afternoons · noon to 5 pm</p><h3 class="h3">Talks, about one an hour</h3><p class="body">Researchers, healers, builders, Rangers and Burners share what they've learned, then take your questions.</p></div>
<div class="pillar card">${ICONS.lantern}<p class="eyebrow">Evenings · from 6 pm</p><h3 class="h3">Music and shows</h3><p class="body">DJ sets, comedy, a talent show, and one big night that keeps going until 4am.</p></div>
</div>
<div class="split mt-lg">
<div class="stack"><h3 class="h3">What the talks are about</h3><p class="body">Altered states, psychedelic medicine and the mystical experience, and everything they touch. Last year's program ranged from brain science to feeding Black Rock City.</p>${chips(TOPICS)}</div>
<dl class="facts">
<div><dt>talks in the dust since</dt><dd>2002</dd></div>
<div><dt>days, Tuesday to Friday of burn week</dt><dd>4</dd></div>
<div><dt>and open to everyone</dt><dd>Free</dd></div>
<div><dt>talks last year</dt><dd>${talkCount(currentProgram)}</dd></div>
</dl>
</div>
<div class="card stack mt-lg" id="notify">
<p class="eyebrow">Next program · burn week ${site.campYear}</p>
<h3 class="h3">Program announced in ${site.pnProgramOut}.</h3>
<p class="body">We post the full schedule about a month before the burn. Leave your email and we'll send it the day it's out. Until then, <a href="/palenque-norte/${currentProgram.year}/">here's the whole ${currentProgram.year} program</a>.</p>
${emailForm({ id: 'pn-notify', label: 'Email me the program', button: 'Notify me', action: site.forms.programNotify })}
</div>`;
}

function mainBody() {
  const burn = is.burnNear;
  const speakState = is.appsOpen ? `The speaker call is open until ${site.speakerCall.closes}.` : `The speaker call opens in ${site.speakerCall.opens}.`;
  return html`
<section class="phero">
<div class="wrap phero-grid">
<div class="phero-copy">
<p class="eyebrow">Palenque Norte · visionary lecture series</p>
<h1 class="disp">A thoughtful speaker series, born on playa in 2002.</h1>
<p class="lede">Talks and performances on altered states, psychedelic medicine and the mystical experience, in the big tent at Soft Landing. Bring your questions. Mornings start with ceremony and movement; nights end on the dance floor.</p>
${chips(['Tuesday to Friday of burn week', site.address, 'Free and open to everyone'])}
<div class="row"><a class="btn btn-acc" href="#program">${burn ? "See this year's program" : 'What happens in the big tent'}</a><a class="lnk" href="#listen">Listen to past talks</a></div>
</div>
<div class="phero-media">
${picture('sign-pn', 'The blue Palenque Norte sign: visionary lecture series', { eager: true, sizes: '(min-width: 900px) 45vw, 100vw' })}
${picture('pn-screen', 'The words palenque norte projected inside the lit tent', { cls: 'inset', sizes: '(min-width: 900px) 20vw, 40vw' })}
</div>
</div>
</section>

<section class="sec sec-alt" id="program" aria-labelledby="program-h">
<div class="wrap">${burn ? programSection(currentProgram) : explainer()}</div>
</section>

<section class="sec" id="voices" aria-labelledby="voices-h">
<div class="wrap">
<div class="sec-head"><p class="eyebrow">${burn ? 'Featured voices' : 'Last year in the big tent'}</p>
<h2 class="disp" id="voices-h">${burn ? 'A few voices from this year' : `A few voices from ${currentProgram.year}`}</h2>
${burn ? html`<a class="lnk" href="#program">Everyone is in the program above</a>` : html`<a class="lnk" href="/palenque-norte/${currentProgram.year}/">See the whole ${currentProgram.year} program</a>`}</div>
${voices(currentProgram)}
</div>
</section>

<section class="sec sec-alt" aria-labelledby="since-h">
<div class="wrap split">
<div class="stack">
<div class="sec-head"><p class="eyebrow">Since 2002</p><h2 class="disp" id="since-h">From Podville to the Psychedelic Salon.</h2>
<p class="lede">Palenque Norte was born on playa in 2002, out of the Entheobotany conferences and Podville, and grew into one of the longest-running talk series in Black Rock City. Plenty of those talks live on in the Psychedelic Salon podcast.</p></div>
<h3 class="eyebrow">Past speakers include</h3>
<p class="names">${PAST.map((n) => html`<span>${n}</span>`)}</p>
</div>
<div class="stack" id="listen">
<p class="eyebrow">Listen</p>
<h2 class="disp">Missed a talk?</h2>
<div class="listen">
<a href="${site.listen.podcast}"><span><strong>Psychedelic Salon podcast</strong><span class="small">Recordings going back years</span></span>${ICONS.arrow}</a>
<a href="${site.social.youtube}"><span><strong>Video on our YouTube channel</strong><span class="small">Talks from recent years</span></span>${ICONS.arrow}</a>
<a href="/palenque-norte/${currentProgram.year}/"><span><strong>The ${currentProgram.year} program</strong><span class="small">Every talk, ceremony and set</span></span>${ICONS.arrow}</a>
</div>
</div>
</div>
</section>

<section class="sec" id="speak" aria-labelledby="speak-h">
<div class="wrap split">
<div class="sec-head"><p class="eyebrow">Speak at Palenque Norte</p><h2 class="disp" id="speak-h">Got something worth staying up for?</h2>
<p class="lede">We're choosing fewer, stronger talks for ${site.campYear}, with room for speakers from our own camp. ${speakState}</p>
${is.appsOpen && site.forms.speak
    ? html`<div class="row"><a class="btn btn-acc" href="${site.forms.speak}">Apply to speak</a></div>`
    : emailForm({ id: 'speak-notify', label: 'Email me when the speaker call opens', button: 'Notify me', action: site.forms.programNotify })}
</div>
<dl class="deflist">
<dt>What we look for</dt><dd>Ideas you've lived with, told plainly, that people will still talk about at 4am</dd>
<dt>Format</dt><dd>[45] minutes plus questions, in the shaded tent</dd>
<dt>Dates</dt><dd>Applications open ${site.speakerCall.opens} and close ${site.speakerCall.closes}</dd>
<dt>Recording</dt><dd>Talks are recorded with your written OK</dd>
</dl>
</div>
</section>

<section class="sec sec-alt" aria-label="Recording, and helping out">
<div class="wrap grid-2">
<div class="card stack"><h2 class="h3">Recording and consent</h2><p class="body">Talks are recorded, and the venue says so at the door. We never film the audience, and some talks on sensitive subjects aren't recorded at all. [Link to how we handle photos and recordings.]</p></div>
<div class="card stack"><h2 class="h3">Help run it</h2><p class="body">Sound and A/V, recording and emcee shifts are real camp jobs. Campers pick them when they choose their shifts.</p><a class="lnk" href="/camp-with-us/">Camp with us</a></div>
</div>
</section>
${talkDialog(currentProgram)}`;
}

function archiveBody(program) {
  return html`
<section class="phero">
<div class="wrap">
<div class="phero-copy">
<p class="eyebrow">Palenque Norte · ${program.year}</p>
<h1 class="disp">The ${program.year} program.</h1>
<p class="lede">Four days in the big tent at ${program.where}: ${talkCount(program)} talks, plus ceremonies, workshops, music and shows. Talks we recorded are on our <a href="${site.social.youtube}">YouTube channel</a>.</p>
<div class="row"><a class="btn btn-ghost" href="/palenque-norte/${program.year}/program.ics">${ICONS.calendar}Download the calendar</a><a class="lnk" href="/palenque-norte/">About Palenque Norte</a></div>
</div>
</div>
</section>
<section class="sec sec-alt" aria-label="Program">
<div class="wrap">
${programGrid(program, { id: `program-${program.year}`, headingLevel: 2 })}
<p class="program-note">Times are playa time.</p>
</div>
</section>
${talkDialog(program)}`;
}

export const pages = [
  {
    path: '/palenque-norte/',
    render: (assets) => page({
      path: '/palenque-norte/',
      title: 'Palenque Norte',
      description: 'Palenque Norte, the visionary lecture series at Camp Soft Landing since 2002: talks on altered states, psychedelic medicine and the mystical experience, Tuesday to Friday of burn week. Free and open to everyone.',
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
        description: `The full ${program.year} Palenque Norte program at Camp Soft Landing, Burning Man: every talk, ceremony, workshop and set, Tuesday to Friday.`,
        current: 'pn',
        image: 'sign-pn',
        assets,
        body: archiveBody(program)
      })
    },
    { path: `/palenque-norte/${program.year}/program.ics`, body: ics(program, site.origin) }
  ])
];
