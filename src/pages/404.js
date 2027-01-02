import { html } from '../lib/html.js';
import { guideDrawing } from '../lib/guide-drawings.js';
import { page } from '../layout.js';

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
<h1 class="disp">Lost in the dust.</h1>
<p class="lede">You've walked all the way to the trash fence. The page you wanted isn't here.</p>
<div class="row"><a class="btn btn-acc" href="/">Home</a><a class="btn btn-ghost" href="/guide/">Guide</a></div>
</div>
<div class="lost-art">${guideDrawing('lost', '404')}</div>
</div></section>`
  })
}];
