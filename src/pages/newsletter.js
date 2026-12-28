import { html } from '../lib/html.js';
import { page } from '../layout.js';
import { site } from '../content.js';
import { emailForm, ICONS } from '../parts.js';
import { issues, issueUrl, longDate, MONTHS } from './guide.js';

// The newsletter: the sign-up form beside the latest issues, so people can see
// what they'd be getting. The issues, and the count of last year's, come from
// src/content/dispatches/.

const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const month = (d) => MONTHS[Number(d.date.slice(5, 7)) - 1];

// "In 2026 we sent eight, from February to August."
function lately() {
  const { year } = issues[0];
  const sent = issues.filter((d) => d.year === year);
  const from = month(sent[sent.length - 1]);
  const to = month(sent[0]);
  return `In ${year} we sent ${NUMBERS[sent.length] || sent.length}, ${from === to ? `in ${from}` : `from ${from} to ${to}`}.`;
}

const letter = (d) => html`<li><a href="${issueUrl(d)}"><span><strong>${d.title}</strong><span class="nl-sum">${d.summary}</span></span>
<span class="nl-mark"><span class="nl-stamp">${ICONS.cup}</span><time class="nl-date" datetime="${d.date}" aria-label="${longDate(d.date)}">${month(d).slice(0, 3)} ${Number(d.date.slice(8))}<br>${d.year}</time></span></a></li>`;

function body() {
  return html`<section class="sec"><div class="wrap nl">
<div class="nl-copy">
<h1 class="disp">Soft Landing Newsletter</h1>
<p class="lede">Applications, ticket sales, shifts, build and arrival: when something opens or a date gets close, the newsletter tells you. ${lately()}</p>
${emailForm({ id: 'news-email', label: 'Your email address', button: 'Subscribe', action: site.forms.newsletter })}
</div>
<div>
<h2 class="sr-only">Latest issues</h2>
<ol class="nl-post">${issues.slice(0, 3).map(letter)}</ol>
<p class="nl-all"><a class="lnk" href="/guide/dispatches/">Read all past issues</a></p>
</div>
</div></section>`;
}

export const pages = [{
  path: '/newsletter/',
  render: (assets) => page({
    path: '/newsletter/',
    title: 'Newsletter',
    description: 'Sign up for the Soft Landing Newsletter: when camp applications open, plus the dates and news that campers need.',
    assets,
    body: body()
  })
}];
