import { html, lines, raw } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { site, story, mail } from '../content.js';

const CHEVRON = raw('<svg class="ic" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const THREAD = Object.fromEntries(story.history.threads);

// One highlight on the timeline. Its dot takes the colour of its thread:
// Palenque Norte, the Teahouse or the camp.
function entry(item) {
  const yearCls = /\s/.test(item.year) ? 'tl-year long' : 'tl-year';
  const dot = item.kind === 'big' ? 'tl-dot big' : item.kind === 'next' ? 'tl-dot next' : 'tl-dot';
  const thread = item.thread ? html`<span class="sr-only">${THREAD[item.thread]}: </span>` : '';
  const text = item.kind === 'next'
    ? html`Applications open in ${site.applications.opens}. <a class="lnk" href="/camp-with-us/">Camp with us</a>`
    : item.text;
  const content = item.kind === 'story'
    ? html`<div class="tl-story"><div><p class="eyebrow">A story worth telling</p><strong>${thread}${item.title}</strong><span class="body">${text}</span></div>${picture(item.image, item.alt, { sizes: '(min-width: 901px) 200px, 100vw' })}</div>`
    : html`<strong>${thread}${item.title}</strong><span class="body">${text}</span>`;
  return html`<li${item.thread ? html` class="thr-${item.thread}"` : ''}><span class="${yearCls}">${item.year}</span><span class="tl-rail" aria-hidden="true"><span class="${dot}"></span></span><div class="tl-body">${content}</div></li>`;
}

// A chapter's full story: paragraphs, and now and then a list of
// [lead, text] pairs.
const words = (c) => c.story.flatMap((b) => (typeof b === 'string' ? [b] : b.list.flat())).join(' ').split(/\s+/).length;
const prose = (c) => c.story.map((b) => (typeof b === 'string'
  ? html`<p>${b}</p>`
  : html`<ul>${b.list.map(([lead, t]) => html`<li><strong>${lead}</strong> ${t}</li>`)}</ul>`));

// The full story sits at the foot of the chapter's timeline, closed until
// someone opens it. A <details> works without JavaScript and is found by
// the browser's find-in-page.
function fullStory(c) {
  const minutes = Math.max(1, Math.round(words(c) / 220));
  return html`<li class="tl-more"><span class="tl-year"></span><span class="tl-rail" aria-hidden="true"></span><div class="tl-body">
<details class="chap-story"><summary><span class="chap-story-label">The full story<span class="sr-only">: ${c.title}</span></span><span class="chap-story-time">${minutes} min read</span>${CHEVRON}</summary>
<div class="chap-prose">${prose(c)}</div>
</details></div></li>`;
}

function chapter(c, i) {
  return html`<div class="chap" id="${c.id}">
<div class="chap-side">
<p class="eyebrow chap-years">Chapter ${i + 1} · ${c.years}</p>
<h3>${c.title}</h3>
<p class="body">${c.summary}</p>
${c.image ? html`<figure>${picture(c.image, c.alt, { sizes: '(min-width: 901px) 380px, 100vw' })}</figure>` : ''}
${c.facts?.length ? html`<dl class="chap-facts">${c.facts.map(([k, v]) => html`<div><dt>${k}</dt><dd>${lines(v)}</dd></div>`)}</dl>` : ''}
</div>
<ol class="tl">${c.items.filter((x) => x.kind !== 'next').map(entry)}${fullStory(c)}${c.items.filter((x) => x.kind === 'next').map(entry)}</ol>
</div>`;
}

const source = ([title, url, note]) => html`<li>${url ? html`<a class="lnk" href="${url}" rel="noopener">${title}</a>` : html`<span>${title}</span>`}<span>${note}</span></li>`;

function body() {
  const H = story.history;
  return html`
<section class="phero story-hero">
<div class="wrap story-hero-grid">
<div class="phero-copy">
<p class="eyebrow">Our story</p>
<h1 class="disp">A place to rest, talk and think, in the middle of Black Rock City.</h1>
<p class="lede">Soft Landing is a collaborative, community-based art project and Burning Man camp, with members in the Bay Area, Colorado and well beyond. We value cooperation, transparency, creativity and radical self-reliance.</p>
<nav class="jump" aria-label="On this page"><a href="#today">Camp today</a><a href="#history">Our history</a></nav>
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
<div class="history-title"><p class="eyebrow">History</p><h2 class="disp" id="history-h">${H.title}</h2></div>
<div class="history-intro"><p class="body">${H.intro}</p>
<ul class="threads" aria-label="Three roots">${H.threads.map(([key, name]) => html`<li class="thr-${key}">${name}</li>`)}</ul>
<nav class="jump" aria-label="Jump to a chapter">${H.chapters.map((c) => html`<a href="#${c.id}">${c.nav}</a>`)}</nav>
</div>
<aside class="there" aria-labelledby="there-h"><h3 class="h4" id="there-h">Were you there?</h3><p class="body">Send us a story, a photo or a correction, and we'll add it to the chapter.</p><a class="lnk" href="${mail('info')}">${site.email.info}</a></aside>
<div class="chapters">${H.chapters.map(chapter)}</div>
<div class="history-end">
<div class="history-close"><p class="eyebrow">${H.close.eyebrow}</p><p class="disp">${H.close.title}</p><p class="body">${H.close.text}</p></div>
<details class="sources"><summary>Sources and further reading${CHEVRON}</summary><ul>${H.sources.map(source)}</ul></details>
</div>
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
    description: 'The story of Camp Soft Landing: from Palenque Norte, a lecture series on playa since 2003, to a 24-hour teahouse and about 150 campers at Burning Man.',
    current: 'story',
    image: 'dusk-camp',
    assets,
    body: body()
  })
}];
