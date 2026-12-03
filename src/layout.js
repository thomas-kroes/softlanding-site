// The frame every page shares: <head>, the season bar, header and footer.

import { html, raw } from './lib/html.js';
import { dimensions, largestImage } from './lib/img.js';
import { site, is, membersUrl, mail } from './content.js';
import { emailForm } from './parts.js';

const NAV = [
  ['teahouse', '/teahouse/', 'Teahouse'],
  ['pn', '/palenque-norte/', 'Palenque Norte'],
  ['story', '/our-story/', 'Our story'],
  ['join', '/camp-with-us/', 'Camp with us']
];

const PERSON = raw('<svg class="ic" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7" r="3.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 17.5c1.2-3.3 3.6-5 6.5-5s5.3 1.7 6.5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>');

// The same line icons as the rest of the site: the moon from "A day at Soft
// Landing", the sun from the Palenque Norte program.
const MOON = raw('<svg class="tt-ic tt-moon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M13.1 2.5a7.5 7.5 0 1 0 4.4 10.6 6.25 6.25 0 0 1-4.4-10.6Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>');
const SUN = raw('<svg class="tt-ic tt-sun" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10 2v2.4M10 15.6V18M2 10h2.4M15.6 10H18M4.3 4.3l1.7 1.7M14 14l1.7 1.7M4.3 15.7 6 14M14 6l1.7-1.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>');

// A switch between the night and day themes. Hidden until theme.js marks the
// page as having JavaScript, so it never shows as a button that does nothing.
// Its position comes from the theme tokens in site.css, so it is right on the
// first paint; site.js only keeps aria-checked in step.
function themeToggle() {
  return html`<button type="button" class="theme-toggle" role="switch" aria-checked="true" data-theme-toggle><span class="sr-only">Dark theme</span><span class="tt-knob" aria-hidden="true"></span>${MOON}${SUN}</button>`;
}

function logo(cls) {
  const cream = dimensions('logo-cream.png');
  const ink = dimensions('logo-ink.png');
  return html`<img class="${cls} logo-c" src="/assets/img/logo-cream.png" width="${cream.width}" height="${cream.height}" alt=""><img class="${cls} logo-i" src="/assets/img/logo-ink.png" width="${ink.width}" height="${ink.height}" alt="">`;
}

function seasonBar() {
  const { opens } = site.applications;
  const [text, link, href] = is.burnNear
    ? ['The burn week talks are out.', 'See the program', '/palenque-norte/#program']
    : is.appsOpen
      ? [`Applications for ${site.campYear} are open.`, 'Apply', '/camp-with-us/#apply']
      : [`Applications for ${site.campYear} open in ${opens}.`, 'Get a heads-up', '/camp-with-us/#updates'];
  return html`<div class="season-bar"><div class="wrap"><span>${text}</span> <a href="${href}">${link}</a></div></div>`;
}

function navLinks(current) {
  return NAV.map(([key, href, label]) => key === current
    ? html`<a href="${href}" aria-current="page">${label}</a>`
    : html`<a href="${href}">${label}</a>`);
}

function header(current, over) {
  const donateCurrent = current === 'donate' ? raw(' aria-current="page"') : '';
  return html`<header class="hdr${over ? ' over' : ''}">
${seasonBar()}
<div class="wrap hdr-in">
<a class="logo" href="/" aria-label="Soft Landing, home">${logo('logo-img')}</a>
<nav class="nav" aria-label="Main">${navLinks(current)}</nav>
<div class="hdr-act">
${themeToggle()}
<a class="btn btn-ghost btn-signin" href="${membersUrl}">${PERSON}Camper sign-in</a>
<a class="btn btn-acc hdr-donate" href="/donate/"${donateCurrent}>Donate</a>
<details class="mnav">
<summary class="btn btn-ghost"><svg class="ic" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span class="mnav-label">Menu</span></summary>
<nav class="mnav-panel" aria-label="Main">
${navLinks(current)}
<a href="${membersUrl}">Camper sign-in</a>
<a class="btn btn-acc" href="/donate/">Donate</a>
</nav>
</details>
</div>
</div>
</header>`;
}

function footer() {
  const year = new Date().getFullYear();
  return html`<footer class="ftr">
<div class="wrap ftr-in">
<div class="ftr-top">
<a class="ftr-logo" href="/" aria-label="Soft Landing, home">${logo('ftr-logo-img')}</a>
${emailForm({ id: 'ftr-news', label: 'Dusty dispatches from camp', button: 'Subscribe', action: site.forms.newsletter, cls: 'ftr-form' })}
</div>
<div class="ftr-cols">
<nav aria-label="Visit"><p class="eyebrow">Visit</p><a href="/teahouse/">Teahouse</a><a href="/palenque-norte/">Palenque Norte</a><a href="/palenque-norte/${site.programYear}/">The ${site.programYear} program</a></nav>
<nav aria-label="Camp"><p class="eyebrow">Camp</p><a href="/camp-with-us/">Camp with us</a><a href="/camp-with-us/#meet">Meet us</a><a href="${membersUrl}">Camper sign-in</a></nav>
<nav aria-label="About"><p class="eyebrow">About</p><a href="/our-story/">Our story</a><a href="/donate/">Donate</a><a href="/donate/#where">Where the money goes</a></nav>
<div><p class="eyebrow">Write to us</p><a href="${mail('info')}">${site.email.info}</a><a href="${mail('care')}">${site.email.care}</a>
<span class="ftr-social"><a href="${site.social.facebook}">Facebook</a><a href="${site.social.youtube}">YouTube</a></span></div>
</div>
<div class="ftr-base">
<span>© ${year} Camp Soft Landing</span>
<span>We value cooperation, transparency, creativity and radical self-reliance. Burning Man is a trademark of Burning Man Project.</span>
</div>
</div>
</footer>`;
}

export function page({ path, title, description, current = '', over = false, image = 'tea-pour', body, assets }) {
  const fullTitle = path === '/' ? `${site.name} · A 24-hour teahouse and speaker series at Burning Man` : `${title} · ${site.name}`;
  const url = site.origin + path;
  const og = `${site.origin}/assets/img/${largestImage(image)}`;
  return html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="#1C1A14">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/arimo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets.css}">
<script src="${assets.theme}"></script>
<script src="${assets.js}" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(current, over)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</body>
</html>
`;
}
