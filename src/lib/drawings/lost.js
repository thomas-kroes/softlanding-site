// The page that isn't there: the camper with the braids, out in the dust with a
// lantern, at a signpost that doesn't help. The Teahouse glows behind them.
// Upright, for the 404 page.

import { DEFS, HORIZON, backdrop, teahouse } from '../camp-scene.js';
import { CAST_DEFS, figure } from './cast.js';
import { specks, wisps } from './dust-storm.js';
import { line } from './outfit.js';

const lantern = (x, y) => `<g transform="translate(${x} ${y})"><circle cy="34" r="92" fill="url(#cs-glow)"/>${line('of-metal', 2.4, 'M-13 24Q-13 4 0 4T13 24')}<path class="ls-metal" d="M-14 22H14l-4-9H-10zM-15 52H15v9H-15z"/><path class="of-glass" d="M-12 22H12l2 30H-14z"/><path class="of-flame" d="M0 27q8 12 0 22-8-10 0-22z"/><path class="ls-core" d="M0 36q4 6 0 12-4-6 0-12z"/>${line('of-metal', 1.6, 'M-13 37H13')}</g>`;

// Boards nailed to a post, each cut to a point at one end.
const boardTo = (y, side, tilt, cls, word) => `<g transform="translate(0 ${y}) rotate(${tilt})"><path class="ls-board-s" transform="translate(2 3)" d="${side > 0 ? 'M-34-15H58L74 0 58 15H-34z' : 'M34-15H-58L-74 0-58 15H34z'}"/><path class="${cls}" d="${side > 0 ? 'M-34-15H58L74 0 58 15H-34z' : 'M34-15H-58L-74 0-58 15H34z'}"/><text class="ls-word" x="${side * 14}" y="5.500">${word}</text><path class="bolt" d="M${-side * 4} -9h0M${-side * 4} 9h0"/></g>`;
const post = (x, y) => `<g transform="translate(${x} ${y})"><path class="gd-contact" d="M-14 2q30-8 66-2-26 8-66 2z"/><path class="wd" d="M-6-214H7V2H-6z"/><path class="wd-s" d="M2-214H7V2H2z"/>${boardTo(-190, 1, -5, 'ls-b1', 'TEA')}${boardTo(-150, -1, 4, 'ls-b2', 'NOT HERE')}${boardTo(-110, 1, 6, 'ls-b3', 'MAYBE')}</g>`;

const draw = () => `${DEFS}${CAST_DEFS}<defs><linearGradient id="ls-air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ds-a1"/><stop offset=".6" class="ds-a2"/><stop offset="1" class="ds-a3"/></linearGradient></defs>
<g transform="translate(-200 40)">${backdrop(false)}</g>
<g class="ds-far"><g transform="translate(262 196) scale(.3)">${teahouse()}</g></g>
<rect x="-300" y="-300" width="1200" height="${HORIZON + 380}" fill="url(#ls-air)"/><rect class="ds-floor" x="-300" y="${HORIZON + 80}" width="1200" height="500"/><circle class="ds-glow" cx="318" cy="286" r="86" fill="url(#cs-glow)"/>
${wisps('ds-w1', 7, 30, [-160, 0, 420, 330], [8, 26], [160, 420])}${wisps('ds-w2', 23, 26, [-120, 60, 420, 470], [4, 12], [120, 340])}
${post(318, 492)}
<ellipse class="gd-contact" cx="168" cy="500" rx="66" ry="9"/>
<g>${line('of-scarf-f', 13, 'M176 254C214 246 226 268 262 254 280 248 292 254 304 248')}${line('of-scarf-f', 9, 'M176 262C206 266 222 286 250 278 266 274 276 280 286 276')}</g>
${figure('braids', { at: [168, 200], k: 1.13, pose: 'stand', turn: 0.5, tilt: 4, mouth: 'smile', arms: [[[-70, 74], [-74, 8]], [[60, 100], [46, 138]]], held: [(x, y) => lantern(x, y - 4)] })}
${wisps('ds-w3', 91, 16, [-140, 330, 420, 520], [3, 11], [140, 380])}<g transform="translate(-60 60)">${specks(5, 120)}</g>`;

export const lost = {
  box: '0 52 420 480',
  alt: 'Drawing: a camper with long braids and an army overall stands in blowing dust, holding up a lantern beside a signpost. Its three boards point every way: “Tea”, “Not here” and “Maybe”. Behind, the Teahouse is a faint glow.',
  draw
};
