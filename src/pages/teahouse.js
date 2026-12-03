import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, donate } from '../content.js';
import { chips } from '../parts.js';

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

function body() {
  return html`
<section class="phero">
<div class="wrap phero-grid">
<div class="phero-copy">
<p class="eyebrow">Full Circle Teahouse</p>
<h1 class="disp">A 24-hour refuge in the dust.</h1>
<p class="lede">Open day and night, for eight days and nights. Come in out of the mayhem for a cup, a listening ear, or a quiet hour on the rugs.</p>
${chips([site.address, 'Sunday to Sunday', 'Always free'])}
</div>
<div class="phero-media">
${picture('tea-pour', 'Hands pouring tea into blue and white cups beside jars of loose-leaf tea', { eager: true, sizes: '(min-width: 900px) 45vw, 100vw' })}
</div>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="what-h">
<div class="wrap">
<div class="sec-head"><p class="eyebrow">What happens here</p><h2 class="disp" id="what-h">Tea, a listening ear, and somewhere soft to land.</h2></div>
<div class="three">
<div class="card"><h3 class="h3">Tea</h3><p class="body">Served gong fu style, one small cup at a time, by campers who'll tell you what's in the pot.</p></div>
<div class="card"><h3 class="h3">Conversation</h3><p class="body">Strangers become friends over the second pot. Or sit quietly; nobody minds.</p></div>
<div class="card"><h3 class="h3">Rest</h3><p class="body">Rugs, cushions and shade. If you're running on empty, ask about the sleep space.</p></div>
</div>
</div>
</section>

<section class="sec" aria-labelledby="menu-h">
<div class="wrap split">
<div class="sec-head"><p class="eyebrow">Tea menu</p><h2 class="disp" id="menu-h">What's in the pot</h2><p class="lede">The menu changes with what campers bring. Caffeine-free and calming blends are always on hand; just ask.</p>
${picture('tea-tray', 'A bamboo gong fu tea tray with glass pitchers and celadon cups', { cls: 'rounded', sizes: '(min-width: 900px) 35vw, 100vw' })}
</div>
<dl class="menu">${MENU.map(([name, text, tag]) => html`<div><dt>${name}</dt><dd>${text}</dd><dd class="tag">${tag}</dd></div>`)}</dl>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="agree-h">
<div class="wrap split">
<div class="stack">
<div class="sec-head"><p class="eyebrow">House agreements</p><h2 class="disp" id="agree-h">A few things we ask, so everyone can rest.</h2><p class="lede">These are the same words as the sign at the door.</p></div>
<figure>
${picture('sign-enso', 'The Full Circle Teahouse sign with its brushed ensō circle', { cls: 'rounded', sizes: '(min-width: 900px) 35vw, 100vw' })}
<figcaption>Closed for weather? We seal up in dust storms and reopen when it settles.</figcaption>
</figure>
</div>
<ol class="agreements">${AGREEMENTS.map(([a, b], i) => html`<li><span aria-hidden="true">0${i + 1}</span><span><strong>${a}</strong> ${b}</span></li>`)}</ol>
</div>
</section>

<section class="sec" aria-labelledby="good-h">
<div class="wrap">
<div class="sec-head"><p class="eyebrow">Before you come in</p><h2 class="disp" id="good-h">Good to know</h2><p class="lede">Open day and night, for eight days and nights, at ${site.address}. Always free.</p></div>
<div class="good">${GOOD.map(([h, t]) => html`<div><h3 class="h4">${h}</h3><p class="body">${t}</p></div>`)}</div>
</div>
</section>

<section class="sec sec-alt" aria-labelledby="lineage-h">
<div class="wrap split">
<div class="sec-head"><p class="eyebrow">Lineage</p><h2 class="disp" id="lineage-h">Why the circle is full.</h2></div>
<div class="prose lede">
<p>For years the teahouse has been where Rangers and other Burners land after a hard shift or a hard night. Campers credit it with helping inspire the community care Black Rock City has today. [Wording to check with the people who were there.]</p>
<p>[Second paragraph to come, once leadership settles the teahouse's name and the people who were there have checked the wording.]</p>
<p><a class="lnk" href="/our-story/">Read our story</a></p>
</div>
</div>
</section>

<section class="sec" aria-labelledby="serve-h">
<div class="wrap duo">
<div class="card stack">
<p class="eyebrow">Serve tea with us</p>
<h2 class="disp" id="serve-h">Every cup is poured by a camper.</h2>
<div class="roles">
<div><strong>Server</strong><span class="body">Brews and pours, and keeps the conversation kind</span></div>
<div><strong>Runner</strong><span class="body">Water, cups and kettles, so the server never stops</span></div>
<div><strong>Backup</strong><span class="body">On call for the shift, ready to step in</span></div>
</div>
<p class="body">Six-hour shifts, training on playa, and somebody experienced on every shift. Night shifts from Thursday to Sunday count one and a half.</p>
<div class="row"><a class="btn btn-acc" href="/camp-with-us/">Camp with us</a></div>
</div>
<div class="give-card on-color">
<p class="eyebrow">Keep the kettle on</p>
<h2 class="disp">A season of tea costs about ${donate.seasonOfTea}.</h2>
<p>That's every leaf poured for eight days and nights. One gift can cover it.</p>
<div class="row"><a class="btn btn-ink" href="/donate/?fund=tea#give">Donate to the tea fund</a></div>
</div>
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
