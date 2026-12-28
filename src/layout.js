// The frame every page shares: <head>, the season bar, header and footer.

import { html, raw } from './lib/html.js';
import { dimensions } from './lib/img.js';
import { shareTags } from './lib/share.js';
import { site, is, membersUrl, mail, legal, policies } from './content.js';
import { ENVELOPE } from './parts.js';

const NAV = [
  ['teahouse', '/teahouse/', 'Teahouse'],
  ['pn', '/palenque-norte/', 'Palenque Norte'],
  ['story', '/our-story/', 'Our story'],
  ['join', '/camp-with-us/', 'Camp with us'],
  ['guide', '/guide/', 'Guide']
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

// One line above the header that says what's happening now. Phones get the
// short version of the same line.
function seasonBar() {
  const { opens, closes } = site.applications;
  const y = site.campYear;
  const [long, longLink, short, shortLink, href] = is.burnNear
    ? ['The Palenque Norte program for burn week is out.', 'See the talks', 'The burn week talks are out.', 'See them', '/palenque-norte/#program']
    : is.appsOpen
      ? [html`Applications for ${y} are open until ${closes}.`, 'Apply now', `${y} applications are open.`, 'Apply', '/camp-with-us/#apply']
      : [html`Applications for ${y} open in ${opens}.`, 'Get the newsletter', html`${y} applications open in ${opens}.`, 'Newsletter', '/newsletter/'];
  return html`<div class="season-bar"><div class="wrap"><span class="d-only">${long}</span><span class="m-only">${short}</span> <a href="${href}"><span class="d-only">${longLink}</span><span class="m-only">${shortLink}</span></a></div></div>`;
}

function navLinks(current) {
  return NAV.map(([key, href, label]) => key === current
    ? html`<a href="${href}" aria-current="page">${label}</a>`
    : html`<a href="${href}">${label}</a>`);
}

// On phones the header stays at the top while the page scrolls, with Sign in,
// Donate and the menu always in reach; the theme switch moves into the menu.
function header(current, over) {
  const donateCurrent = current === 'donate' ? raw(' aria-current="page"') : '';
  const signIn = is.appsOpen ? 'Sign in or apply' : 'Camper sign-in';
  return html`${seasonBar()}
<header class="hdr${over ? ' over' : ''}">
<div class="wrap hdr-in">
<a class="logo" href="/" aria-label="Soft Landing, home">${logo('logo-img')}</a>
<nav class="nav" aria-label="Main">${navLinks(current)}</nav>
<div class="hdr-act">
${themeToggle()}
<a class="btn btn-ghost btn-signin" href="${membersUrl}">${PERSON}<span class="d-only">${signIn}</span><span class="m-only">Sign in</span></a>
<a class="btn btn-acc hdr-donate" href="/donate/"${donateCurrent}>Donate</a>
<details class="mnav">
<summary aria-label="Menu"><svg class="ic ic-menu" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><svg class="ic ic-close" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></summary>
<div class="mnav-panel">
<nav aria-label="Menu">
${navLinks(current)}
<a href="${membersUrl}">${signIn}</a>
</nav>
<div class="mnav-theme"><span>Night or day</span>${themeToggle()}</div>
</div>
</details>
</div>
</div>
</header>`;
}

const FB = raw('<svg class="ic" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-7.5h2.7l.5-3.3H14V8.1c0-1 .4-1.7 1.8-1.7h1.6V3.5c-.4-.1-1.3-.2-2.3-.2-2.5 0-4.1 1.5-4.1 4.2v2.7H8.2v3.3H11V21z" fill="currentColor"/></svg>');
const YT = raw('<svg class="ic" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor"/></svg>');

// Camp on the horizon: the footer's top edge. It is painted over the empty
// space at the end of the page, so it adds nothing to the footer's height, and
// it is drawn wide, so any screen shows a slice of it around the big tent.
const BULBS = [[1034, 24], [1056, 28], [1078, 29], [1100, 27], [1122, 21], [1278, 21], [1300, 27], [1322, 29], [1344, 28], [1366, 24]];
const horizon = () => html`<svg class="ftr-camp" viewBox="0 0 2400 60" width="2400" height="60" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<path class="fc-hills" d="M0 60V42L120 34 230 40 340 27 470 38 590 31 700 40 830 29 960 38 1090 30 1210 37 1340 28 1480 39 1610 30 1730 38 1860 26 1990 38 2110 31 2230 40 2400 33V60Z"/>
<path class="fc-wire" d="M1012 17Q1076 40 1140 13M1260 13Q1324 40 1388 17"/>
<path class="fc-camp" d="M0 60V56H300L326 38 352 56H372L392 43 412 56H640V44H700V56H716V47H752V56H900L922 40 944 56H1011V16H1013V56H1092Q1126 44 1139 12L1141 5 1143 12Q1170 26 1200 27 1230 26 1257 12L1259 5 1261 12Q1274 44 1308 56H1387V16H1389V56H1430L1456 36 1482 56H1500L1518 44 1536 56H1690V42H1764V56H1980L2004 39 2028 56H2050L2068 45 2086 56H2400V60Z"/>
<path class="fc-lit" d="M1190 56V44Q1200 36 1210 44V56ZM322 56 326 46 330 56ZM918 56 922 47 926 56ZM1452 56 1456 45 1460 56ZM2000 56 2004 47 2008 56ZM654 48H664V53H654ZM1738 46H1750V52H1738Z"/>
${BULBS.map(([x, y]) => html`<circle class="fc-bulb" cx="${x}" cy="${y + 3}" r="2.6"/>`)}
</svg>`;

// Only what the header doesn't already offer: the newsletter, how to reach us,
// and the small print. Privacy and Health data must stay linked on every page
// (POLICY-REVIEW.md); the other policies are on /legal/.
const IN_FOOTER = ['/privacy/', '/health-data/'];

function footer() {
  const year = new Date().getFullYear();
  return html`<footer class="ftr">
${horizon()}
<div class="wrap ftr-in">
<a class="ftr-logo" href="/" aria-label="Soft Landing, home">${logo('ftr-logo-img')}</a>
<div class="ftr-reach">
<a class="btn ftr-news" href="/newsletter/">${ENVELOPE}<span class="d-only">Get the newsletter</span><span class="m-only">Newsletter</span></a>
<a class="ftr-mail" href="${mail('info')}">${site.email.info}</a>
<span class="ftr-social"><a href="${site.social.facebook}" aria-label="Facebook">${FB}</a><a href="${site.social.youtube}" aria-label="YouTube">${YT}</a></span>
</div>
<p class="ftr-legal">© ${year} ${legal.footer}</p>
<nav class="ftr-policies" aria-label="Policies">${policies.filter((p) => IN_FOOTER.includes(p.path)).map((p) => html`<a href="${p.path}">${p.short}</a>`)}<a href="/legal/">Legal</a></nav>
</div>
</footer>`;
}

// `card` names the picture in src/content/share.json that goes with a shared
// link. `share` replaces what the preview says (path, title, description) where
// that should differ from the page's own.
export function page({ path, title, description, current = '', over = false, card = 'camp', share = {}, noindex = false, body, assets }) {
  const fullTitle = path === '/' ? `${site.name} · 24-hour teahouse and talks at Burning Man` : `${title} · ${site.name}`;
  const url = site.origin + path;
  return html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
${noindex ? raw('<meta name="robots" content="noindex">') : html`<link rel="canonical" href="${url}">`}
${shareTags({ path, title: fullTitle, description, card, ...share })}
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="#1C1A14">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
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
