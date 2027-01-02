// The drawings on Guide pages, placed with { "type": "drawing", "name": "bike" }
// in a page's JSON. They stand in the same desert as the camp scene on the
// donate page (camp-scene.js) and borrow its sky, ground, tents and light, but
// come in close on the things a page is about. The hour follows the theme:
// blue hour in the dark, early morning in the light (site.css, "--gd-").
//
// Two drawings can share a page: guideDrawing() puts the drawing's own name in
// front of the ids it uses.

import { html, raw } from './html.js';
import { DEFS, HORIZON, backdrop, teahouse, grain, n1 } from './camp-scene.js';
import { teaTray } from './drawings/tea-tray.js';
import { greyWater } from './drawings/grey-water.js';
import { washingUp } from './drawings/washing-up.js';
import { arriving } from './drawings/arriving.js';
import { moop } from './drawings/moop.js';
import { meeting } from './drawings/meeting.js';
import { campJobs } from './drawings/camp-jobs.js';
import { build } from './drawings/build.js';
import { dustStorm } from './drawings/dust-storm.js';
import { radioCall } from './drawings/radio.js';
import { gettingThere } from './drawings/getting-there.js';
import { lost } from './drawings/lost.js';
import { firePit } from './drawings/fire-pit.js';
import { tentSpace } from './drawings/tent-space.js';

const GROUND = 345;

// A round tube: its colour, the side in shade, and the light along its top.
export const tube = (cls, w, d, dx = 0, dy = -1) => `<path class="${cls}" stroke-width="${w}" d="${d}"/><path class="bk-lo" stroke-width="${n1(w * 0.36)}" transform="translate(${n1(-dx * w * 0.3)} ${n1(-dy * w * 0.3)})" d="${d}"/><path class="bk-hi" stroke-width="${n1(w * 0.2)}" transform="translate(${n1(dx * w * 0.27)} ${n1(dy * w * 0.27)})" d="${d}"/>`;

const polar = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
const at = (...p) => polar(...p).map(n1).join(' ');
export const arc = (cx, cy, r, a, b) => `M${at(cx, cy, r, a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${at(cx, cy, r, b)}`;

export function wheel(cx, cy, turn) {
  // Spokes leave the hub at a slant and cross on their way to the rim.
  let spokes = '';
  let beads = '';
  let beads2 = '';
  for (let i = 0; i < 28; i++) {
    const a = turn + (i * 360) / 28;
    const slant = i % 2 ? 62 : -62;
    const [x0, y0] = polar(cx, cy, 5.5, a + slant);
    const [x1, y1] = polar(cx, cy, 60, a);
    spokes += `M${n1(x0)} ${n1(y0)}L${n1(x1)} ${n1(y1)}`;
    const bead = (t) => `M${n1(x0 + (x1 - x0) * t)} ${n1(y0 + (y1 - y0) * t)}h0`;
    if (i % 4 === 0) beads += bead(0.78);
    if (i % 4 === 2) beads2 += bead(0.54);
  }
  let tread = '';
  for (let a = 0; a < 360; a += 5) tread += `M${at(cx, cy, 73.4, a)}L${at(cx, cy, 76, a + 1.2)}`;
  const ring = (cls, r, w) => `<circle class="${cls}" stroke-width="${w}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  return `<g class="gd-night">${ring('bk-halo', 61, 22)}${ring('bk-halo', 61, 12)}</g>
<path class="bk-spoke" d="${spokes}"/><path class="bk-bead" d="${beads}"/><path class="bk-bead-2" d="${beads2}"/>
${ring('bk-tyre', 70.5, 11)}<path class="bk-dust" stroke-width="1.2" d="${tread}"/>${ring('bk-wall', 66.4, 2.6)}${ring('bk-rim', 61.4, 4.6)}
<path class="bk-dust" stroke-width="5" d="${arc(cx, cy, 71.5, 48, 132)}"/><path class="bk-hi" stroke-width="1.8" d="${arc(cx, cy, 74.6, 196, 300)}"/><path class="bk-wall" stroke-width="1.2" d="${arc(cx, cy, 62, 200, 292)}"/>
<circle class="bk-hub" cx="${cx}" cy="${cy}" r="7"/><circle class="bk-eye" cx="${cx}" cy="${cy}" r="2.6"/>`;
}

export function flower(x, y, r, petal, turn) {
  const petals = Array.from({ length: 13 }, (_, i) => {
    const a = turn + (i * 360) / 13;
    return `M${at(x, y, r * 0.3, a - 16)}Q${at(x, y, r * 0.85, a - 17)} ${at(x, y, r, a)}Q${at(x, y, r * 0.85, a + 17)} ${at(x, y, r * 0.3, a + 16)}z`;
  });
  return `<path class="bk-petal${petal === 1 ? '-2' : ''}" d="${petals.filter((_, i) => i % 2).join('')}"/><path class="bk-petal" d="${petals.filter((_, i) => !(i % 2)).join('')}"/><circle class="bk-eye" cx="${x}" cy="${y}" r="${n1(r * 0.36)}"/><path class="bk-hi" stroke-width="1" stroke-dasharray=".1 2.4" d="${arc(x, y, r * 0.22, 0, 300)}"/>`;
}

// A wicker basket on the handlebars, with flowers and a flask for the road.
function basket() {
  const [top, bottom] = [134, 184];
  const left = (y) => 462 + (y - top) * 0.16;
  const right = (y) => 546 - (y - top) * 0.2;
  const rows = ['', ''];
  for (let r = 0; r < 9; r++) {
    const y = top + 7 + r * 5.1;
    for (let x = left(y) + 3 + (r % 2 ? 5.6 : 0), k = r; x < right(y) - 8; x += 11.2, k++) rows[k % 2] += `M${n1(x)} ${n1(y)}q3 -1.6 6 0`;
  }
  return `<path class="bk-stem" d="M486 138Q484 118 478 106M500 138Q502 112 504 92"/>
<path class="bk-leaf" d="M485 126q-14-2-18-12 14 0 18 12zM503 116q12-4 13-14-12 2-13 14z"/>
${flower(477, 103, 15, 0, 8)}${flower(504, 88, 17, 0, 0)}
<g transform="rotate(9 530 138)"><path class="bk-flask" d="M540 142v-30q0-5-5-7h-10q-5 2-5 7v30z"/><path class="bk-steelfill" d="M523 94q0-2 2-2h10q2 0 2 2v11h-14z"/><path class="bk-band" d="M520 116h20v5h-20z"/><path class="bk-flask-hi" stroke-width="1.8" d="M523.5 113v20"/></g>
<path class="bk-wick" d="M${left(top)} ${top}H${right(top)}L${n1(right(bottom))} ${bottom - 4}q-1 4-5 4H${n1(left(bottom) + 5)}q-4 0-5-4z"/>
<path class="bk-weave" d="${rows[0]}"/><path class="bk-weave-2" d="${rows[1]}"/>
<path class="bk-lo" stroke-width="7" d="M${n1(left(170) + 5)} 180H${n1(right(180) - 4)}"/>
${tube('bk-brim', 6, `M${left(top) - 1} ${top}H${right(top) + 1}`)}
<path class="s-red" d="M468 131q8-7 20-4 12 4 22 0l3 7q2 12-2 24-7-4-11 2-5-9-4-22-14 3-28 0z"/><path class="fold" d="M474 131q12-2 26 3M504 134q3 10 1 20"/>`;
}

// The lock: one loop of cable that goes in behind the seat tube, through the
// spokes of the back wheel and out again in front, closed by the barrel with
// the dials. The back half is drawn before the wheel and the frame, the front
// half after them, so it holds both. No key to lose.
const LOCK = { x: 354, y: 240, turn: 6 };
const lockBack = () => tube('bk-cable', 5, 'M252 236C250 226 268 219 296 220S352 216 374 219C400 223 404 245 383 243');
function lockFront() {
  const dials = ['1', '9', '8', '6'].map((d, i) => `<rect class="bk-dial" x="${n1(-22 + i * 11.4)}" y="-9.5" width="9.6" height="19" rx="1.6"/><path class="bk-dial-s" d="M${n1(-22 + i * 11.4)} -8q0-1.5 1.6-1.5h6.4q1.6 0 1.6 1.5v2.4h-9.6zM${n1(-22 + i * 11.4)} 8q0 1.5 1.6 1.5h6.4q1.6 0 1.6-1.5v-2.4h-9.6z"/><text class="bk-num" x="${n1(-17.2 + i * 11.4)}" y="4">${d}</text>`).join('');
  return `${tube('bk-cable', 5, 'M252 236C254 247 272 248 288 243S312 236 325 237')}
<g transform="translate(${LOCK.x} ${LOCK.y}) rotate(${LOCK.turn})"><rect class="bk-lock" x="-34" y="-4" width="68" height="8" rx="2.5"/><rect class="bk-lock" x="-28" y="-8" width="56" height="16" rx="5"/>${dials}<path class="bk-lock-hi" stroke-width="1.2" d="M-32 -2h4M28 -2h4"/></g>`;
}

// Streamers from the plug in the end of the grip, in the same wind as the flag.
function streamers(x, y) {
  const strands = [[4, 34], [14, 38], [-2, 28], [22, 34], [9, 46], [28, 27], [18, 47], [1, 41], [25, 41]];
  return strands.map(([dx, dy], i) => `<path class="bk-fur-${(i % 3) + 1}" stroke-width="${i % 2 ? 2.2 : 2.8}" d="M${x} ${y}q${n1(-6 + i * 0.5)} ${n1(dy * 0.3)} ${n1(dx * 0.2 - 2)} ${n1(dy * 0.55)}T${n1(x + dx)} ${n1(y + dy)}"/>`).join('');
}

// A cruiser with a coaster brake (you pedal backwards to stop), so it has no
// brake levers or cables. The proportions are taken from photos of real ones:
// wheels, seat tube, head tube and fork angles, bars and stem.
export function bike() {
  const [rx, fx, hy] = [222, 495, 269];
  const [cx, cy] = [338, 282];
  const SEAT = `M${cx} ${cy}L304.8 191`;
  const TOP = 'M439 161C404 163 350 172 306 195';
  const STAY = `M306 195C284 214 250 248 ${rx} ${hy}`;
  const LOW = `M445 177C405 183 360 200 318 228S258 262 ${rx} ${hy}`;
  const DOWN = `M448 184C424 226 387 262 ${cx} ${cy}`;
  const FORK = `M451 189L456 202C463 226 472 250 ${fx} ${hy}`;
  const STEM = 'M436 152L428 129L440 114';
  const BARS = 'M440 114C446 96 436 86 418 86L382 93';
  const CHAIN = `M${rx} 277.5L${cx} 304.5A22.5 22.5 0 0 0 360.5 282`;
  // The long shadow in front: the bike again, flattened onto the ground.
  const cast = `<g class="gd-cast" transform="translate(0 ${GROUND}) skewX(24) scale(1 -.27) translate(0 -${GROUND})"><circle stroke-width="12" cx="${rx}" cy="${hy}" r="70"/><circle stroke-width="12" cx="${fx}" cy="${hy}" r="70"/><path stroke-width="8" d="${TOP}${STAY}${LOW}${DOWN}${SEAT}L297 168${FORK}M451 189L436 152${STEM}${BARS}M${rx} ${hy}L${cx} ${cy}M318 280L298 343"/><path stroke-width="3" d="M${rx} ${hy}L200 30M520 174L${fx} ${hy}M442 156L466 174"/><path class="solid" d="M466 122h84l-10 52h-66zM262 146h62v12h-54zM300 262h60v36h-40z"/></g>`;
  const crank = (deg) => {
    const [px, py] = polar(cx, cy, 30, deg);
    return `${tube('bk-steel', 5, `M${cx} ${cy}L${n1(px)} ${n1(py)}`)}<path class="bk-dark" stroke-width="7" d="M${n1(px - 8)} ${n1(py)}h16"/><path class="bk-gold" stroke-width="2.4" d="M${n1(px - 6)} ${n1(py)}h3M${n1(px + 3)} ${n1(py)}h3"/>`;
  };
  const nut = (x, y) => `<circle class="bk-hub" cx="${x}" cy="${y}" r="4.4"/><circle class="bk-eye" cx="${x}" cy="${y}" r="1.7"/>`;
  const spring = (x) => `<path class="bk-steel" stroke-width="1.8" d="M${x} 158l5 2-6 2.4 6 2.4-6 2.4 6 2.4-5 2"/>`;
  const teeth = `<circle class="bk-steel" stroke-width="3" stroke-dasharray="1.7 1.75" stroke-linecap="butt" cx="${cx}" cy="${cy}" r="22.5"/>`;
  return `${cast}
<path class="gd-contact" d="M187 345q35-6 70 0-35 7-70 0zM460 345q35-6 70 0-35 7-70 0zM584 354q44-9 96-2-44 10-96 2z"/>
<path class="bk-steel" stroke-width="2.2" d="M${rx} ${hy}L200 30"/><path class="bulbs gd-night" stroke-dasharray=".1 13" d="M${rx} ${hy}L200 30"/>
<path class="flag-a" d="M200 30c22-10 34 8 56 0 12-4 20-5 30-3-9 5-13 9-10 19-16-4-28 8-46 7-11-1-19-4-28-1z"/><path class="fold" d="M214 30q8 10 4 22M238 33q8 9 3 20"/>
${lockBack()}${crank(195)}
${wheel(rx, hy, 8)}${wheel(fx, hy, 9)}
${tube('bk-gold', 7, arc(rx, hy, 82, 166, 340))}${tube('bk-gold', 7, arc(fx, hy, 82, 160, 316))}
<path class="bk-steel" stroke-width="2" d="M${rx} ${hy}L${at(rx, hy, 80, 172)}M${rx} ${hy}L${at(rx, hy, 80, 212)}M${fx} ${hy}L${at(fx, hy, 80, 166)}M${fx} ${hy}L${at(fx, hy, 80, 312)}"/>
<path class="bk-dark" stroke-width="4" d="M${at(rx, hy, 84, 196)}L${at(rx, hy, 89, 196)}"/><circle class="bk-tail" cx="${n1(rx - 88)}" cy="${n1(hy - 25)}" r="5"/><circle class="gd-night" cx="${n1(rx - 88)}" cy="${n1(hy - 25)}" r="17" fill="url(#cs-glow)"/>
${tube('bk-steel', 4.4, 'M318 280L298 343H288')}
${tube('bk-frame', 7, `M${rx} ${hy}L${cx} ${cy}`)}${tube('bk-frame', 7, STAY)}${tube('bk-frame', 8, LOW)}${tube('bk-frame', 10, DOWN, -0.7, -0.6)}
${tube('bk-steel', 6, 'M303 188L297 168', -0.9, -0.2)}${tube('bk-frame', 10, SEAT, -0.9, -0.2)}${tube('bk-frame', 10, TOP)}<path class="bk-dark" stroke-width="3" d="M298.1 188.8l10-3.8"/>
<path class="bk-steel" stroke-width="2.4" d="M269 171.5L298 171Q308 168 315 154"/>${spring(268)}${spring(278)}<path class="bk-dark" stroke-width="7" d="M294 170.5h6"/>
<path class="bk-seat" d="M259 150C259 142 270 141 283 144.5 298 148.5 312 145 323 145.5Q329 148 324 151.5C313 153 306 160 294 161 277 162.5 259 162 259 150z"/><path class="bk-seat-hi" stroke-width="2.2" d="M264 148c5-4 13-2 20 0s22 2.5 34 .5"/>
<path class="bk-lo" stroke-width="3.4" d="${CHAIN}"/><path class="bk-chain" stroke-width="3" d="${CHAIN}"/><path class="bk-link" stroke-width="1.2" stroke-dasharray="1.5 2" d="${CHAIN}"/>
<circle class="bk-dark" stroke-width="2.6" stroke-dasharray="1.6 1.5" cx="${rx}" cy="${hy}" r="8.5"/><path class="bk-plate" d="M214 262q9-7 20-4l7 6-3 11-14 3q-11-3-10-16z"/>${nut(rx, hy)}
<circle class="bk-ring" cx="${cx}" cy="${cy}" r="21"/>${teeth}<path class="enso-b" d="M${at(cx, cy, 13, 292)}A13 13 0 1 0 ${at(cx, cy, 13, 340)}"/>
<path class="bk-frame" stroke-width="4" d="M262 262v11M300 260v16"/><path class="bk-guard" d="M240 255Q234 260 240 266L322 264.5C334 254.5 353 258 360 270 364 277 364 284 362 291Q367 295 370 290C375 272 366 250 345 248 336 247 328 249 318 251z"/><path class="bk-guard-lo" d="M240 266L322 264.5C334 254.5 353 258 360 270 364 277 364 284 362 291 368 274 358 254 342 254 332 254 326 259 318 260.5L238 262z"/><path class="bk-hi" stroke-width="1.6" d="M242 256.5L319 253C340 246 360 252 367 270"/><path class="bolt" d="M262 260h0M300 258.5h0"/>
${crank(15)}${nut(cx, cy)}
${tube('bk-steel', 6, STEM, -0.9, -0.2)}${tube('bk-frame', 13, 'M439.6 161.5L450 187', -0.9, 0.2)}<path class="bk-dark" stroke-width="3.6" d="M430.4 156.2l13-5.2"/><path class="bk-gold" stroke-width="3" d="M432 160.6l13-5.2M443.5 190.4l12.5-5"/>
${tube('bk-frame', 8, FORK, 0.8, -0.5)}
<path class="bk-steel" stroke-width="3" d="M439 157L466 174H552M474 174L${fx} ${hy}M534 174L${fx} ${hy}"/>${nut(fx, hy)}
<path class="bk-dark" stroke-width="3.4" d="M548 175v7"/><path class="bk-steelfill" d="M545 184q4-8 15-9v20q-11-1-15-7z"/><ellipse class="bk-lamp" cx="560" cy="185" rx="3.2" ry="10.5"/><circle class="gd-night" cx="563" cy="185" r="40" fill="url(#cs-glow)"/>
${streamers(381, 93)}${tube('bk-steel', 6, BARS)}${tube('bk-dark', 9, 'M407 88L382 93')}<circle class="bk-hub" cx="440" cy="114" r="5.5"/><circle class="bk-eye" cx="440" cy="114" r="1.8"/>
<path class="bk-dark" stroke-width="4" d="M418 87v-5"/><path class="s-gold" d="M407.5 82a10.5 10.5 0 0 1 21 0z"/><path class="bk-hi" stroke-width="1.6" d="M410.5 78.5a8 8 0 0 1 7-5"/>
<g transform="translate(4 -12)">${basket()}</g>
<path class="bk-strap" stroke-width="4.6" d="M443 108L473 124V136"/><path class="bk-gold" stroke-width="1.6" d="M470.5 128h5v5h-5z"/>
${lockFront()}`;
}

// A seven-gallon jug, the kind that fits in a car and has a tap.
export function jug() {
  return `<g>
<path class="jg-a" d="M4 24q0-8 8-9h42q8 1 8 9v72q0 8-8 8H12q-8 0-8-8z"/><path class="jg-b" d="M58 16l20-8q6 0 6 7v70q0 5-4 8l-22 11q4-3 4-8V24q0-6-4-8z"/><path class="jg-c" d="M12 15L30 6h50q3 0 4 4L58 16q-2-1-4-1z"/>
<path class="jg-w" d="M4 42q15 4 29 0t29 0l22-9v52q0 5-4 8l-22 11q-2 0-4 0H12q-8 0-8-8z"/><path class="jg-l" stroke-width="1.6" d="M5.5 42.3q14 3.7 27.5-.3t29 0l21-8.6"/>
<path class="jg-d" stroke-width="2.2" d="M14 54h38M14 64h38M14 74h22M68 38v44M75 35v43"/><path class="jg-l" stroke-width="2" d="M8 92V26q0-6 6-7h26"/>
<path class="bk-lo" stroke-width="6" d="M33 7q2-11 14-12h14q10 1 11 11"/>${tube('jg-hand', 6, 'M32 6q2-11 14-12h14q10 1 11 11')}
<path class="jg-cap-d" d="M15 14v-6h16v6q-8 3-16 0z"/><path class="jg-cap" d="M15 8q0-3 8-3t8 3-8 3-8-3z"/>
<path class="jg-cap" d="M40 82h12v6H40z"/><path class="jg-cap-d" d="M43 86h7v11h-7z"/><path class="jg-cap" d="M41 77h10v5H41z"/>
</g>`;
}

const DRAWINGS = {
  'grey-water': greyWater,
  'washing-up': washingUp,
  arriving,
  meeting,
  'camp-jobs': campJobs,
  bike: {
    box: '56 14 636 402',
    alt: 'Drawing: a bright pink cruiser bike parked in camp, with a wicker basket of flowers on the front, a flag at the back, lights in its wheels and a number lock holding its back wheel to the frame. A full water jug stands beside it.',
    draw: () => `${DEFS}<g transform="translate(-250 -10)">${backdrop(false)}</g>
<g transform="translate(48 92) scale(.5)">${teahouse()}</g>
${grain('gr-d', 8, 260, [40, HORIZON + 50, 700, 420], (u, v) => 0.3 + v * 0.6)}<path class="gd-cast-jug" d="M592 353h54l21-10 34 25H628z"/>${bike()}<g transform="translate(588 250)">${jug()}</g>`
  },
  'tea-tray': teaTray,
  moop,
  build,
  'dust-storm': dustStorm,
  radio: radioCall,
  'tent-space': tentSpace,
  'fire-pit': firePit,
  'getting-there': gettingThere,
  lost
};

/** The drawing called `name`, for a Guide page. */
export function guideDrawing(name, where) {
  const d = DRAWINGS[name];
  if (!d) throw new Error(`${where}: no drawing "${name}" in src/lib/guide-drawings.js`);
  const own = d.draw().replace(/(\bid="|url\(#|href="#)/g, `$1${name}-`);
  return html`<div class="gd"><svg class="scene" viewBox="${d.box}" role="img" aria-label="${d.alt}">${raw(own)}</svg></div>`;
}
