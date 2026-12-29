// The grey water steps on the Guide's Water page, side by side in camp, in the
// order of the numbered list under the drawing: strain it through a bandana,
// soak up the oil with a paper towel, put the scraps in a doubled-up trash
// bag, and let what's left dry off on a towel on the cooler. The rest waits in
// a jug with a screw cap. Nothing in the picture drips on the ground.
//
// The jug and the cooler take their proportions from makers' photos.

import { DEFS, HORIZON, backdrop, teahouse, grain, n1 } from '../camp-scene.js';
import { tube } from '../guide-drawings.js';
import { stepLanterns } from './step-lanterns.js';

const GROUND = 345;
const RIM = 228;
const FLOOR = 334;
const STEPS = [158, 282, 398, 548];

// Half the width of a bucket at height y.
const half = (y) => 45 + ((FLOOR - y) / (FLOOR - RIM)) * 9;
const oval = (cls, x, y, rx, ry) => `<ellipse class="${cls}" cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}"/>`;

// A clear bucket, so you can see the water in it. `inside` is drawn between
// its back and front walls, `over` across its rim.
function bucket(cx, level, inside, over) {
  const [t, b, w] = [half(RIM), half(FLOOR), half(level)];
  const wall = `M${cx - t} ${RIM}L${cx - b} ${FLOOR}A${b} 12 0 0 0 ${cx + b} ${FLOOR}L${cx + t} ${RIM}`;
  let marks = '';
  for (let y = 250, i = 0; y < 326; y += 12, i++) marks += `M${n1(cx + half(y) - 6)} ${y + 5}h${i % 2 ? -7 : -13}`;
  return `<path class="gw-wall" d="${wall}A${t} 11 0 0 1 ${cx - t} ${RIM}z"/><path class="gw-back" stroke-width="1.6" d="M${cx - t} ${RIM}A${t} 11 0 0 1 ${cx + t} ${RIM}"/>
<path class="gw-water" d="M${n1(cx - w)} ${level}L${cx - b} ${FLOOR}A${b} 12 0 0 0 ${cx + b} ${FLOOR}L${n1(cx + w)} ${level}z"/>${oval('gw-top', cx, level, w, 12)}
${inside}
<path class="gw-glare" d="M${n1(cx - t + 9)} ${RIM + 16}L${n1(cx - b + 8)} ${FLOOR - 6}q5 3 9 3.6L${n1(cx - t + 19)} ${RIM + 18}z"/><path class="gw-mark" stroke-width="1.6" d="${marks}"/><path class="gw-edge" stroke-width="1.8" d="${wall}"/>
<path class="gw-lug" d="M${cx - t - 1} ${RIM + 6}h-7q-3 0-3 3v5q0 3 3 3h8zM${cx + t + 1} ${RIM + 6}h7q3 0 3 3v5q0 3-3 3h-8z"/>
<path class="gw-rim" stroke-width="5" d="M${cx - t} ${RIM}A${t} 11 0 0 0 ${cx + t} ${RIM}"/><path class="bk-hi" stroke-width="1.3" d="M${cx - t + 6} ${RIM + 4}A${t} 11 0 0 0 ${cx + 10} ${RIM + 10}"/>${over}`;
}

const pasta = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path class="gw-pasta" stroke-width="4.6" d="M-6 1q6-5 12 0"/><path class="gw-pasta-hi" stroke-width="1.2" d="M-5 0q5-4 9-1"/></g>`;
const carrot = (x, y) => `<circle class="gw-carrot" cx="${x}" cy="${y}" r="3.8"/><circle class="gw-carrot-hi" cx="${x - 0.6}" cy="${y - 0.6}" r="1.5"/>`;
const leaf = (x, y, turn) => `<path class="bk-leaf" transform="translate(${x} ${y}) rotate(${turn})" d="M-7 0q6-7 14 0-7 6-14 0z"/>`;
const peg = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path class="gw-peg" d="M-3.6-13h7.2l-.8 26h-5.6z"/><path class="gw-peg-d" stroke-width="1.2" d="M0-13v26"/><path class="bk-steel" stroke-width="1.8" d="M-4-1h8"/></g>`;

// 1. Dish water goes out of the pan, through a bandana pegged over a bucket.
function strain() {
  const x = STEPS[0];
  // The cloth sags under the weight. Its hem and corners hang over the rim.
  const sag = `<path class="gw-cloth-in" d="M${x - 53} 230C${x - 38} 268 ${x - 18} 280 ${x} 280S${x + 38} 268 ${x + 53} 230z"/><path class="fold" d="M${x - 40} 240q10 26 34 38M${x + 40} 240q-10 26-34 38M${x - 14} 244q2 20 10 35M${x + 16} 244q-2 20-10 35"/>`;
  const drops = [[x, 288], [x - 6, 297], [x + 5, 301]].map(([dx, dy]) => `<path class="gw-drop" d="M${dx} ${dy - 5}q4.4 6 0 8.4-4.4-2.4 0-8.4z"/>`).join('');
  const rings = `<ellipse class="gw-ring" stroke-width="1.4" cx="${x}" cy="312" rx="13" ry="2.6"/><ellipse class="gw-ring" stroke-width="1.1" cx="${x}" cy="312" rx="25" ry="5"/>`;
  const hem = `M${x - 55} 227A55 12 0 0 0 ${x + 55} 227L${x + 64} 268Q${x + 50} 262 ${x + 41} 249Q${x} 262 ${x - 41} 249Q${x - 50} 262 ${x - 64} 268z`;
  let dots = '';
  for (let i = -4; i <= 4; i++) dots += `M${x + i * 10.4} ${n1(246.6 - i * i * 0.42)}h0`;
  const cloth = `${oval('gw-cloth-top', x, RIM - 1, 54, 11.5)}<path class="gw-cloth-in" d="M${x - 44} 229Q${x} 215 ${x + 44} 229 ${x} 245 ${x - 44} 229z"/>${oval('gw-top', x + 4, 231, 29, 5)}
${pasta(x - 16, 231, -14)}${carrot(x - 5, 233)}${leaf(x + 1, 229, 12)}${pasta(x + 10, 234, 24)}${carrot(x + 31, 230)}${pasta(x - 27, 228, 30)}
<path class="s-red" d="${hem}"/><path class="gw-stitch" stroke-width="1.5" d="M${x - 60} 261Q${x - 48} 256 ${x - 40} 244.6Q${x} 257 ${x + 40} 244.6Q${x + 48} 256 ${x + 60} 261"/><path class="gw-dots" stroke-width="3" d="${dots}M${x - 53} 246h0M${x + 53} 246h0"/><path class="fold" d="M${x - 46} 236l-6 20M${x + 46} 236l6 20M${x - 16} 240l-2 14M${x + 22} 240l2 12"/>${peg(x - 33, 236, 12)}${peg(x + 33, 236, -12)}`;
  const stream = `<path class="gw-pour" stroke-width="9" d="M165 149Q176 152 177 172V228"/><path class="gw-pour-hi" stroke-width="2" d="M167 148Q179 152 179.5 174V222"/><path class="gw-foam" d="M168 231q0-4 4-4 2-3 5-2 4-2 6 2 4 0 4 4-9 4-19 0z"/>`;
  // The pan and the hand that holds it, in the pan's own frame.
  const finger = (fx, len) => `<path class="gw-skin" stroke-width="9.4" d="M${fx} -43V${-43 + len}"/><path class="gw-skin-lo" stroke-width="1.1" d="M${fx + 4.8} -41V${-44 + len}"/>`;
  const specks = [[-24, -22], [-14, -12], [-3, -20], [8, -9], [19, -18], [-20, -5], [2, -4], [25, -25], [13, -24], [-9, -26]].map(([a, b]) => `M${a} ${b}h0`).join('');
  const pan = `<g transform="translate(125 165) rotate(25)"><path class="gw-pan" d="M-33 -34L-30 -5Q-29 1 -23 1H23Q29 1 30 -5L33 -34z"/><path class="gw-pan-lo" d="M8 1H23Q29 1 30 -5L33 -34H22Q22 -10 8 1z"/><path class="gw-speck" stroke-width="1.7" d="${specks}"/><path class="gw-shine" stroke-width="2.4" d="M-27 -26L-25 -8"/>
${oval('gw-pan-in', 0, -34, 33, 7)}<path class="gw-top" d="M33 -34Q22 -27.3 0 -27 14 -36 33 -34z"/><path class="gw-lip" stroke-width="2.6" d="M-33 -34A33 7 0 0 0 33 -34A33 7 0 0 0 -33 -34"/>
<path class="gw-palm" stroke-width="19" d="M-130 -35L-84 -36"/><path class="gw-palm" stroke-width="22" d="M-80 -37h14"/>
${tube('gw-handle', 7, 'M-30 -31Q-44 -35 -88 -36')}<path class="bk-dark" stroke-width="1.6" d="M-29 -27l-5 -1M-29 -33l-5 -1"/>
<path class="gw-skin" stroke-width="10" d="M-82 -41Q-66 -50 -45 -45"/><path class="gw-skin-lo" stroke-width="1.1" d="M-74 -40Q-60 -44 -44 -40"/>${finger(-49, 13)}${finger(-58.4, 15)}${finger(-67.8, 15)}${finger(-77, 12)}
<path class="gw-sleeve" d="M-140 -50L-94 -49Q-90 -36 -95 -22L-140 -20z"/><path class="gw-cuff" stroke-width="4" d="M-95 -48Q-91 -36 -96 -23"/><path class="fold" d="M-112 -47q5 10 1 24"/></g>`;
  return bucket(x, 312, sag + drops + rings, cloth) + stream + pan;
}

// 2. A paper towel laid flat on the water soaks up the oil that floats there.
// It stays inside the bucket: hung over the rim, it would wick water out.
function soak() {
  const x = STEPS[1];
  const y = 262;
  const oil = [[-42, 1, 5, 2], [41, 3, 5.5, 2.2], [33, -7, 3.6, 1.4], [-24, 9.4, 4, 1.4], [12, 10, 5, 1.5], [-34, -6, 3, 1.2]].map(([a, b, r, q]) => oval('gw-oil', x + a, y + b, r, q)).join('');
  const sheet = `M${x - 25} ${y - 9}Q${x} ${y - 11} ${x + 24} ${y - 8}L${x + 36} ${y + 5}Q${x + 2} ${y + 9} ${x - 37} ${y + 5}z`;
  // One corner has not gone under yet.
  const curl = `M${x + 24} ${y - 8}Q${x + 33} ${y - 14} ${x + 39} ${y - 24}Q${x + 45} ${y - 10} ${x + 36} ${y + 5}Q${x + 27} ${y + 2} ${x + 24} ${y - 8}z`;
  let quilt = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) quilt += `M${n1(x - 22 - r * 2.6 + c * (8.4 + r))} ${n1(y - 6.6 + r * 3.2)}h0`;
  return `${bucket(x, y, `${oil}<path class="gw-paper" d="${sheet}"/><path class="gw-soak" d="M${x - 33} ${y + 1}Q${x - 26} ${y - 6} ${x - 14} ${y - 3}T${x + 4} ${y - 2} ${x + 20} ${y + 1} ${x + 33} ${y + 2}L${x + 36} ${y + 5}Q${x + 2} ${y + 9} ${x - 37} ${y + 5}z"/><path class="gw-quilt" stroke-width="1.6" d="${quilt}"/><path class="gw-paper" d="${curl}"/><path class="gw-paper-lo" d="M${x + 39} ${y - 24}Q${x + 45} ${y - 10} ${x + 36} ${y + 5}Q${x + 38} ${y - 8} ${x + 39} ${y - 24}z"/>`, '')}${roll(220, 360)}`;
}

// The roll the sheet came from, standing on its end.
function roll(x, base) {
  const top = base - 78;
  let quilt = '';
  for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) quilt += `M${x - 13 + c * 9 + (r % 2) * 4} ${top + 12 + r * 7.6}h0`;
  return `<path class="gw-paper" d="M${x - 20} ${top}V${base - 5}A20 5 0 0 0 ${x + 20} ${base - 5}V${top}z"/><path class="gw-paper-lo" d="M${x + 9} ${top + 4}V${base - 0.6}Q${x + 20} ${base - 2} ${x + 20} ${base - 5}V${top}z"/><path class="gw-quilt" stroke-width="1.8" d="${quilt}"/>
<path class="gw-paper" d="M${x + 14} ${top + 3}Q${x + 22} ${top + 6} ${x + 27} ${top + 3}V${base - 5}Q${x + 22} ${base - 1} ${x + 14} ${base - 1.6}z"/><path class="fold" d="M${x + 14} ${top + 4}V${base - 2}"/>
${oval('gw-paper', x, top, 20, 5)}<path class="fold" d="M${x - 14} ${top}a14 3.4 0 1 0 14 -3.4"/>${oval('gw-tube', x, top, 7, 2)}`;
}

// 3. The scraps and the paper towel, in one trash bag inside another.
function bag() {
  const x = STEPS[2];
  return `<path class="gw-bag" d="M${x - 35} 216C${x - 40} 236 ${x - 55} 262 ${x - 55} 298Q${x - 55} 330 ${x - 47} 343Q${x - 24} 350 ${x} 347T${x + 45} 343Q${x + 55} 326 ${x + 54} 296C${x + 53} 262 ${x + 40} 238 ${x + 35} 216z"/>
<path class="gw-bag-lo" d="M${x + 35} 216C${x + 40} 238 ${x + 53} 262 ${x + 54} 296Q${x + 55} 326 ${x + 45} 343Q${x + 24} 350 ${x + 8} 347Q${x + 36} 322 ${x + 32} 284T${x + 18} 220z"/>
<path class="gw-bag-hi" stroke-width="2.4" d="M${x - 34} 244Q${x - 47} 270 ${x - 47} 300M${x - 22} 240Q${x - 30} 262 ${x - 28} 284M${x - 38} 316q2 12 6 18M${x - 4} 244q-6 22 0 44M${x + 14} 242q8 22 6 40M${x - 12} 318q8-10 22-10"/>
${oval('gw-bag-in', x, 210, 37, 10)}
<path class="gw-paper" d="M${x - 27} 212Q${x - 34} 196 ${x - 20} 193L${x - 15} 184 ${x - 5} 188 ${x + 4} 181 ${x + 9} 191 ${x + 17} 195Q${x + 22} 208 ${x + 12} 214z"/><path class="gw-soak" d="M${x - 27} 212Q${x - 31} 202 ${x - 22} 201T${x - 12} 212zM${x + 2} 196Q${x + 8} 194 ${x + 15} 200 ${x + 16} 208 ${x + 6} 207 ${x} 203 ${x + 2} 196z"/><path class="fold" d="M${x - 15} 185l5 12-8 9M${x + 4} 182l-5 13 9 8M${x + 9} 191l-6 5"/>
${pasta(x + 22, 207, -20)}${leaf(x + 28, 212, -30)}${carrot(x + 14, 211)}${pasta(x - 22, 212, 18)}${carrot(x - 11, 214)}${pasta(x + 3, 214, 8)}
<path class="gw-liner" d="M${x - 38} 210A38 11 0 0 0 ${x + 38} 210Q${x + 42} 222 ${x + 43} 236Q${x + 35} 233 ${x + 29} 241 ${x + 20} 237 ${x + 12} 244 ${x + 3} 239 ${x - 6} 245 ${x - 15} 238 ${x - 24} 242 ${x - 33} 235 ${x - 43} 237Q${x - 42} 222 ${x - 38} 210z"/><path class="gw-liner-lo" stroke-width="1.5" d="M${x - 27} 221q-4 8-4 14M${x - 11} 224q-2 7-1 13M${x + 7} 224q3 7 2 14M${x + 25} 221q4 7 5 14"/><path class="gw-liner-e" stroke-width="2.4" d="M${x - 38} 210A38 11 0 0 0 ${x + 38} 210"/>`;
}

// 4. A damp towel on the cooler: the wind dries it, and that keeps the cooler cold.
function cooler() {
  const [l, r, s] = [470, 612, 644];
  const top = 246;
  const stripe = (a, w, cls) => `<path class="${cls}" d="M${a + 22} 224h${w}l-12 24v37q-${w / 2} 3-${w} 0v-37z"/>`;
  return `<path class="gw-cool-s" d="M${r} ${top + 14}L${s} ${top - 6}V328L${r} 345z"/><path class="gw-cool" d="M${l} ${top + 14}H${r}V345H${l + 5}q-5 0-5-5z"/>
<path class="gw-white" d="M${l} 322H${r}V346H${l + 6}q-6 0-6-6z"/><path class="gw-white-s" d="M${r} 322L${s} 304V328L${r} 346z"/><path class="bk-lo" stroke-width="1.4" d="M${l} 322H${r}L${s} 304"/>
<path class="gw-lid-t" d="M${l - 2} ${top}L${l + 22} 224H${s - 2}L${r + 2} ${top}z"/><path class="gw-cool" d="M${l - 3} ${top}q0-3 3-3H${r + 3}V${top + 11}H${l - 3}z"/><path class="gw-cool-s" d="M${r + 3} ${top - 3}L${s + 1} 223V${top - 12}L${r + 3} ${top + 11}z"/>
<path class="gw-white" d="M${l - 3} ${top + 11}H${r + 3}v4H${l - 3}z"/><path class="gw-white-s" d="M${r + 3} ${top + 11}L${s + 1} ${top - 12}v4L${r + 3} ${top + 15}z"/>
<path class="bk-hi" stroke-width="1.6" d="M${l + 4} 274v38"/><path class="gw-shine" stroke-width="3" d="M${l + 12} 300v12"/>
<path class="bk-dark" stroke-width="5" d="M623 272L636 264V286L623 294z"/><path class="bk-steel" stroke-width="2.6" d="M623 272L636 264V286L623 294z"/>
<path class="gw-towel" d="M508 224H606Q600 236 588 247V286Q576 290 564 286T540 287 516 286 484 286V247Q498 236 508 224z"/>
${stripe(492, 8, 'gw-towel-2')}${stripe(506, 4, 'gw-towel-3')}${stripe(562, 4, 'gw-towel-3')}${stripe(572, 8, 'gw-towel-2')}
<path class="gw-damp" d="M516 230Q528 225 548 226T584 229Q592 234 585 243L581 247.5Q583 262 572 268T546 272Q526 275 513 267 502 260 504 247.5 507 236 516 230z"/><path class="gw-wet" stroke-width="1.8" d="M520 233q14-4 30-3M560 231l10 1M510 254q1 7 6 9"/>
<path class="gw-fold" stroke-width="1.6" d="M484 247.500H588"/><path class="fold" d="M500 252v32M524 252q-2 16 0 33M552 252q2 16 0 33M577 252v32"/><path class="gw-fringe" stroke-width="1.5" stroke-dasharray=".1 3.6" d="M587 286.6Q576 290.6 564 286.6T540 287.6 516 286.6 485 286.6"/>
<path class="steam" d="M528 214c-6-10 10-14 6-26 4-6 10-8 16-8M556 212c-6-10 12-14 8-28 4-6 10-8 18-7M584 214c-4-8 8-12 6-22 4-5 8-6 14-6"/>`;
}

// The rest goes home in the jug its water came in: one gallon, screwed shut.
function jug() {
  const body = 'M633 296Q633 290 637 286L650 268Q652 264 652 260H662Q662 266 666 270L678 286Q682 290 682 296V350Q682 358 674 358H641Q633 358 633 350z';
  return `<path class="gw-jug" d="${body}"/><path class="gw-water" d="M633 300Q646 304 658 300T682 300V350Q682 358 674 358H641Q633 358 633 350z"/><path class="gw-ring" stroke-width="1.6" d="M634 300Q646 304 658 300T681 300"/>
<path class="gw-jug-lo" d="M670 276L678 286Q682 290 682 296V350Q682 358 674 358H664Q672 352 672 342V300Q672 288 666 280z"/>
${tube('gw-jug-h', 5.6, 'M662 266Q676 262 678 270L678.5 288')}
<path class="gw-mark" stroke-width="1.8" d="M634 306H681M634 344H681"/><path class="gw-shine" stroke-width="2.6" d="M639 312v26M642 288l8-11"/><path class="gw-edge" stroke-width="1.6" d="${body}"/>
<path class="jg-cap-d" d="M649.5 259h15v3.500h-15z"/><path class="jg-cap" d="M650 249q0-2 2-2h10q2 0 2 2v9h-14z"/><path class="fold" d="M653.5 249.500v8M657 249.500v8M660.5 249.500v8"/>`;
}

// Long shadows toward the viewer: every shape again, flattened on the ground.
function shadows() {
  const pail = (x) => `<path class="solid" d="M${x - 54} ${RIM}H${x + 54}L${x + 45} ${GROUND}H${x - 45}z"/>`;
  const flat = `${pail(STEPS[0])}${pail(STEPS[1])}<path class="solid" d="M343 298Q346 250 361 210L378 184H410L434 210Q452 250 452 298L445 345H351zM470 243L492 224H644V345H470z"/>`;
  return `<g class="gd-cast" transform="translate(0 ${GROUND}) skewX(24) scale(1 -.27) translate(0 -${GROUND})">${flat}</g><path class="gd-cast-jug" d="M634 357h46l26 24h-24zM201 359h38l12 20h-34z"/>
<path class="gd-contact" d="M108 344q50-7 100 0-50 9-100 0zM196 358q24-6 54 0-26 6-54 0zM232 344q50-7 100 0-50 9-100 0zM338 345q60-8 118 0-58 9-118 0zM462 345q80-6 156 0l32-16q4 4-2 8l-32 14q-80 5-154-6zM626 357q32-7 62 0-30 7-62 0z"/>`;
}

export const greyWater = {
  box: '56 14 636 402',
  alt: 'Drawing, in four numbered steps: dish water is poured through a bandana pegged over a bucket, a paper towel soaks up the oil floating on the water, the food scraps and the paper towel go in a doubled-up trash bag, and a damp towel dries on top of a cooler. Beside it stands a gallon jug with its screw cap on.',
  draw: () => `${DEFS}<g transform="translate(-250 -10)">${backdrop(false)}</g>
<g transform="translate(388 92) scale(.5)">${teahouse()}</g>
${grain('gr-d', 8, 260, [40, HORIZON + 50, 700, 420], (u, v) => 0.3 + v * 0.6)}${shadows()}${stepLanterns(STEPS)}${strain()}${soak()}${bag()}${cooler()}${jug()}`
};
