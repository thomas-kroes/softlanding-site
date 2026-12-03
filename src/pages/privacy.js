import { html } from '../lib/html.js';
import { page } from '../layout.js';
import { site, mail, membersUrl } from '../content.js';

// What this website keeps about its visitors (almost nothing), and how to ask
// for a photo to come down. Linked from the footer of every page.
export const pages = [{
  path: '/privacy/',
  render: (assets) => page({
    path: '/privacy/',
    title: 'Privacy and photos',
    description: 'What the Camp Soft Landing website keeps about you (almost nothing), and how to ask for a photo to be taken down.',
    assets,
    body: html`<section class="sec"><div class="wrap wrap-narrow prose-page">
<p class="eyebrow">Privacy and photos</p>
<h1 class="disp">We keep almost nothing.</h1>
<p class="lede">This website has no tracking, no analytics, no advertising and no cookies. Everything it shows, fonts and photos included, comes from this site, so no other company sees your visit.</p>

<h2 class="h3">What stays in your browser</h2>
<p class="body">If you switch between the night and day themes, your browser remembers the choice. It stays on your device and is never sent to us.</p>

<h2 class="h3">What you send us</h2>
<p class="body">When you sign up for news or ask to hear about the program, your email address goes to [the mailing-list provider] and is used only for that. Every email has a link to stop them.</p>
<p class="body">Donations go through [the payment provider] on its own secure page.</p>
<p class="body">Campers sign in to a separate <a href="${membersUrl}">member portal</a>, which explains what it keeps.</p>

<h2 class="h3">Photos</h2>
<p class="body">[Who took the photos on this site, their credits, and the camp's photo policy.]</p>
<p class="body">If you're in a photo here and would like it taken down, write to <a href="${mail('info')}">${site.email.info}</a> and tell us which page it's on.</p>
</div></section>`
  })
}];
