// The strips of drawing at the foot of camp's emails: the cast (cast.js) in
// camp at blue hour, one strip for each kind of news. Each is 600 x 200.
// Emails can't show an SVG, so `npm run cards` makes them into pictures in
// public/assets/img/email-<name>.jpg, which the portal's emails load.

import { DEFS, backdrop, teahouse, HORIZON, n1 } from '../camp-scene.js';
import { jug } from '../guide-drawings.js';
import { CAST_DEFS, cup, figure } from './cast.js';
import { line } from './outfit.js';
import { chairArms, chairBack, fire } from './fire-pit.js';

export const STRIP = { width: 600, height: 200 };

const scene = (inner, { tent = '', y = 118 } = {}) => `${DEFS}${CAST_DEFS}<g transform="translate(-120 ${y - HORIZON})">${backdrop(false)}</g>${tent}${inner}`;
const tent = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${teahouse()}</g>`;
const up = [[-66, 78], [-62, 16]];
const upR = [[66, 78], [64, 16]];
const downL = [[-54, 104], [-50, 146]];
const downR = [[54, 104], [50, 146]];
const holdL = [[-52, 104], [-18, 100]];
const holdR = [[52, 104], [18, 100]];
const who = (name, x, y, k, more = {}) => figure(name, { at: [x, y], k, ...more });

// Paper on a board, for the schedule.
const board = (x, y) => `<g transform="translate(${x} ${y}) rotate(-6)"><rect class="wd" x="-25" y="-34" width="50" height="66" rx="4"/><rect class="ct-white" x="-21" y="-27" width="42" height="55"/><path class="fp-frame" d="M-7-33h14"/>${[0, 1, 2, 3].map((i) => `<rect class="${['ct-red', 'ct-gold', 'ct-blue', 'ct-pink'][i]}" x="-17" y="${-21 + i * 12}" width="8" height="8" rx="2"/>${line('ct-edge', 2.4, `M-5 ${-17 + i * 12}H${[15, 11, 16, 9][i]}`)}`).join('')}</g>`;
const ladle = (x, y) => `<g transform="translate(${x} ${y}) rotate(14)">${line('ct-helm-s2-s', 4, 'M0 26V-30')}<ellipse class="ct-helm-s2" cy="-38" rx="13" ry="11"/><ellipse class="ct-helm-s" cx="-1" cy="-39" rx="9.500" ry="7.500"/></g>`;

export const STRIPS = {
  // You're in: everyone turns out to wave.
  welcome: () => scene([
    who('fleece', 92, 84, 0.66, { turn: 0.4, tilt: 4, arms: [downL, downR] }),
    who('bells', 190, 78, 0.68, { turn: 0.4, arms: [downL, downR] }), who('afro', 420, 76, 0.68, { turn: -0.4, tilt: -3, arms: [downL, downR] }),
    who('braids', 300, 70, 0.9, { arms: [[[-66, 30], [-60, -36]], [[66, 30], [60, -36]]], held: ['open', 'open'] }),
    who('curls', 38, 116, 0.8, { turn: 0.5, tilt: 4, arms: [downL, holdR], held: [null, cup] }), who('honey', 562, 118, 0.8, { turn: -0.5, tilt: -4, arms: [holdL, downR], held: [cup] }),
    who('leopard', 138, 112, 0.84, { turn: 0.4, tilt: -4, arms: [up, downR], held: ['open'] }), who('plait', 464, 112, 0.84, { turn: -0.4, tilt: 4, arms: [holdL, downR], held: [cup] }),
    who('horns', 228, 118, 0.82, { turn: 0.3, tilt: 5, arms: [downL, downR], mouth: 'grin' }), who('pinkcap', 374, 120, 0.82, { turn: -0.3, tilt: -5, arms: [downL, downR] })
  ].join('')),
  // No sponsor yet: a seat by the fire is free.
  seat: () => {
    const sit = (name, x, base, k, turn, more) => `<ellipse class="gd-contact" cx="${x}" cy="${base}" rx="${n1(70 * k)}" ry="${n1(8 * k)}"/>${who(name, x, base - 176 * k, k, { pose: 'floor', turn, tilt: turn * 4, arms: [holdL, [[52, 104], [26, 134]]], held: [cup], ...more })}`;
    const at = 'transform="translate(438 47) scale(.68)"';
    return scene(`${sit('copper', 82, 184, 0.8, 0.9)}${sit('green', 186, 172, 0.72, 0.7, { arms: [holdL, [[66, 86], [86, 44]]], held: [cup, 'open'], mouth: 'grin' })}<ellipse class="gd-contact" cx="438" cy="190" rx="50" ry="6"/>${chairBack(at)}${chairArms(at)}${sit('afro', 540, 190, 0.74, -0.9, { arms: [[[-56, 92], [-86, 98]], [[52, 104], [26, 134]]], held: ['open'] })}<g transform="translate(118 -8) scale(.52)">${fire()}</g>`, { tent: tent(236, 24, 0.2), y: 96 });
  },
  // Shifts: the schedule on a clipboard, and the kitchen ready.
  shifts: () => scene([who('bells', 92, 84, 0.86, { turn: 0.6, tilt: 4, arms: [holdL, downR], held: [cup] }),
    who('khaki', 238, 76, 0.96, { turn: 0.2, arms: [[[-54, 108], [-22, 124]], [[58, 96], [34, 96]]], held: [(x, y) => board(x + 24, y - 14)] }),
    who('cook', 396, 78, 0.94, { turn: -0.4, tilt: -4, arms: [downL, [[62, 92], [58, 42]]], held: [null, ladle] }),
    who('bob', 530, 84, 0.86, { turn: -0.6, tilt: -5, arms: [holdL, downR], held: [cup] })].join(''), { tent: tent(262, 26, 0.3) }),
  // Water: jugs, and people glad of them.
  water: () => scene(`${who('honey', 118, 72, 0.96, { turn: 0.5, tilt: 4, arms: [downL, holdR], held: [null, cup] })}${who('curls', 482, 74, 0.94, { turn: -0.5, tilt: -4, arms: [holdL, downR], held: [cup] })}
<ellipse class="gd-contact" cx="306" cy="194" rx="128" ry="8"/>${[196, 268, 340].map((x, i) => `<g transform="translate(${x} ${[86, 92, 86][i]}) scale(.98)">${jug()}</g>`).join('')}`, { tent: tent(214, 6, 0.3) }),
  // Money arrived or a refund went out: thank you, bowls up.
  thanks: () => scene([who('copper', 84, 78, 0.9, { turn: 0.5, tilt: 4, arms: [downL, [[64, 84], [62, 40]]], held: [null, cup] }),
    who('leopard', 214, 78, 0.92, { turn: 0.4, tilt: -3, arms: [downL, [[62, 90], [58, 44]]], held: [null, cup] }),
    who('braids', 372, 72, 0.98, { turn: -0.3, tilt: 3, arms: [[[-64, 90], [-62, 42]], downR], held: [cup] }),
    who('plait', 508, 82, 0.9, { turn: -0.5, tilt: -4, arms: [[[-64, 90], [-62, 44]], downR], held: [cup], mouth: 'grin' })].join(''), { tent: tent(222, 22, 0.32) })
};

export const strip = (name) => `<svg class="scene" xmlns="http://www.w3.org/2000/svg" width="${STRIP.width}" height="${STRIP.height}" viewBox="0 0 ${STRIP.width} ${STRIP.height}">${STRIPS[name]()}</svg>`;
