// An evening at camp's fire pit, for "Shade, shower and shared spaces": the
// camp's cast in a ring round the fire, and the camper with the braids on
// their feet, telling a story with both arms. The fire is in a raised steel
// bowl, because nothing burns on the bare playa.

import { DEFS, backdrop, teahouse, grain, n1, HORIZON } from '../camp-scene.js';
import { CAST_DEFS, cup, figure } from './cast.js';
import { line } from './outfit.js';

const [FX, FY] = [374, 352];

const flame = (cls, dx, h, w, lean = 6) => `<path class="${cls}" d="M${FX + dx - w} ${FY + 2}C${FX + dx - w * 1.5} ${n1(FY - h * 0.38)} ${n1(FX + dx - w * 0.2)} ${n1(FY - h * 0.5)} ${FX + dx + lean} ${FY - h}C${n1(FX + dx + w * 0.55)} ${n1(FY - h * 0.62)} ${n1(FX + dx + w * 1.55)} ${n1(FY - h * 0.4)} ${FX + dx + w} ${FY + 2}z"/>`;
const log = (x1, y1, x2, y2, w) => `${line('fp-log', w, `M${x1} ${y1}L${x2} ${y2}`)}${line('fp-log-l', 1.6, `M${x1 + 3} ${y1 - w * 0.24}L${x2 - 3} ${y2 - w * 0.24}`)}<ellipse class="fp-cut" cx="${x2}" cy="${y2}" rx="${w * 0.36}" ry="${w * 0.5}"/><ellipse class="fp-ring" cx="${x2}" cy="${y2}" rx="${w * 0.17}" ry="${w * 0.25}"/>`;

export function fire() {
  const leg = (x, y) => line('fp-steel-2', 7, `M${x} ${FY + 22}L${x + (x - FX) * 0.24} ${y}`);
  const embers = [[-58, -96, 2], [-34, -138, 1.6], [-8, -168, 2], [22, -150, 1.500], [44, -118, 2.200], [66, -156, 1.500], [38, -196, 1.600], [84, -112, 1.400], [58, -222, 1.200], [-22, -204, 1.300]];
  return `<ellipse class="gd-contact" cx="${FX}" cy="${FY + 53}" rx="88" ry="9"/>${leg(FX, FY + 42)}
<path class="fp-steel-in" d="M${FX - 84} ${FY}a84 15 0 0 1 168 0z"/>
${log(FX - 58, FY - 2, FX + 44, FY - 20, 17)}${log(FX + 60, FY + 1, FX - 40, FY - 24, 16)}
${flame('fp-f1', -32, 88, 25, 12)}${flame('fp-f1', 34, 76, 25, -4)}${flame('fp-f1', 2, 128, 38, 9)}
${flame('fp-f2', -26, 58, 17, 10)}${flame('fp-f2', 30, 50, 17, -2)}${flame('fp-f2', 3, 94, 26, 6)}
${flame('fp-f3', -20, 34, 10, 7)}${flame('fp-f3', 26, 30, 10)}${flame('fp-f3', 3, 60, 16, 4)}
${log(FX - 46, FY + 4, FX + 26, FY - 4, 15)}
<path class="fp-steel" d="M${FX - 84} ${FY}a84 15 0 0 0 168 0q-8 34-58 38h-52q-50-4-58-38z"/><path class="fp-steel-lo" d="M${FX - 78} ${FY + 14}q14 20 52 24h52q38-4 52-24-30 14-78 14t-78-14z"/>${line('fp-lip', 3.2, `M${FX - 84} ${FY}a84 15 0 0 0 168 0`)}<path class="fp-hole" d="M${[-52, -30, -7, 16, 39].map((dx) => `${FX + dx} ${FY + 26 - Math.abs(dx + 0) * 0.08}h5`).join('M')}"/>
${leg(FX - 52, FY + 54)}${leg(FX + 52, FY + 54)}
<g class="fp-spark">${embers.map(([dx, dy, r]) => `<circle cx="${FX + dx}" cy="${FY + dy}" r="${r}"/>`).join('')}</g>`;
}

// A folding camp chair, in the units of the person in it: back first, then arms.
export const chairBack = (at) => `<g ${at}><path class="fp-frame" d="M-52 92V212M52 92V212M-46 206L46 160M46 206L-46 160"/><path class="fp-cloth" d="M-54 62Q0 74 54 62L50 156H-50z"/><path class="fp-cloth-lo" d="M-50 146H50L46 170H-46z"/></g>`;
export const chairArms = (at) => `<g ${at}>${line('fp-frame-2', 4, 'M-62 126V212M62 126V212')}${line('fp-arm', 11, 'M-64 122L-52 114M64 122L52 114')}</g>`;

// A crate for a table, with the big pot and two bowls on it.
export const crate = (x, y) => `<g transform="translate(${x} ${y})"><ellipse class="gd-contact" cx="4" cy="40" rx="50" ry="6"/><path class="wd" d="M-40 0H40V40H-40z"/><path class="wd-s" d="M-40 11H40v4H-40zM-40 25H40v4H-40z"/><path class="wu-top" d="M-44-6H44V2H-44z"/>
<path class="fp-pot-h" d="M-20-34Q-8-62 10-34"/><path class="fp-pot" d="M-26-20Q-26-36-5-36T16-20Q15-6 8-6H-18Q-25-6-26-20zM14-26l14-9 3 3-12 18zM-10-38h10v4h-10z"/>${line('ct-glint', 1.6, 'M-20-22Q-18-30-10-32')}${line('ct-steam', 2, 'M31-40q-6-8 0-15t0-13')}
<g transform="translate(33 -9) scale(.72)"><path class="ct-white" d="M-11-15H11Q11 0 4 3H-4Q-11 0-11-15z"/><path class="ct-bowl" d="M-10.500-9Q-8-5-5-9T0-9 5-9 10.500-9"/><ellipse class="ct-tea" cy="-15" rx="10" ry="2.600"/></g></g>`;

function draw() {
  const hold = [[-50, 104], [-16, 106]];
  const rest = [[52, 104], [26, 134]];
  const sit = (who, x, base, k, turn, more = {}) => `<ellipse class="gd-contact" cx="${x}" cy="${base}" rx="${n1(70 * k)}" ry="${n1(9 * k)}"/>${figure(who, { at: [x, base - 176 * k], k, pose: 'floor', turn, tilt: turn * 4, arms: [hold, rest], held: [cup], ...more })}`;
  const mirror = { arms: [[[-52, 104], [-26, 134]], [[50, 104], [16, 106]]], held: [null, cup] };
  const chair = [120, 392, 0.84];
  const at = `transform="translate(${chair[0]} ${n1(chair[1] - 211 * chair[2])}) scale(${chair[2]})"`;
  return `${DEFS}${CAST_DEFS}<defs><radialGradient id="fp-warm" gradientUnits="userSpaceOnUse" cx="${FX}" cy="${FY - 40}" r="330"><stop offset="0" class="fp-g1"/><stop offset=".55" class="fp-g2"/><stop offset="1" class="fp-g0"/></radialGradient><radialGradient id="fp-dark" gradientUnits="userSpaceOnUse" cx="${FX}" cy="${FY - 40}" r="400"><stop offset=".35" class="fp-d0"/><stop offset="1" class="fp-d1"/></radialGradient></defs>
<g transform="translate(-250 -32)">${backdrop(false)}</g>
<g transform="translate(40 60) scale(.42)">${teahouse()}</g>
${grain('gr-d', 8, 260, [40, HORIZON + 40, 700, 420], (u, v) => 0.3 + v * 0.6)}
<ellipse class="fp-pool" cx="${FX}" cy="${FY + 20}" rx="330" ry="92"/>
${figure('horns', { at: [238, 150], k: 0.58, pose: 'stand', turn: 0.6, tilt: 5, mouth: 'grin', arms: [[[-54, 104], [-20, 104]], [[50, 104], [46, 146]]], held: [cup] })}${figure('curls', { at: [498, 146], k: 0.58, pose: 'stand', turn: -0.5, tilt: -3, arms: [[[-56, 104], [-52, 146]], [[54, 104], [20, 108]]], held: [null, cup] })}${figure('bells', { at: [590, 148], k: 0.58, pose: 'stand', turn: -0.7, tilt: -5, mouth: 'grin', arms: [[[-54, 104], [-20, 104]], [[56, 104], [52, 146]]], held: [cup] })}
${figure('braids', { at: [FX, 124], k: 0.82, pose: 'stand', turn: 0.3, tilt: 5, mouth: 'tale', arms: [[[-80, 66], [-104, -2]], [[82, 60], [114, 2]]], held: ['open', 'open'] })}
${sit('afro', 284, 330, 0.76, 1)}${sit('honey', 466, 330, 0.76, -1, mirror)}
${sit('porkpie', 208, 356, 0.84, 1)}${sit('copper', 546, 356, 0.84, -1, mirror)}
${chairBack(at)}<ellipse class="gd-contact" cx="${chair[0]}" cy="${chair[1]}" rx="62" ry="8"/>${figure('khaki', { at: [chair[0], n1(chair[1] - 211 * chair[2])], k: chair[2], pose: 'chair', turn: 1, tilt: 4, arms: [[[-56, 102], [-52, 116]], [[50, 104], [14, 108]]], held: [null, cup] })}${chairArms(at)}
${sit('longhair', 626, 394, 0.92, -1, mirror)}
<rect class="gd-night" x="20" y="-20" width="720" height="460" fill="url(#fp-dark)"/><rect x="20" y="-20" width="720" height="460" fill="url(#fp-warm)"/>
${crate(516, 372)}${fire()}`;
}

export const firePit = {
  box: '56 14 636 402',
  alt: 'Drawing: an evening at the fire pit. A camper with long braids and an army overall stands behind the fire with both arms in the air, telling a story. Nine others listen round it with bowls of tea: one in a camp chair in big round glasses, others on the ground in a hat with a headlamp, a yellow dress and a teal headband, long straight hair, a crown of flowers and a black T-shirt, and three standing behind with purple hair, a big mop of curls and a fur collar. The fire burns in a raised steel bowl, and a teapot waits on a crate.',
  draw
};
