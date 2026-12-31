import { html } from '../lib/html.js';
import { page } from '../layout.js';
import { site, mail } from '../content.js';
import { unfilled } from '../lib/tbd.js';

// Where /api/speak sends people back to. All are static, say the same to
// everyone, are marked noindex and are left out of the sitemap and search.

const write = () => html`<a href="${mail('info')}">${site.email.info}</a>`;
const back = html`<div class="row"><a class="btn btn-acc" href="/palenque-norte/">Back to Palenque Norte</a></div>`;
const again = html`<div class="row"><a class="btn btn-acc" href="/palenque-norte/speak/">Back to the form</a></div>`;
const when = (path) => (unfilled(path, site.speakerCall.replyBy) ? 'The program crew reads every proposal and writes back to the email address you gave.' : `The program crew reads every proposal and writes back by ${site.speakerCall.replyBy}, to the email address you gave.`);

const PAGES = [
  {
    path: '/palenque-norte/speak/sent/',
    title: 'We got your proposal',
    description: 'Your proposal for Palenque Norte has reached the program crew.',
    body: (path) => html`<h1 class="disp">We got your proposal.</h1>
<p class="lede">Thank you. ${when(path)}</p>
<p class="body">Something to change or add? Write to ${write()}.</p>
${back}`
  },
  {
    path: '/palenque-norte/speak/sent-without-picture/',
    title: 'We got your proposal, without the picture',
    description: 'Your proposal for Palenque Norte has reached the program crew, but the picture didn’t come through.',
    body: (path) => html`<h1 class="disp">We got your proposal, but not the picture.</h1>
<p class="lede">The picture was too large, or not a JPEG or PNG. Everything else arrived.</p>
<p class="body">Please email the picture to ${write()} with your name. ${when(path)}</p>
${back}`
  },
  {
    path: '/palenque-norte/speak/check/',
    title: 'Something is missing',
    description: 'Your proposal for Palenque Norte wasn’t sent because something was missing.',
    body: () => html`<h1 class="disp">Something is missing.</h1>
<p class="lede">Your proposal wasn’t sent. Go back, and check that every question without “optional” has an answer, and that your email address and phone number are right.</p>
<p class="body">Your browser’s back button usually keeps what you typed. If it keeps failing, write to ${write()}.</p>
${again}`
  },
  {
    path: '/palenque-norte/speak/closed/',
    title: 'Proposals are closed',
    description: 'Proposals for Palenque Norte are closed for this year.',
    body: () => html`<h1 class="disp">Proposals are closed right now.</h1>
<p class="lede">Your proposal wasn’t sent. The program crew isn’t taking new ones at the moment.</p>
<p class="body">Still want to ask? Write to ${write()}.</p>
${back}`
  },
  {
    path: '/palenque-norte/speak/unavailable/',
    title: 'Your proposal didn’t go through',
    description: 'Your proposal for Palenque Norte didn’t go through. Try again, or email it to us.',
    body: () => html`<h1 class="disp">That didn’t go through.</h1>
<p class="lede">Something went wrong on our side and your proposal wasn’t sent.</p>
<p class="body">Try again in a little while. Your browser’s back button usually keeps what you typed. Or email your idea to ${write()}.</p>
${again}`
  }
];

export const pages = PAGES.map(({ path, title, description, body }) => ({
  path,
  render: (assets) => page({
    path,
    title,
    description,
    noindex: true,
    current: 'pn',
    assets,
    body: html`<section class="sec give-return" data-search-skip><div class="wrap wrap-narrow prose-page">
<p class="eyebrow">Palenque Norte</p>
${body(`${path}index.html`)}
</div></section>`
  })
}));
