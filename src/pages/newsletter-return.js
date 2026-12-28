import { html } from '../lib/html.js';
import { page } from '../layout.js';
import { site, mail } from '../content.js';
import { emailForm } from '../parts.js';

// Where /api/newsletter sends people back to. All three are static, say the
// same to everyone, are marked noindex and are left out of the sitemap and
// search.

const write = () => html`<a href="${mail('info')}">${site.email.info}</a>`;
const home = html`<div class="row"><a class="btn btn-acc" href="/">Back to the teahouse</a><a class="btn btn-ghost" href="/guide/dispatches/">Read past issues</a></div>`;

const PAGES = [
  {
    path: '/newsletter/check-your-email/',
    title: 'Check your email',
    description: 'One more step to get the Soft Landing Newsletter: click the link in the confirmation email.',
    body: () => html`<h1 class="disp">Check your email.</h1>
<p class="lede">A confirmation email is on its way. Click the link in it to get the Soft Landing Newsletter.</p>
<p class="body">You aren’t signed up until you click it. Look in your spam folder too.</p>
<p class="body">If you’re already on the list, nothing new arrives. If nothing comes and you expected it, or you unsubscribed before, write to ${write()}.</p>
${home}`
  },
  {
    path: '/newsletter/check-address/',
    title: 'Check your email address',
    description: 'That email address didn’t look right. Enter it again to get the Soft Landing Newsletter.',
    body: () => html`<h1 class="disp">Check that address.</h1>
<p class="lede">That didn’t look like an email address, so nothing was signed up.</p>
${emailForm({ id: 'news-retry', label: 'Your email address', button: 'Subscribe', action: site.forms.newsletter })}`
  },
  {
    path: '/newsletter/unavailable/',
    title: 'Sign-up didn’t go through',
    description: 'The newsletter sign-up didn’t go through. Try again, or write to us and we’ll add you.',
    body: () => html`<h1 class="disp">That didn’t go through.</h1>
<p class="lede">Online sign-up isn’t switched on yet, or something went wrong. You haven’t been signed up.</p>
<p class="body">Write to ${write()} and ask to join the newsletter, or try again later.</p>
${home}`
  }
];

export const pages = PAGES.map(({ path, title, description, body }) => ({
  path,
  render: (assets) => page({
    path,
    title,
    description,
    noindex: true,
    news: false,
    assets,
    body: html`<section class="sec give-return" data-search-skip><div class="wrap wrap-narrow prose-page">
<p class="eyebrow">Newsletter</p>
${body()}
</div></section>`
  })
}));
