import { html } from '../lib/html.js';
import { page } from '../layout.js';
import { site, donate } from '../content.js';
import { md } from './guide.js';
import { dollars } from '../lib/giving.js';
import { unfilled } from '../lib/tbd.js';
import { emailForm } from '../parts.js';
import { DONATE_SHARE } from './donate.js';

// Where /api/donate sends people back to: the thank-you page after Stripe,
// and the page for a gift that couldn't start (giving not switched on, an
// amount the function refused, or Stripe failing). Both are static and say
// the same thing to everyone; neither is in the sitemap or search.
// Copy is in donate.json → thanksPage and unavailablePage.

const W = 'src/content/donate.json';

function thanks() {
  const t = donate.thanksPage;
  // Until the Stripe customer portal link is in site.json, the words that
  // don't need it.
  const portal = site.donorPortal;
  unfilled('/donate/thanks/index.html', portal);
  const monthly = /^https:\/\//.test(portal) ? t.monthly.replace('{portal}', portal) : t.monthlyNoPortal;
  return html`<section class="sec give-return" data-search-skip><div class="wrap wrap-narrow prose-page">
<h1 class="disp">${t.heading}</h1>
<p class="lede">${t.lede}</p>
<p class="body">${md(t.receipt, `${W} → thanksPage.receipt`)}</p>
<h2 class="h3">${t.monthlyTitle}</h2>
<p class="body">${md(monthly, `${W} → thanksPage.monthly`)}</p>
${emailForm({ id: 'news-thanks', label: 'Stay in touch: get the Soft Landing Newsletter', button: 'Subscribe', action: site.forms.newsletter })}
<div class="row"><a class="btn btn-ghost" href="/">Back to the teahouse</a><a class="btn btn-ghost" href="/donate/#goals">What we’re raising money for</a></div>
</div></section>`;
}

function unavailable() {
  const u = donate.unavailablePage;
  const fill = (s) => s.replace('{min}', dollars(donate.limits.min * 100)).replace('{max}', dollars(donate.limits.max * 100));
  return html`<section class="sec give-return" data-search-skip><div class="wrap wrap-narrow prose-page">
<h1 class="disp">${u.heading}</h1>
<p class="lede">${u.lede}</p>
<ul class="give-reasons">${u.reasons.map((r, i) => html`<li>${md(fill(r), `${W} → unavailablePage.reasons[${i}]`)}</li>`)}</ul>
<p class="body">${md(u.next, `${W} → unavailablePage.next`)}</p>
<div class="row"><a class="btn btn-acc" href="/donate/#give">Try again</a><a class="btn btn-ghost" href="/">Home</a></div>
</div></section>`;
}

export const pages = [
  {
    path: '/donate/thanks/',
    render: (assets) => page({
      path: '/donate/thanks/',
      title: donate.thanksPage.title,
      noindex: true,
    news: false,
      description: 'Thank you for your gift to Camp Soft Landing. Your receipt comes by email from Stripe.',
      current: 'donate',
      card: 'donate',
      share: DONATE_SHARE,
      assets,
      body: thanks()
    })
  },
  {
    path: '/donate/unavailable/',
    render: (assets) => page({
      path: '/donate/unavailable/',
      title: donate.unavailablePage.title,
      noindex: true,
    news: false,
      description: 'Your gift to Camp Soft Landing couldn’t start, and nothing was charged. Try again, or write to us.',
      current: 'donate',
      card: 'donate',
      share: DONATE_SHARE,
      assets,
      body: unavailable()
    })
  }
];
