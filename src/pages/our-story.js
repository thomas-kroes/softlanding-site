import { html, lines } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, story, mail } from '../content.js';

function entry(item) {
  const yearCls = item.year.length > 4 ? 'tl-year long' : 'tl-year';
  const dot = item.kind === 'big' ? 'tl-dot big' : item.kind === 'next' ? 'tl-dot next' : 'tl-dot';
  const text = item.kind === 'next'
    ? html`Applications open in ${site.applications.opens}. <a class="lnk" href="/camp-with-us/">Camp with us</a>`
    : item.text;
  const content = item.kind === 'story'
    ? html`<div class="tl-story"><div><p class="eyebrow">A story worth telling</p><strong>${item.title}</strong><span class="body">${text}</span></div>${picture(item.image, item.alt, { sizes: '(min-width: 901px) 200px, 100vw' })}</div>`
    : html`<strong>${item.title}</strong><span class="body">${text}</span>`;
  return html`<li><span class="${yearCls}">${item.year}</span><span class="tl-rail" aria-hidden="true"><span class="${dot}"></span></span><span class="tl-body">${content}</span></li>`;
}

function decade(d) {
  return html`<div class="decade" id="${d.id}">
<div class="decade-side">
<h3>${d.decade}</h3>
<p class="body">${d.summary}</p>
<figure>${picture(d.image, d.alt, { sizes: '(min-width: 901px) 380px, 100vw' })}<figcaption>${d.caption}</figcaption></figure>
<dl class="decade-facts">${d.facts.map(([k, v]) => html`<div><dt>${k}</dt><dd>${lines(v)}</dd></div>`)}</dl>
</div>
<ol class="tl">${d.items.map(entry)}</ol>
</div>`;
}

function body() {
  return html`
<section class="phero story-hero">
<div class="wrap story-hero-grid">
<div class="phero-copy">
<p class="eyebrow">Our story</p>
<h1 class="disp">A place to rest, talk and think, in the middle of Black Rock City.</h1>
<p class="lede">Soft Landing is a collaborative, community-based art project and Burning Man camp, with members in the Bay Area, Colorado and well beyond. We value cooperation, transparency, creativity and radical self-reliance.</p>
<nav class="jump" aria-label="On this page"><a href="#today">Camp today</a><a href="#history">History, 2002 to now</a></nav>
</div>
<figure class="arch-fig">${picture('dusk-camp', 'Sunrise over camp and the mountains beyond', { eager: true, sizes: '(min-width: 901px) 40vw, 100vw' })}<figcaption>Sunrise over camp</figcaption></figure>
</div>
</section>

<section class="sec story-today" id="today" aria-labelledby="today-h">
<div class="wrap">
<div class="today-grid">
<div class="card today-card">
<p class="eyebrow">Camp today</p>
<h2 class="disp" id="today-h">A do-ocracy, with a lot of care.</h2>
<p class="body">Every one of us lives in a pod: a small crew that camps, cooks and looks out for each other. A leadership team keeps the whole thing moving, and a Community Care Team is there when something goes wrong.</p>
<p class="body today-care">Need the Community Care Team? Write to <a class="lnk" href="${mail('care')}">${site.email.care}</a></p>
</div>
<dl class="today-stats" aria-label="Soft Landing in numbers">${story.stats.map(([n, label]) => html`<div><dt>${label}</dt><dd>${n}</dd></div>`)}</dl>
</div>
<h3 class="eyebrow promises-h">What we're here for: three promises</h3>
<ol class="promises">${story.promises.map((p, i) => html`<li><span>0${i + 1}</span><strong>${p}</strong></li>`)}</ol>
</div>
</section>

<section class="sec sec-alt story-history" id="history" aria-labelledby="history-h">
<div class="wrap history">
<div class="history-title"><p class="eyebrow">History</p><h2 class="disp" id="history-h">Twenty-odd years of tea and talk.</h2></div>
<div class="history-intro"><p class="body">From a lecture series in the dust to a 24-hour teahouse and more than a hundred campers. Every year gets a line, and an address when we know it.</p>
<nav class="jump" aria-label="Jump to a decade">${story.decades.map((d) => html`<a href="#${d.id}">${d.decade}</a>`)}</nav>
</div>
<div class="decades">${story.decades.map(decade)}</div>
<aside class="there" aria-labelledby="there-h"><h3 class="h4" id="there-h">Were you there?</h3><p class="body">Send us a line, a photo or a correction. We'll add it to the year.</p><a class="lnk" href="${mail('info')}">${site.email.info}</a></aside>
</div>
</section>

<section class="sec story-next" aria-labelledby="next-h">
<div class="wrap">
<div class="next-card">
<div class="next-copy">
<p class="eyebrow">The next chapter</p>
<h2 class="disp" id="next-h">Pour tea at 4am. You'll get it.</h2>
<p>Camp with us, or help from home and keep the lanterns lit for next year.</p>
</div>
<div class="row"><a class="btn btn-ink" href="/camp-with-us/">Camp with us</a><a class="btn btn-ink-line" href="/donate/">Donate</a></div>
</div>
</div>
</section>`;
}

export const pages = [{
  path: '/our-story/',
  render: (assets) => page({
    path: '/our-story/',
    title: 'Our story',
    description: 'The story of Camp Soft Landing: from Palenque Norte, a lecture series on playa since 2002, to a 24-hour teahouse and about 150 campers at Burning Man.',
    current: 'story',
    image: 'dusk-camp',
    assets,
    body: body()
  })
}];
