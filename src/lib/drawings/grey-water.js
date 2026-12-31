// The grey water steps on the Guide's Water page, side by side in camp, in the
// order of the numbered list under the drawing: wipe the plate with a paper
// towel, wash over a basin, pour the water through a bandana in a funnel into
// an empty jug, and screw the caps on to take the jugs away. The trash
// bag between them is for the paper towels and the scraps.
//
// The jug takes its proportions from a maker's photo.

import { DEFS, HORIZON, backdrop, teahouse, grain, n1 } from '../camp-scene.js';
import { tube } from '../guide-drawings.js';
import { stepLanterns } from './step-lanterns.js';

const GROUND = 345;
const TABLE = 262;
const STEPS = [116, 238, 432, 596];

const oval = (cls, x, y, rx, ry) => `<ellipse class="${cls}" cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}"/>`;
const specks = (list) => `<path class="gw-speck" stroke-width="1.7" d="${list.map(([a, b]) => `M${a} ${b}h0`).join('')}"/>`;
const pasta = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path class="gw-pasta" stroke-width="4.6" d="M-6 1q6-5 12 0"/><path class="gw-pasta-hi" stroke-width="1.2" d="M-5 0q5-4 9-1"/></g>`;
const carrot = (x, y) => `<circle class="gw-carrot" cx="${x}" cy="${y}" r="3.8"/><circle class="gw-carrot-hi" cx="${x - 0.6}" cy="${y - 0.6}" r="1.5"/>`;
const leaf = (x, y, turn) => `<path class="bk-leaf" transform="translate(${x} ${y}) rotate(${turn})" d="M-7 0q6-7 14 0-7 6-14 0z"/>`;

// A low camp table for the washing up. It runs out of the picture on the left.
const table = () => `<path class="wd-d" d="M66 270h9v74h-9zM272 270h9v74h-9z"/><path class="wd" d="M54 270h11v77H54zM280 270h11v77h-11z"/><path class="wd-s" d="M287 270h4v77h-4z"/><path class="wd" d="M40 ${TABLE - 6}H292L300 ${TABLE + 3}H40z"/><path class="wd-s" d="M40 ${TABLE + 3}H300V${TABLE + 11}H40z"/><path class="bk-hi" stroke-width="1.4" d="M44 ${TABLE + 3}H299"/><path class="slot" d="M40 ${TABLE - 1}H296"/><path class="bolt" d="M285.5 ${TABLE + 7}h0"/>`;

// 1. Grease and sauce come off with a paper towel, before any water.
function wipe() {
  const [x, y] = [112, 220];
  const finger = (d) => `<path class="gw-skin" stroke-width="8.6" d="${d}"/>`;
  return `${roll(148, TABLE - 1)}<path class="gd-contact" d="M80 ${TABLE}q32-6 64 0-32 6-64 0z"/>
${oval('gw-plate-e', x + 2, y + 0.6, 38, 40)}${oval('gw-plate', x, y, 38, 40)}<ellipse class="gw-plate-r" stroke-width="2.6" cx="${x}" cy="${y}" rx="34.5" ry="36.5"/>${oval('gw-plate-in', x, y, 25, 27)}
<path class="gw-sauce" d="M96 206Q104 194 118 196 132 199 135 212 137 226 130 236 124 226 116 222 104 218 97 220 90 214 96 206z"/><path class="gw-sauce-2" d="M112 200q12 0 16 10-8 2-16-10zM126 218q5 4 3 12-5-4-3-12z"/>
<path class="gw-paper" d="M88 232Q84 220 96 217L103 210 112 215 122 212 125 222 134 229Q133 240 124 243L114 251 104 246 93 246z"/><path class="gw-soak" d="M112 215L122 212 125 222 134 229Q130 236 122 230T112 215z"/><path class="fold" d="M103 211l4 9M122 213l-5 10 8 7M114 250l-2-8"/>
<path class="gw-palm" stroke-width="17" d="M44 220L82 230"/><path class="gw-skin" stroke-width="20" d="M82 230h6"/>${finger('M90 222Q104 219 114 225')}${finger('M91 230Q106 228 117 233')}${finger('M89 238Q104 237 113 241')}<path class="gw-skin-lo" stroke-width="1.1" d="M92 226q12-2 21 3M92 234q12-1 20 3"/><path class="gw-skin" stroke-width="8.5" d="M82 236Q90 247 101 247"/>
<path class="gw-sleeve" d="M40 206L70 213Q74 226 67 241L40 236z"/><path class="gw-cuff" stroke-width="4" d="M69 214Q73 226 67 240"/><path class="fold" d="M58 212q3 12-1 24"/>`;
}

function roll(x, base) {
  const top = base - 78;
  let quilt = '';
  for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) quilt += `M${x - 13 + c * 9 + (r % 2) * 4} ${top + 12 + r * 7.6}h0`;
  return `<path class="gw-paper" d="M${x - 20} ${top}V${base - 5}A20 5 0 0 0 ${x + 20} ${base - 5}V${top}z"/><path class="gw-paper-lo" d="M${x + 9} ${top + 4}V${base - 0.6}Q${x + 20} ${base - 2} ${x + 20} ${base - 5}V${top}z"/><path class="gw-quilt" stroke-width="1.8" d="${quilt}"/>
<path class="gw-paper" d="M${x + 14} ${top + 3}Q${x + 22} ${top + 6} ${x + 27} ${top + 3}V${base - 5}Q${x + 22} ${base - 1} ${x + 14} ${base - 1.6}z"/><path class="fold" d="M${x + 14} ${top + 4}V${base - 2}"/>
${oval('gw-paper', x, top, 20, 5)}<path class="fold" d="M${x - 14} ${top}a14 3.4 0 1 0 14 -3.4"/>${oval('gw-tube', x, top, 7, 2)}`;
}

// 2. Washing over a basin, so nothing lands on the ground, with a little water.
function wash() {
  const x = STEPS[1];
  const top = 212;
  const foam = [[-44, 0, 8], [-34, -6, 10], [-20, -7, 11], [-4, -9, 12], [12, -8, 11], [27, -7, 11], [40, -2, 9], [-28, 2, 9], [-10, 2, 10], [8, 3, 10], [26, 3, 9]].map(([a, b, r]) => `<circle class="gw-foam" cx="${x + a}" cy="${top + b}" r="${r}"/>`).join('');
  const bubbles = [[-30, -24, 3.4], [6, -26, 2.6], [-14, -21, 2.2], [46, -16, 2.8], [52, -30, 2]].map(([a, b, r]) => `<circle class="gw-bubble" stroke-width="1.2" cx="${x + a}" cy="${top + b}" r="${r}"/>`).join('');
  return `<path class="gd-contact" d="M${x - 46} ${TABLE + 0.5}q46-6 92 0-46 6-92 0z"/>
${oval('gw-pan-in', x, top, 56, 11)}
<path class="gw-brush" stroke-width="5" d="M${x + 27} ${top - 2}L${x + 43} ${top - 47}"/><path class="bk-hi" stroke-width="1.2" d="M${x + 28} ${top - 10}L${x + 40} ${top - 44}"/>
${oval('gw-plate-e', x - 13, top - 16.5, 31, 31)}${oval('gw-plate', x - 15, top - 17, 31, 31)}<circle class="gw-plate-r" stroke-width="2.4" cx="${x - 15}" cy="${top - 17}" r="28"/>${oval('gw-plate-in', x - 15, top - 17, 20, 20)}<path class="gw-shine" stroke-width="2.4" d="M${x - 37} ${top - 25}a24 24 0 0 1 10-13"/>
<path class="gw-foam" d="M${x - 50} ${top + 2}Q${x} ${top - 12} ${x + 48} ${top + 2}A56 11 0 0 1 ${x} ${top + 12}A56 11 0 0 1 ${x - 50} ${top + 2}z"/>${foam}<path class="gw-ring" stroke-width="1.3" d="M${x - 38} ${top - 9}a7 7 0 0 1 8-4M${x - 8} ${top - 14}a8 8 0 0 1 9-3M${x + 24} ${top - 12}a7 7 0 0 1 8-2"/>${bubbles}
<path class="gw-pan" d="M${x - 56} ${top}A56 11 0 0 0 ${x + 56} ${top}L${x + 44} ${TABLE - 5}Q${x + 42} ${TABLE + 1} ${x + 35} ${TABLE + 1}H${x - 35}Q${x - 42} ${TABLE + 1} ${x - 44} ${TABLE - 5}z"/><path class="gw-pan-lo" d="M${x + 56} ${top}L${x + 44} ${TABLE - 5}Q${x + 42} ${TABLE + 1} ${x + 35} ${TABLE + 1}H${x + 14}Q${x + 34} 244 ${x + 36} ${top + 9}z"/>${specks([[x - 42, 228], [x - 30, 240], [x - 34, 253], [x - 16, 231], [x - 8, 248], [x + 4, 236], [x + 12, 254], [x + 20, 229], [x + 30, 245], [x + 42, 226], [x - 20, 255], [x + 38, 252]])}<path class="gw-shine" stroke-width="2.4" d="M${x - 46} ${top + 14}L${x - 38} ${TABLE - 10}"/>
<path class="gw-lip" stroke-width="3.4" d="M${x - 56} ${top}A56 11 0 0 0 ${x + 56} ${top}"/>`;
}

// A one-gallon jug, the kind drinking water comes in, standing at x, base.
// `level` is how far down from its shoulders the water stands.
function jug(x, base, level, cap) {
  const body = 'M-24.5 -62Q-24.5 -68 -20.5 -72L-7.5 -90Q-5.5 -94 -5.5 -98H4.500Q4.5 -92 8.5 -88L20.5 -72Q24.5 -68 24.5 -62V-8Q24.5 0 16.5 0H-16.500Q-24.5 0 -24.5 -8z';
  const y = -62 + level;
  return `<g transform="translate(${x} ${base})"><path class="gw-jug" d="${body}"/><path class="gw-water" d="M-24.5 ${y}Q-11 ${y + 3} 0 ${y}T24.5 ${y}V-8Q24.5 0 16.5 0H-16.500Q-24.5 0 -24.5 -8z"/><path class="gw-ring" stroke-width="1.6" d="M-23.5 ${y}Q-11 ${y + 3} 0 ${y}T23.5 ${y}"/>
<path class="gw-jug-lo" d="M12.5 -82L20.5 -72Q24.5 -68 24.5 -62V-8Q24.5 0 16.5 0H6.500Q14.5 -6 14.5 -16V-58Q14.5 -70 8.5 -78z"/>${tube('gw-jug-h', 5.6, 'M4.5 -92Q18.5 -96 20.5 -88L21 -70')}
<path class="gw-mark" stroke-width="1.8" d="M-23.5 -52H23.500M-23.5 -14H23.5"/><path class="gw-shine" stroke-width="2.6" d="M-18.5 -46v26M-15.5 -70l8-11"/><path class="gw-edge" stroke-width="1.6" d="${body}"/>
${cap ? '<path class="jg-cap-d" d="M-8 -99h15v3.500h-15z"/><path class="jg-cap" d="M-7.5 -109q0-2 2-2h10q2 0 2 2v9h-14z"/><path class="fold" d="M-4 -108.500v8M-.5 -108.500v8M3 -108.500v8"/>' : ''}</g>`;
}

// 3. The water goes through a bandana in a funnel, which catches the scraps.
function strain() {
  const x = STEPS[2];
  const rim = 210;
  let dots = '';
  for (let i = -3; i <= 3; i++) dots += `M${x + i * 9.6} ${n1(rim + 15.4 - i * i * 0.5)}h0`;
  const hem = `M${x - 42} ${rim}A42 9 0 0 0 ${x + 42} ${rim}L${x + 50} ${rim + 34}Q${x + 38} ${rim + 28} ${x + 31} ${rim + 18}Q${x} ${rim + 27} ${x - 31} ${rim + 18}Q${x - 38} ${rim + 28} ${x - 50} ${rim + 34}z`;
  const funnel = `<path class="gw-funnel" d="M${x - 37} ${rim + 6}L${x - 8} 247V252H${x + 7}V247L${x + 37} ${rim + 6}z"/><path class="gw-funnel-hi" stroke-width="2" d="M${x - 26} ${rim + 20}L${x - 7} 245"/>`;
  const cloth = `${oval('gw-cloth-top', x, rim, 42, 9)}${oval('gw-cloth-in', x, rim + 1, 34, 6)}${oval('gw-top', x + 2, rim + 2, 25, 4)}${pasta(x - 14, rim + 1, -14)}${carrot(x - 3, rim + 3)}${leaf(x - 24, rim, 12)}${pasta(x + 19, rim + 2, 20)}
<path class="s-red" d="${hem}"/><path class="gw-stitch" stroke-width="1.4" d="M${x - 47} ${rim + 28}Q${x - 37} ${rim + 23} ${x - 30.5} ${rim + 13.5}Q${x} ${rim + 23} ${x + 30.5} ${rim + 13.5}Q${x + 37} ${rim + 23} ${x + 47} ${rim + 28}"/><path class="gw-dots" stroke-width="2.6" d="${dots}M${x - 40} ${rim + 16}h0M${x + 40} ${rim + 16}h0"/><path class="fold" d="M${x - 34} ${rim + 8}l-5 16M${x + 34} ${rim + 8}l5 16M${x - 12} ${rim + 11}l-2 10M${x + 17} ${rim + 11}l2 9"/>`;
  const run = `<path class="gw-funnel" d="M${x - 5} 252h9l-2 17h-5z"/><path class="gw-pour" stroke-width="3" d="M${x - 0.5} 270V313"/>${oval('gw-ring', x - 0.5, 314, 9, 1.8)}`;
  const stream = `<path class="gw-pour" stroke-width="8" d="M446 170Q437 172 436 190V${rim + 1}"/><path class="gw-pour-hi" stroke-width="1.8" d="M445 169Q434.5 171 433.7 190V${rim - 4}"/><path class="gw-foam" d="M426 ${rim + 3}q0-4 4-4 2-3 5-2 4-2 6 2 4 0 4 4-9 4-19 0z"/>`;
  return `${jug(x, 352, 22, false)}${run}${funnel}${cloth}${stream}${pan()}`;
}

// The pan, in its own frame, and the arm that tips it, reaching in from the right.
function pan() {
  const finger = (fx, len) => `<path class="gw-skin" stroke-width="9.4" d="M${fx} -43V${-43 + len}"/><path class="gw-skin-lo" stroke-width="1.1" d="M${fx + 4.8} -41V${-44 + len}"/>`;
  return `<path class="gw-palm" stroke-width="18" d="M551 117Q572 124 600 130"/><path class="gw-sleeve" d="M586 113Q640 118 700 124V176Q640 160 583 142Q580 128 586 113z"/><path class="gw-cuff" stroke-width="4" d="M586 114Q580 128 584 141"/><path class="fold" d="M612 119q-6 14-2 30M646 124q10 16 4 34"/>
<g transform="translate(490 186) scale(-1 1) rotate(25)"><path class="gw-pan" d="M-33 -34L-30 -5Q-29 1 -23 1H23Q29 1 30 -5L33 -34z"/><path class="gw-pan-lo" d="M8 1H23Q29 1 30 -5L33 -34H22Q22 -10 8 1z"/>${specks([[-24, -22], [-14, -12], [-3, -20], [8, -9], [19, -18], [-20, -5], [2, -4], [25, -25], [13, -24], [-9, -26]])}<path class="gw-shine" stroke-width="2.4" d="M-27 -26L-25 -8"/>
${oval('gw-pan-in', 0, -34, 33, 7)}<path class="gw-top" d="M33 -34Q22 -27.3 0 -27 14 -36 33 -34z"/><path class="gw-lip" stroke-width="2.6" d="M-33 -34A33 7 0 0 0 33 -34A33 7 0 0 0 -33 -34"/>
<path class="gw-palm" stroke-width="22" d="M-80 -37h14"/>${tube('gw-handle', 7, 'M-30 -31Q-44 -35 -88 -36')}<path class="bk-dark" stroke-width="1.6" d="M-29 -27l-5 -1M-29 -33l-5 -1"/>
<path class="gw-skin" stroke-width="10" d="M-82 -41Q-66 -50 -45 -45"/><path class="gw-skin-lo" stroke-width="1.1" d="M-74 -40Q-60 -44 -44 -40"/>${finger(-49, 13)}${finger(-58.4, 15)}${finger(-67.8, 15)}${finger(-77, 12)}</g>`;
}

// One trash bag inside another, for the paper towels and the scraps.
function bag() {
  const x = 0;
  return `<g transform="translate(344 94) scale(.73)"><path class="gw-bag" d="M${x - 35} 216C${x - 40} 236 ${x - 55} 262 ${x - 55} 298Q${x - 55} 330 ${x - 47} 343Q${x - 24} 350 ${x} 347T${x + 45} 343Q${x + 55} 326 ${x + 54} 296C${x + 53} 262 ${x + 40} 238 ${x + 35} 216z"/>
<path class="gw-bag-lo" d="M${x + 35} 216C${x + 40} 238 ${x + 53} 262 ${x + 54} 296Q${x + 55} 326 ${x + 45} 343Q${x + 24} 350 ${x + 8} 347Q${x + 36} 322 ${x + 32} 284T${x + 18} 220z"/>
<path class="gw-bag-hi" stroke-width="2.4" d="M${x - 34} 244Q${x - 47} 270 ${x - 47} 300M${x - 22} 240Q${x - 30} 262 ${x - 28} 284M${x - 38} 316q2 12 6 18M${x - 4} 244q-6 22 0 44M${x + 14} 242q8 22 6 40M${x - 12} 318q8-10 22-10"/>
${oval('gw-bag-in', x, 210, 37, 10)}
<path class="gw-paper" d="M${x - 27} 212Q${x - 34} 196 ${x - 20} 193L${x - 15} 184 ${x - 5} 188 ${x + 4} 181 ${x + 9} 191 ${x + 17} 195Q${x + 22} 208 ${x + 12} 214z"/><path class="gw-soak" d="M${x - 27} 212Q${x - 31} 202 ${x - 22} 201T${x - 12} 212zM${x + 2} 196Q${x + 8} 194 ${x + 15} 200 ${x + 16} 208 ${x + 6} 207 ${x} 203 ${x + 2} 196z"/><path class="fold" d="M${x - 15} 185l5 12-8 9M${x + 4} 182l-5 13 9 8M${x + 9} 191l-6 5"/>
${pasta(x + 22, 207, -20)}${leaf(x + 28, 212, -30)}${carrot(x + 14, 211)}${pasta(x - 22, 212, 18)}${carrot(x - 11, 214)}${pasta(x + 3, 214, 8)}
<path class="gw-liner" d="M${x - 38} 210A38 11 0 0 0 ${x + 38} 210Q${x + 42} 222 ${x + 43} 236Q${x + 35} 233 ${x + 29} 241 ${x + 20} 237 ${x + 12} 244 ${x + 3} 239 ${x - 6} 245 ${x - 15} 238 ${x - 24} 242 ${x - 33} 235 ${x - 43} 237Q${x - 42} 222 ${x - 38} 210z"/><path class="gw-liner-lo" stroke-width="1.5" d="M${x - 27} 221q-4 8-4 14M${x - 11} 224q-2 7-1 13M${x + 7} 224q3 7 2 14M${x + 25} 221q4 7 5 14"/><path class="gw-liner-e" stroke-width="2.4" d="M${x - 38} 210A38 11 0 0 0 ${x + 38} 210"/></g>`;
}

// 4. Caps on, in a crate, ready to leave camp. The tag says where to: home.
function crate() {
  const [l, r] = [510, 682];
  const slat = (y) => `<path class="wd" d="M${l} ${y}H${r}v17H${l}z"/><path class="wd-s" d="M${l} ${y + 13}H${r}v4H${l}z"/><path class="bk-hi" stroke-width="1.2" d="M${l + 2} ${y}H${r - 2}"/>`;
  return `<path class="wd-d" d="M${l + 6} 284H${r - 6}V342H${l + 6}z"/>${jug(541, 340, 6, true)}${jug(596, 340, 2, true)}${jug(651, 340, 10, true)}
${slat(302)}${slat(327)}<path class="wd" d="M${l - 3} 290h11v56h-11zM${r - 8} 290h11v56h-11z"/><path class="wd-s" d="M${l + 5} 290h3v56h-3zM${r} 290h3v56h-3z"/><path class="bolt" d="M${l + 2} 310h0M${l + 2} 335h0M${r - 3} 310h0M${r - 3} 335h0"/>
<path class="gw-rope" stroke-width="2" d="M566 303Q564 310 568 314"/><path class="gw-tag" d="M560 319L568 311 576 319V341H560z"/><path class="gw-house" d="M563 329.500L568 324.5 573 329.500V336H569.500V332H566.500V336H563z"/><circle class="bk-eye" cx="568" cy="316.5" r="1.3"/>`;
}

// Long shadows toward the viewer: every shape again, flattened on the ground.
function shadows() {
  const flat = '<path class="solid" d="M40 256H300V272H291V345H280V272H65V345H54V272H40zM182 212H294L282 258H194zM314 247L324 226H364L373 247Q385 280 384 312L377 345H311Q303 330 304 312Q304 280 314 247zM392 210H474L440 250 456 280V345H408V280L424 250zM507 290H517L534 240H658L675 290H685V345H507z"/>';
  return `<g class="gd-cast" transform="translate(0 ${GROUND}) skewX(24) scale(1 -.27) translate(0 -${GROUND})">${flat}</g>
<path class="gd-contact" d="M50 347q10-3 20 0-10 3-20 0zM276 347q10-3 20 0-10 3-20 0zM302 345q42-6 84 0-42 7-84 0zM404 351q28-6 58 0-30 7-58 0zM502 345q94-7 188 0-94 8-188 0z"/>`;
}

export const greyWater = {
  box: '56 14 636 402',
  alt: 'Drawing, in four numbered steps: a hand wipes sauce off a plate with a paper towel, dishes soak in a basin of suds, dish water is poured through a bandana in a funnel into an empty water jug, and three full jugs with their caps screwed on stand in a crate with a house on its tag. A trash bag holds the paper towels and food scraps.',
  draw: () => `${DEFS}<g transform="translate(-250 -10)">${backdrop(false)}</g>
<g transform="translate(262 92) scale(.5)">${teahouse()}</g>
${grain('gr-d', 8, 260, [40, HORIZON + 50, 700, 420], (u, v) => 0.3 + v * 0.6)}${shadows()}${stepLanterns(STEPS)}${table()}${wipe()}${wash()}${bag()}${crate()}${strain()}`
};
