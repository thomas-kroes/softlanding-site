import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { donate, teahouse, addressLabel } from '../content.js';
import { facts, ICONS } from '../parts.js';
import { unfilled } from '../lib/tbd.js';

const HERE = '/teahouse/index.html';

const WHAT = [
  [ICONS.cup, 'Tea', "Served gong fu style, one small cup at a time, by campers who'll tell you what's in the pot."],
  [ICONS.talk, 'Conversation', 'Strangers become friends over the second pot. Or sit quietly; nobody minds.'],
  [ICONS.rest, 'Rest', "Rugs, cushions and shade. If you're running on empty, ask about the sleep space."]
];

const MENU = [
  ['Deep Heaven', 'A calming herbal blend with valerian, for the end of a long night. On request.', 'Caffeine-free'],
  ['Tulsi rose', 'Bright and floral. Holy basil and rose petals, good at any hour.', 'Caffeine-free'],
  ['Puer', 'Earthy and aged, poured many times over. A 3am companion.', 'Caffeinated']
];

const AGREEMENTS = [
  ['Ask first.', 'Before you touch, photograph or join someone.'],
  ['No food or alcohol up front.', 'Keep the rugs clean for the next person.'],
  ['No performances.', 'This is the quiet tent; Palenque Norte is next door.'],
  ['No sex.', 'Find somewhere else to get cozy.']
];

// The rest of the menu, and the practical notes, come from teahouse.json and
// show once they are written.
const menu = () => (unfilled(HERE, teahouse.menuMore) ? MENU : [...MENU, ['And more', teahouse.menuMore, 'Ask your server']]);

function goodToKnow() {
  const notes = [];
  if (!unfilled(HERE, teahouse.gettingIn)) notes.push(['Getting in', teahouse.gettingIn]);
  if (!unfilled(HERE, teahouse.hardNight)) notes.push(['A hard night?', `Tell whoever is pouring. ${teahouse.hardNight}`]);
  return notes.length > 0 && html`<section class="sec sec-cont" aria-labelledby="good-h">
<div class="wrap">
<div class="sec-head"><h2 class="disp" id="good-h">Good to know</h2></div>
<ul class="good">${notes.map(([h, t]) => html`<li><h3 class="h4">${h}</h3><p class="body">${t}</p></li>`)}</ul>
</div>
</section>`;
}

const ROLES = [
  ['Server', 'Brews and pours, and keeps the conversation kind'],
  ['Runner', 'Water, cups and kettles, so the server never stops'],
  ['Backup', 'On call for the shift, ready to step in']
];

function body() {
  return html`
<section class="hero hero-page on-photo" aria-labelledby="th-title">
${picture('tea-pour', 'Hands pouring tea into blue and white cups beside jars of loose-leaf tea', { eager: true, sizes: '100vw' })}
<div class="wrap hero-copy">
<p class="eyebrow">Full Circle Teahouse</p>
<h1 class="disp" id="th-title">A 24-hour refuge in the dust.</h1>
<p class="lede">Open day and night, for eight days and nights. Come in out of the mayhem for a cup, a listening ear, or a quiet hour on the rugs.</p>
${facts([addressLabel, 'Sunday to Sunday', 'Always free'])}
</div>
</section>

<section class="sec" aria-labelledby="what-h">
<div class="wrap th-what">
<div class="sec-head"><h2 class="disp" id="what-h">Tea, a listening ear, and somewhere soft to land.</h2></div>
<div class="th-cards">${WHAT.map(([icon, h, t]) => html`<div class="card">${icon}<h3 class="h3">${h}</h3><p class="body">${t}</p></div>`)}</div>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="menu-h">
<div class="wrap">
<div class="head-row">
<div class="sec-head"><h2 class="disp" id="menu-h">What's in the pot</h2></div>
<p class="body">The menu changes with what campers bring. Caffeine-free and calming blends are always on hand; just ask.</p>
</div>
<dl class="th-tiles on-color">${menu().map(([name, text, tag]) => html`<div><dt>${name}</dt><dd>${text}</dd><dd class="th-tag">${tag}</dd></div>`)}</dl>
</div>
</section>

<section class="sec" aria-labelledby="agree-h">
<div class="wrap th-agree">
<div class="th-agree-copy">
<div class="sec-head"><h2 class="disp" id="agree-h">A few things we ask, so everyone can rest.</h2><p class="body">These are the same words as the sign at the door.</p></div>
<ul class="agreements">${AGREEMENTS.map(([a, b]) => html`<li><strong>${a}</strong> ${b}</li>`)}</ul>
</div>
<figure class="th-sign">
${picture('sign-enso', 'The Full Circle Teahouse sign with its brushed ensō circle', { cls: 'arch', sizes: '(min-width: 900px) 40vw, 100vw' })}
<figcaption class="th-callout">${ICONS.wind}<span><strong>Closed for weather?</strong> We seal up in dust storms and reopen when it settles.</span></figcaption>
</figure>
</div>
</section>

${goodToKnow()}

<section class="sec sec-cont" aria-labelledby="lineage-h">
<div class="wrap">
<div class="th-lineage">
<div class="sec-head"><h2 class="disp" id="lineage-h">Where the Teahouse came from</h2></div>
<div class="prose body">
<p>The teahouse began in 2011 as the Saraswati Tea House, at Camp Above the Limit, the camp that became Soft Landing. Some campers there were Green Dot Rangers, and they kept seeing people who needed a calm place to rest, drink water and be looked after before things got hard. That first year it poured almost 1,000 gallons of tea and water.</p>
<p>Off the playa it became the Full Circle Tea House. When MAPS (the Multidisciplinary Association for Psychedelic Studies) opened the Zendo Project in 2012, our co-founder Annie Oak taught at its very first volunteer training, and the Zendo's training manual credits the Full Circle Tea House manual for its code of ethics and its compassionate listening. Care can start before a crisis, with rest, water and someone who listens.</p>
<p><a class="lnk" href="/our-story/#h-tea">Read the teahouse's story</a></p>
</div>
</div>
</div>
</section>

<section class="sec sec-cont" aria-labelledby="serve-h">
<div class="wrap th-duo">
<article class="th-serve on-color">
<p class="eyebrow">Serve tea with us</p>
<h2 class="disp h2-panel" id="serve-h">Every cup is poured by a camper.</h2>
<ul class="th-roles">${ROLES.map(([r, t]) => html`<li><strong>${r}</strong><span>${t}</span></li>`)}</ul>
<p>Six-hour shifts, training on playa, and somebody experienced on every shift. Some shifts earn a premium.</p>
<a class="btn btn-ink" href="/camp-with-us/">Camp with us</a>
</article>
<article class="give-card th-give on-color" aria-labelledby="kettle-h">
<p class="eyebrow">Keep the kettle on</p>
<h2 class="disp h2-panel" id="kettle-h">A season of tea costs about ${donate.seasonOfTea}.</h2>
<p>That's every leaf poured for eight days and nights. One gift can cover it.</p>
<a class="btn btn-ink" href="/donate/?fund=tea#give">Donate to the tea fund</a>
</article>
</div>
</section>`;
}

export const pages = [{
  path: '/teahouse/',
  render: (assets) => page({
    path: '/teahouse/',
    title: 'Full Circle Teahouse',
    description: 'The Full Circle Teahouse at Camp Soft Landing: a 24-hour refuge at Burning Man. Gong fu tea, a listening ear and somewhere soft to land. Always free.',
    current: 'teahouse',
    image: 'tea-pour',
    assets,
    body: body()
  })
}];
