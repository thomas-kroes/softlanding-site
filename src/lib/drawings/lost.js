// The dead-link page: you have walked all the way to the trash fence, and the
// old joke turns out to be true. Two robots in sequins are playing there, and
// the camper with the lantern has found them. This is the only drawing the
// robots are in, on purpose: a joke works once. Upright, for the 404 page.
//
// The trash fence is the city's edge: orange plastic mesh on steel posts, which
// catches what the wind takes.

import { DEFS, HORIZON, backdrop, n1 } from '../camp-scene.js';
import { CAST_DEFS, figure } from './cast.js';
import { specks, wisps } from './dust-storm.js';
import { line } from './outfit.js';

const lantern = (x, y) => `<g transform="translate(${x} ${y})"><circle cy="34" r="84" fill="url(#cs-glow)"/>${line('of-metal', 2.4, 'M-13 24Q-13 4 0 4T13 24')}<path class="ls-metal" d="M-14 22H14l-4-9H-10zM-15 52H15v9H-15z"/><path class="of-glass" d="M-12 22H12l2 30H-14z"/><path class="of-flame" d="M0 27q8 12 0 22-8-10 0-22z"/><path class="ls-core" d="M0 36q4 6 0 12-4-6 0-12z"/>${line('of-metal', 1.6, 'M-13 37H13')}</g>`;

// The mesh sags between its posts and runs off toward the right, further away.
const [L, R] = [-20, 440];
const top = (x) => 250 + ((x - L) / (R - L)) * 30;
const foot = (x) => 384 - ((x - L) / (R - L)) * 32;
function fence() {
  const posts = [8, 142, 262, 366, 436];
  const sag = (x) => { for (let i = 0; i < posts.length - 1; i++) if (x >= posts[i] && x <= posts[i + 1]) { const t = (x - posts[i]) / (posts[i + 1] - posts[i]); return 7 * 4 * t * (1 - t); } return 2; };
  const at = (x, v) => n1(top(x) + sag(x) * (1 - v) + (foot(x) - top(x)) * v);
  const row = (v) => `M${Array.from({ length: 47 }, (_, i) => { const x = L + i * 10; return `${x} ${at(x, v)}`; }).join('L')}`;
  let bars = '';
  for (let x = L; x <= R; x += 7.5 - (x - L) * 0.004) bars += `M${n1(x)} ${at(x, 0)}V${at(x, 1)}`;
  const edge = `${row(0)}L${Array.from({ length: 47 }, (_, i) => { const x = R - i * 10; return `${x} ${at(x, 1)}`; }).join('L')}z`;
  return `<path class="ls-mesh-f" d="${edge}"/><path class="ls-mesh" d="${[0.14, 0.28, 0.42, 0.56, 0.7, 0.84].map(row).join('')}${bars}"/>${line('ls-mesh-e', 3, row(0))}${line('ls-mesh-e', 2.4, row(1))}
${posts.map((x) => `${line('ls-post', 5, `M${x} ${n1(foot(x) + 5)}V${n1(top(x) - 14)}`)}${line('ls-post-l', 1.3, `M${x - 1.4} ${n1(foot(x))}V${n1(top(x) - 12)}`)}`).join('')}
<path class="ct-white" d="M292 330l16-5 5 13-15 6zM52 352l12 3-3 11-12-4z"/><path class="s-pink" d="M386 318q10-8 15 0-3 10-15 0z"/>`;
}

// A folding table with two record decks and a mixer, seen from just above.
function decks(x, y) {
  const deck = (dx) => `<path class="ls-deck" d="M${dx - 32}-12H${dx + 32}L${dx + 35} 8H${dx - 35}z"/><ellipse class="ls-disc" cx="${dx - 6}" cy="-3" rx="21" ry="7"/><ellipse class="ls-groove" cx="${dx - 6}" cy="-3" rx="14" ry="4.600"/><ellipse class="${dx < 0 ? 's-red' : 's-gold'}" cx="${dx - 6}" cy="-3" rx="6" ry="2"/>${line('of-metal', 2, `M${dx + 24}-8L${dx + 20} 0 ${dx + 9} 1`)}`;
  return `<g transform="translate(${x} ${y})"><ellipse class="gd-contact" cx="2" cy="88" rx="122" ry="9"/>${line('ls-post', 4.500, 'M-94 14L-98 86M94 14L98 86')}
<path class="ls-cloth" d="M-108 10H108L112 70Q84 62 56 70T0 70-56 70-112 70z"/><path class="ct-shade" d="M-108 10H108V20H-108z"/>${line('ls-cloth-l', 1.400, 'M-84 20V62M-56 20V68M-28 20V62M0 20V68M28 20V62M56 20V68M84 20V62')}${line('of-gold', 3, 'M-111.500 64Q-84 56-56 64T0 64 56 64 111.500 64')}
<path class="wu-top" d="M-112 2H112V12H-112zM-100-14H100L112 3H-112z"/>${deck(-62)}${deck(62)}<path class="ls-deck" d="M-20-13H20L22 8H-22z"/><path class="ls-knob" d="M-12-8h0M-4-8h0M4-8h0M12-8h0M-12-3h0M12-3h0"/>${line('ls-led', 2, 'M-6 3H6')}</g>`;
}

const speaker = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse class="gd-contact" cx="2" cy="1" rx="40" ry="6"/><path class="ls-deck" d="M-32-128H32V0H-32z"/><path class="ls-deck-l" d="M-32-128H-27V0H-32z"/><circle class="ls-cone" cy="-42" r="25"/><circle class="ls-cone-2" cy="-42" r="17"/><circle class="ls-cone" cy="-42" r="7"/><circle class="ls-cone" cy="-98" r="13"/><circle class="ls-cone-2" cy="-98" r="6"/></g>`;

const draw = () => `${DEFS}${CAST_DEFS}<defs><linearGradient id="ls-air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ds-a1"/><stop offset=".6" class="ds-a2"/><stop offset="1" class="ds-a3"/></linearGradient><linearGradient id="ls-ray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="ls-r1"/><stop offset="1" class="ls-r0"/></linearGradient></defs>
<g transform="translate(-200 40)">${backdrop(false)}</g>
<rect x="-300" y="-300" width="1200" height="${HORIZON + 380}" fill="url(#ls-air)"/><rect class="ds-floor" x="-300" y="${HORIZON + 80}" width="1200" height="500"/>
${wisps('ds-w1', 7, 26, [-160, 20, 420, 300], [8, 24], [160, 420])}
<g class="ls-rays"><path fill="url(#ls-ray)" d="M70 300L-60 40H20zM96 300L60 30H130zM190 300L170 30H240zM216 300L290 40H370z"/></g>
${fence()}
${speaker(18, 396, 0.86)}
${figure('robotSilver', { at: [92, 222], k: 0.86, turn: 0.3, tilt: 7, arms: [[[-56, 100], [-34, 132]], [[56, 100], [30, 134]]] })}
${figure('robotGold', { at: [196, 216], k: 0.86, turn: -0.3, tilt: -6, arms: [[[-54, 102], [-28, 138]], [[66, 70], [66, 4]]] })}
${decks(146, 346)}
<ellipse class="gd-contact" cx="338" cy="510" rx="58" ry="8"/>
${figure('braids', { at: [338, 258], k: 0.95, pose: 'stand', turn: -0.7, tilt: -5, mouth: 'grin', arms: [[[-64, 96], [-58, 30]], [[58, 102], [46, 140]]], held: [(x, y) => lantern(x, y - 4)] })}
${wisps('ds-w2', 23, 14, [-120, 380, 420, 530], [3, 10], [120, 340])}<g transform="translate(-60 60)">${specks(5, 100)}</g>`;

export const lost = {
  box: '0 52 420 480',
  alt: 'Drawing: in blowing dust at the trash fence, the orange mesh at the edge of the city, two robots in shiny helmets and sequin jackets play records on a folding table. A camper with long braids and an army overall has found them, and grins with a lantern held up.',
  draw
};
