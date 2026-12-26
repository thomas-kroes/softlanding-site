import { html } from '../lib/html.js';
import { picture } from '../lib/img.js';
import { page } from '../layout.js';
import { membersUrl } from '../content.js';

export const pages = [{
  path: '/404.html',
  file: '404.html',
  render: (assets) => page({
    path: '/404.html',
    title: 'Page not found',
    noindex: true,
    description: 'This page has blown away in the dust.',
    assets,
    body: html`<section class="sec"><div class="wrap lost">
<div class="lost-text">
<p class="eyebrow">404</p>
<h1 class="disp">Lost in the dust.</h1>
<p class="lede">This page has blown away, or it moved when we left our old website. The kettle is still on. Try one of these.</p>
<div class="row"><a class="btn btn-acc" href="/">Home</a><a class="btn btn-ghost" href="/teahouse/">Teahouse</a><a class="btn btn-ghost" href="/palenque-norte/">Palenque Norte</a><a class="btn btn-ghost" href="/camp-with-us/">Camp with us</a><a class="btn btn-ghost" href="/guide/">Guide</a></div>
<p class="body lost-more">Looking for how camp works (dues, shifts, packing, arriving)? It's in <a href="/guide/">the Guide</a>, which has a search box. Campers can <a href="${membersUrl}">sign in here</a>. If you came to give, <a href="/donate/">the donate page</a> is still standing.</p>
</div>
${picture('playa-dusk', 'Sunset over the empty playa, cracked ground in front and the mountains behind', { sizes: '(min-width: 901px) 40vw, 100vw', eager: true, cls: 'lost-img' })}
</div></section>`
  })
}];
