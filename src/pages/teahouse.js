import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, donate } from '../content.js';
import { chips, ICONS } from '../parts.js';

const WHAT = [
  [ICONS.cup, 'Tea', "Served gong fu style, one small cup at a time, by campers who'll tell you what's in the pot."],
  [ICONS.talk, 'Conversation', 'Strangers become friends over the second pot. Or sit quietly; nobody minds.'],
  [ICONS.rest, 'Rest', "Rugs, cushions and shade. If you're running on empty, ask about the sleep space."]
];

const MENU = [
  ['Deep Heaven', 'A calming herbal blend with valerian, for the end of a long night. On request.', 'Caffeine-free'],
  ['Tulsi rose', 'Bright and floral. Holy basil and rose petals, good at any hour.', 'Caffeine-free'],
  ['Puer', 'Earthy and aged, poured many times over. A 3am companion.', 'Caffeinated'],
  ['And more', "[Oolongs, greens and campers' house blends from the 2027 menu.]", 'Ask your server']
];

const AGREEMENTS = [
  ['Ask first.', 'Before you touch, photograph or join someone.'],
  ['No food or alcohol up front.', 'Keep the rugs clean for the next person.'],
  ['No performances.', 'This is the quiet tent; Palenque Norte is next door.'],
  ['No sex.', 'Find somewhere else to get cozy.']
];

const GOOD = [
  ['Caffeine-free, always', 'Calming, caffeine-free blends are always on hand. Just ask.'],
  ['Getting in', '[Step-free entrance? Shade and seating for wheelchairs? Bike parking? Check with the Teahouse leads.]'],
  ['Dust storms', 'We seal up in a storm and reopen when it settles.'],
  ['A hard night?', 'Tell whoever is pouring. [Who to find after hours, and where.]']
];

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
${chips([site.address, 'Sunday to Sunday', 'Always free'], '', { dots: [null, 'dot-olive'] })}
</div>
</section>

<section class="sec" aria-labelledby="what-h">
<div class="wrap th-what">
<div class="sec-head"><p class="eyebrow">What happens here</p><h2 class="disp" id="what-h">Tea, a listening ear, and somewhere soft to land.</h2></div>
<div class="th-cards">${WHAT.map(([icon, h, t]) => html`<div class="card">${icon}<h3 class="h3">${h}</h3><p class="body">${t}</p></div>`)}</div>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="menu-h">
<div class="wrap">
<div class="head-row">
<div class="sec-head"><p class="eyebrow">Tea menu</p><h2 class="disp" id="menu-h">What's in the pot</h2></div>
<p class="body">The menu changes with what campers bring. Caffeine-free and calming blends are always on hand; just ask.</p>
</div>
<dl class="th-tiles on-color">${MENU.map(([name, text, tag]) => html`<div><dt>${name}</dt><dd>${text}</dd><dd class="th-tag">${tag}</dd></div>`)}</dl>
</div>
</section>

<section class="sec" aria-labelledby="agree-h">
<div class="wrap th-agree">
<div class="th-agree-copy">
<div class="sec-head"><p class="eyebrow">House agreements</p><h2 class="disp" id="agree-h">A few things we ask, so everyone can rest.</h2><p class="body">These are the same words as the sign at the door.</p></div>
<ol class="agreements">${AGREEMENTS.map(([a, b], i) => html`<li><span aria-hidden="true">0${i + 1}</span><span><strong>${a}</strong> ${b}</span></li>`)}</ol>
</div>
<figure class="th-sign">
${picture('sign-enso', 'The Full Circle Teahouse sign with its brushed ensō circle', { cls: 'arch', sizes: '(min-width: 900px) 40vw, 100vw' })}
<figcaption class="th-callout">${ICONS.wind}<span><strong>Closed for weather?</strong> We seal up in dust storms and reopen when it settles.</span></figcaption>
</figure>
</div>
</section>

<section class="sec sec-cont" aria-labelledby="good-h">
<div class="wrap">
<div class="head-row">
<div class="sec-head"><p class="eyebrow">Before you come in</p><h2 class="disp h2-48" id="good-h">Good to know</h2></div>
<p class="body">Open day and night, for eight days and nights, at ${site.address}. Always free.</p>
</div>
<ul class="good">${GOOD.map(([h, t]) => html`<li><h3 class="h4">${h}</h3><p class="body">${t}</p></li>`)}</ul>
</div>
</section>

<section class="sec sec-cont" aria-labelledby="lineage-h">
<div class="wrap">
<div class="th-lineage">
<div class="sec-head"><p class="eyebrow">Lineage</p><h2 class="disp h2-48" id="lineage-h">Why the circle is full.</h2></div>
<div class="prose body">
<p>The teahouse began in 2011 as the Saraswati Tea House, at Camp Above the Limit, the camp that became Soft Landing. Some campers there were Green Dot Rangers, and they kept seeing people who needed a calm place to rest, drink water and be looked after before things got hard. That first year it poured almost 1,000 gallons of tea and water.</p>
<p>Off the playa it became the Full Circle Tea House. When MAPS opened the Zendo Project in 2012, our co-founder Annie Oak taught at its very first volunteer training, and the Zendo's training manual credits the Full Circle Tea House manual for its code of ethics and its compassionate listening. Care doesn't have to start at a crisis. It can start with rest, water and someone who listens.</p>
<p><a class="lnk" href="/our-story/#h-tea">Read the teahouse's story</a></p>
</div>
</div>
</div>
</section>

<section class="sec sec-cont" aria-labelledby="serve-h">
<div class="wrap th-duo">
<article class="th-serve on-color">
<p class="eyebrow">Serve tea with us</p>
<h2 class="disp h2-52" id="serve-h">Every cup is poured by a camper.</h2>
<ul class="th-roles">${ROLES.map(([r, t]) => html`<li><strong>${r}</strong><span>${t}</span></li>`)}</ul>
<p>Six-hour shifts, training on playa, and somebody experienced on every shift. Night shifts from Thursday to Sunday count one and a half.</p>
<a class="btn btn-ink" href="/camp-with-us/">Camp with us</a>
</article>
<article class="give-card th-give on-color" aria-labelledby="kettle-h">
<p class="eyebrow">Keep the kettle on</p>
<h2 class="disp" id="kettle-h">A season of tea costs about ${donate.seasonOfTea}.</h2>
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
    description: 'The Full Circle Teahouse at Camp Soft Landing: a 24-hour refuge in the dust at Burning Man. Tea served gong fu style, a listening ear and somewhere soft to land. Always free.',
    current: 'teahouse',
    image: 'tea-pour',
    assets,
    body: body()
  })
}];
