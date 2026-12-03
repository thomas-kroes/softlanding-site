import { html } from '../lib/html.js';
import { page } from '../layout.js';

export const pages = [{
  path: '/404.html',
  file: '404.html',
  render: (assets) => page({
    path: '/404.html',
    title: 'Page not found',
    description: 'This page has blown away in the dust.',
    assets,
    body: html`<section class="sec"><div class="wrap lost">
<p class="eyebrow">404</p>
<h1 class="disp">Lost in the dust.</h1>
<p class="lede">This page has blown away, or it moved when we left our old website. Try one of these.</p>
<div class="row"><a class="btn btn-acc" href="/">Home</a><a class="btn btn-ghost" href="/teahouse/">Teahouse</a><a class="btn btn-ghost" href="/palenque-norte/">Palenque Norte</a><a class="btn btn-ghost" href="/camp-with-us/">Camp with us</a></div>
</div></section>`
  })
}];
