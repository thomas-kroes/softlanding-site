// The serving tray, for "Serving in the Teahouse": a clay pot for puer and a
// glass pot for herbal tea, a glass pitcher beside each, cups, a thermos of hot
// water and a jar of herbs. The tray and the cups are the ones in our photos
// (tea-tray, tea-pour); the pots, pitchers and thermos keep the proportions of
// real ones. Each pot pours toward its own pitcher, and in a pot the tip of the
// spout, the rim and the top of the handle are level, so it fills to the brim.

import { DEFS, HORIZON, backdrop, teahouse, grain, n1 } from '../camp-scene.js';

// Eye level. The further something is below it, the rounder its rim looks.
const EYE = 178;
const open = (y) => Math.max(0.03, (y - EYE) * 0.0018);
const MID = 337;
const FRONT = 366;
const narrow = (y) => 1 - (FRONT - y) * 0.0026;
// A point on the tray or the rug: `u` is the distance from the middle, measured at the front.
const spot = (u, y) => `${n1(MID + u * narrow(y))} ${n1(y)}`;
const strip = (u0, u1, y0, y1) => `M${spot(u0, y0)}L${spot(u1, y0)}L${spot(u1, y1)}L${spot(u0, y1)}z`;

// A round tube: its colour, the side in shade, and the light along its top.
const tube = (cls, w, d) => `<path class="${cls}" stroke-width="${w}" d="${d}"/><path class="bk-lo" stroke-width="${n1(w * 0.36)}" transform="translate(0 ${n1(w * 0.3)})" d="${d}"/><path class="bk-hi" stroke-width="${n1(w * 0.2)}" transform="translate(0 ${n1(-w * 0.27)})" d="${d}"/>`;

// Something turned on a wheel or blown, standing at `base`: `r` is its foot, and
// each step of the profile, going up, is a curve [x1, y1, x2, y2, x, y].
const POT = 0.92;
function turned(base, r, profile) {
  const last = profile[profile.length - 1];
  const down = profile.map(([x1, y1, x2, y2], i) => {
    const [x, y] = i ? profile[i - 1].slice(4) : [r, 0];
    return `C${-x2} ${y2} ${-x1} ${y1} ${-x} ${y}`;
  }).reverse().join('');
  return `M${-r} 0A${r} ${n1(r * open(base))} 0 0 0 ${r} 0${profile.map((c) => `C${c.join(' ')}`).join('')}A${last[4]} ${n1(last[4] * open(base + last[5]))} 0 0 0 ${-last[4]} ${last[5]}${down}z`;
}
const rim = (cls, base, r, y, more = '') => `<ellipse class="${cls}" cy="${y}" rx="${r}" ry="${n1(r * open(base + y))}"${more}/>`;
// The near half of a ring round something, for bands and edges.
const near = (base, r, y) => `M${-r} ${y}A${r} ${n1(r * open(base + y))} 0 0 0 ${r} ${y}`;
const within = (id, shape, inner) => `<clipPath id="${id}"><path d="${shape}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
const stand = (x, y, inner, flip, k = 1) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}${k === 1 ? '' : ` scale(${k})`}">${inner}</g>`;
// The shadow: the outline laid down on the ground, toward the viewer.
const cast = (x, y, d, k = 1) => `<g class="gd-cast" transform="translate(${x} ${y}) skewX(24) scale(${k} ${n1(-27 * k) / 100})">${[].concat(d).map((p) => `<path class="solid" d="${p}"/>`).join('')}</g>`;
const contact = (x, y, r) => `<ellipse class="gd-contact" cx="${x + 2}" cy="${y + 1.5}" rx="${r}" ry="${n1(r * open(y) + 1)}"/>`;

// The rug: a dark border with diamonds, and a red field under the tray.
function rug() {
  const [back, front] = [262, 440];
  let fringe = '';
  for (let y = back + 3; y < front; y += 5) fringe += `M${spot(-352, y)}l-9 2.5M${spot(352, y)}l9 2.5`;
  let gems = '';
  let hearts = '';
  const gem = (u, y, w, h) => {
    gems += `M${spot(u - w, y)}L${spot(u, y - h)}L${spot(u + w, y)}L${spot(u, y + h)}z`;
    hearts += `M${spot(u - w * 0.4, y)}L${spot(u, y - h * 0.4)}L${spot(u + w * 0.4, y)}L${spot(u, y + h * 0.4)}z`;
  };
  for (let u = -306; u <= 306; u += 36) { gem(u, 270.5, 11, 3.6); gem(u, 405, 12, 6.5); }
  for (const y of [284, 300, 318, 338, 360, 383]) { gem(-333, y, 9, 6); gem(333, y, 9, 6); }
  return `<path class="tp-fringe" d="${fringe}"/><path class="tp-rug" d="${strip(-352, 352, back, front)}"/><path class="tp-rug-b" d="${strip(-346, 346, 264.5, 416)}"/>
<path class="rug" d="${strip(-320, 320, 277, 393)}"/><path class="rug-b" d="${strip(-320, 320, 277, 393)}${strip(-346, 346, 264.5, 416)}"/><path class="tp-gem" d="${gems}"/><path class="s-red" d="${hearts}"/>`;
}

// The tray: a bamboo box with slats, so spilled tea and the first steeping run through.
function tray() {
  const [back, W, T] = [282, 252, 20];
  let slats = '';
  let light = '';
  for (let u = -168; u <= 168; u += 12) {
    slats += `M${spot(u, 296)}L${spot(u, 350)}`;
    light += `M${spot(u + 2.4, 296)}L${spot(u + 2.4, 350)}`;
  }
  const [l, r] = [MID - W, MID + W];
  const sh = 46;
  return `<path class="tp-shade" transform="translate(22 32)" d="${strip(-W, W, back, FRONT)}"/>
<path class="tp-foot" d="M${l + 18} ${FRONT + T - 2}h${sh}l-4 8h-${sh - 8}zM${r - 18 - sh} ${FRONT + T - 2}h${sh}l-4 8h-${sh - 8}z"/>
<path class="tp-bam" d="${strip(-W, W, back, FRONT)}"/>
<path class="tp-bam-in" d="${strip(-W + 13, W - 13, 288, 358)}"/><path class="tp-bam-2" d="${strip(-W + 13, W - 13, 291, 358)}"/>
<path class="tp-grain" d="M${spot(-226, 300)}L${spot(-226, 344)}M${spot(-208, 296)}L${spot(-208, 336)}M${spot(-190, 310)}L${spot(-190, 352)}M${spot(192, 298)}L${spot(192, 340)}M${spot(212, 306)}L${spot(212, 352)}M${spot(-150, 354.5)}H440M${spot(-90, 293.5)}H470"/>
<path class="tp-slat" d="${slats}"/><path class="tp-slat-l" d="${light}"/>
<path class="tp-edge" d="M${spot(-W + 13, 358)}H${n1(MID + (W - 13) * narrow(358))}"/>
<path class="tp-side" d="M${l} ${FRONT}H${r}V${FRONT + T - 3}q0 3-3 3H${l + 3}q-3 0-3-3z"/><path class="tp-side-lo" d="M${l} ${FRONT + 13}H${r}V${FRONT + T - 3}q0 3-3 3H${l + 3}q-3 0-3-3z"/>
<path class="tp-node" d="M${l + 86} ${FRONT + 2}v16M${l + 214} ${FRONT + 2}v16M${l + 352} ${FRONT + 2}v16M${l + 440} ${FRONT + 2}v16"/>
<path class="tp-edge" d="M${l + 1} ${FRONT}H${r - 1}M${spot(-W, back)}L${spot(-W, FRONT)}"/>
<path class="tp-grain" d="M${spot(-W, FRONT)}L${spot(-W + 13, 358)}M${spot(W, FRONT)}L${spot(W - 13, 358)}M${spot(-W, back)}L${spot(-W + 13, 288)}M${spot(W, back)}L${spot(W - 13, 288)}"/>`;
}

// A clay pot for the puer. Its spout points left.
const CLAY = { x: 262, y: 310 };
const CLAY_BODY = turned(CLAY.y, 26, [[36, -2, 46, -14, 46, -30], [46, -46, 38, -57, 27, -62]]);
const CLAY_SPOUT = 'M-40 -44C-52 -46 -60 -54 -68 -64Q-73 -66 -77 -61C-70 -46 -58 -28 -42 -20z';
const CLAY_HANDLE = 'M37 -54C48 -64 66 -61 71 -47S62 -16 41 -15';
function clayPot() {
  const b = CLAY.y;
  const lid = turned(b - 63, 28.5, [[28.5, -1, 28.5, -2, 28, -3], [24, -10, 12, -14, 5, -15]]);
  return `${tube('tp-clay-l', 9, CLAY_HANDLE)}
<path class="tp-clay" d="${CLAY_SPOUT}"/><path class="tp-clay-hi" stroke-width="2.4" d="M-66 -61C-59 -52 -52 -46 -44 -43"/><path class="tp-clay-d" d="M-77 -61C-70 -46 -58 -28 -42 -20L-41 -28C-55 -34 -66 -48 -73 -63z"/><ellipse class="tp-hole" cx="-72.4" cy="-63.6" rx="4.4" ry="1.9" transform="rotate(-24 -72.4 -63.6)"/>
<path class="tp-clay" d="${CLAY_BODY}"/>${within('tp-c1', CLAY_BODY, `<path class="tp-clay-d" d="M-50 -30C-40 -4 20 0 30 -60L60 -60V20H-50z"/><ellipse class="tp-clay-h" cx="-14" cy="-44" rx="24" ry="13" transform="rotate(-20 -14 -44)"/>${grain('tp-speck', 21, 90, [-46, -60, 46, 0], () => 0.7)}`)}
<path class="tp-clay-hi" stroke-width="2.4" d="M-43 -38C-42 -47 -37 -54 -29 -58"/>
${rim('tp-clay-s', b, 28.5, -61.5)}${stand(0, -63, `<path class="tp-clay" d="${lid}"/><path class="tp-clay-hi" stroke-width="2" d="M-24 -6C-19 -11 -12 -13 -5 -14.5"/><path class="tp-clay-s2" d="${near(b, 28.5, 0)}"/><path class="tp-clay" d="M-4 -13q1 -4 -1 -7h10q-2 3 -1 7z"/><circle class="tp-clay" cy="-22.5" r="7.6"/><path class="tp-clay-hi" stroke-width="2" d="M-5 -24.5a5.6 5.6 0 0 1 5 -3.6"/>`)}`;
}

// A glass pot for the herbs, so everyone sees them open. Its spout points right,
// and the tea stands as high in the spout as in the pot.
const GLASS = { x: 412, y: 310 };
const GLASS_BODY = turned(GLASS.y, 38, [[44, -5, 50, -14, 50, -27], [50, -44, 34, -48, 28, -56], [27, -58, 27, -60, 27.5, -62]]);
const GLASS_SPOUT = 'M44 -8C62 -8 66 -22 69 -38C71 -50 75 -58 82 -64L74 -68C66 -60 63 -50 61 -40C59 -30 54 -28 47 -30z';
const GLASS_HANDLE = 'M-31 -52C-44 -66 -68 -64 -72 -48S-62 -17 -46 -14';
function glassPot() {
  const b = GLASS.y;
  const level = -37;
  const lid = turned(b - 63, 27, [[27, -1, 27, -2, 26, -3], [22, -11, 10, -14, 4, -15]]);
  const leaf = (x, y, r, k = 1) => `<path class="bk-leaf" transform="translate(${x} ${y}) rotate(${r}) scale(${k})" d="M-9 0Q0 -7 9 0 0 7 -9 0z"/><path class="tp-vein" transform="translate(${x} ${y}) rotate(${r}) scale(${k})" d="M-7 0H7"/>`;
  const bud = (x, y, k = 1) => {
    let petals = '';
    for (let a = 0; a < 360; a += 40) petals += `<ellipse cx="5.6" rx="3.4" ry="1.7" transform="rotate(${a})"/>`;
    return `<g transform="translate(${x} ${y}) scale(${k} ${n1(k * 0.8)})"><g class="tp-petal">${petals}</g><circle class="bk-petal" r="3.2"/></g>`;
  };
  const rose = (x, y) => `<circle class="s-pink" cx="${x}" cy="${y}" r="6"/><path class="fold" d="M${x - 3} ${y}q3 -5 6 0t-5 2"/>`;
  const herbs = `${leaf(-30, -9, 20)}${leaf(-12, -6, -12, 1.1)}${leaf(14, -7, 14, 1.1)}${leaf(31, -11, -30)}${leaf(2, -14, 40)}${leaf(-22, -18, -36)}${rose(-34, -18)}${rose(18, -16)}${bud(-6, -9, 1.1)}${bud(33, -20)}${leaf(24, -26, 24, 0.8)}${bud(-20, level + 3)}${leaf(4, level + 3, -6, 0.9)}`;
  return `${tube('tp-glass-t', 5, GLASS_HANDLE)}
<path class="tp-glass" d="${GLASS_SPOUT}"/>${within('tp-c2', GLASS_SPOUT, `<path class="tp-gold" d="M40 ${level}H90V0H40z"/>`)}<path class="tp-line" stroke-width="1.6" d="${GLASS_SPOUT}"/><path class="tp-shine" stroke-width="1.6" d="M65 -42C67 -52 70 -58 74.5 -63"/>
<path class="tp-glass" d="${GLASS_BODY}"/>${within('tp-c3', GLASS_BODY, `<path class="tp-gold" d="M-60 ${level}H60V20H-60z"/><ellipse cy="-14" rx="46" ry="24" class="tp-lit"/>${rim('tp-gold-top', b, 49, level)}${herbs}`)}
<path class="tp-line" stroke-width="2" d="${GLASS_BODY}"/><path class="tp-shine" stroke-width="3" d="M-43 -26C-43 -35 -38 -41 -31 -46"/><path class="tp-shine" stroke-width="1.6" d="M41 -16Q36 -7 26 -4"/><path class="tp-line" stroke-width="1.4" d="${near(b, 27.5, -54)}"/>
${stand(0, -63, `<path class="tp-glass" d="${lid}"/><path class="tp-line" stroke-width="1.8" d="${lid}"/><path class="tp-shine" stroke-width="2" d="M-20 -6C-16 -10 -11 -12 -6 -13"/><circle class="tp-glass" cy="-21.5" r="7"/><circle class="tp-line" stroke-width="1.8" cy="-21.5" r="7"/><path class="tp-shine" stroke-width="1.8" d="M-3.6 -23a4 4 0 0 1 3 -2.6"/>`)}`;
}

// A glass pitcher. Its lip points right. The tea from the pot goes in here
// first, so every cup gets the same steeping.
const PITCHER = 338;
const JUG_BODY = turned(PITCHER, 26, [[30, -4, 34, -12, 34, -23], [34, -40, 23, -46, 22, -58], [22, -64, 24, -68, 27, -72]]);
const JUG_HANDLE = 'M-24 -56C-34 -68 -54 -62 -56 -45S-47 -18 -34 -18';
function pitcher(x, id, tea, flip) {
  const b = PITCHER;
  const level = -41;
  const ry = n1(27 * open(b - 72));
  // The rim is a circle drawn out into a lip on one side.
  const mouth = `M-27 -72A27 ${ry} 0 0 1 12 ${n1(-72 - 27 * open(b - 72) * 0.9)}Q26 -76 39 -75.5Q30 -70 18 ${n1(-72 + 27 * open(b - 72) * 0.75)}A27 ${ry} 0 0 1 -27 -72z`;
  return stand(x, b, `${tube('tp-glass-t', 5.4, JUG_HANDLE)}
<path class="tp-glass" d="${JUG_BODY}"/><path class="tp-glass" d="M39 -75.5Q31 -70 24.5 -64L22 -70z"/>${within(id, JUG_BODY, `<path class="${tea}" d="M-40 ${level}H40V20H-40z"/><ellipse cy="-14" rx="30" ry="20" class="tp-lit"/>${rim(`${tea}-top`, b, 27, level)}`)}
<path class="tp-line" stroke-width="1.8" d="M39 -75.5Q29 -70 24.4 -65C22.5 -62 22 -60 22 -58C23 -46 34 -40 34 -23 34 -12 30 -4 26 0A26 ${n1(26 * open(b))} 0 0 1 -26 0C-30 -4 -34 -12 -34 -23 -34 -40 -23 -46 -22 -58 -22 -64 -24 -68 -27 -72"/><path class="tp-line" stroke-width="2.2" d="${mouth}"/>
<path class="tp-shine" stroke-width="3" d="M${flip ? 27 : -27} -22Q${flip ? 27 : -27} -31 ${flip ? 22 : -22} -37"/><path class="tp-shine" stroke-width="1.8" d="M${flip ? -22 : 22} -9Q${flip ? -18 : 18} -5 ${flip ? -12 : 12} -4"/>`, flip);
}

// The cups in our photos: crackled white with a blue band of scrolls.
const CUP = 354;
const CUP_BODY = turned(CUP, 14, [[14, -2, 14, -3, 14.5, -4.5], [21, -7, 24, -18, 24.5, -34]]);
function cup(x, id, tea) {
  let curls = '';
  for (const u of [-19.5, -10, 0, 10, 19.5]) {
    const y = n1(-20 + 6.4 * Math.sqrt(1 - (u / 26) ** 2));
    curls += `M${u - 4.6} ${n1(y - 1)}q1 -5 5 -4.6 4 .6 3.4 4 -.8 2.4 -3.2 1.6 -1.6 -1 -.2 -2.4`;
  }
  const m = open(CUP - 34);
  return stand(x, CUP, `<path class="tp-cup" d="${CUP_BODY}"/>${within(id, CUP_BODY, `<path class="tp-blue" d="${near(CUP, 26, -24)}V-9A24 6.5 0 0 1 -24 -9z"/><path class="tp-curl" d="${curls}"/><path class="tp-crack" d="M-8 -3l3 -4M4 -1l-2 -5 5 -3M-20 -28l5 3M9 -30l3 5"/><path class="tp-cup-s" d="M4 2C16 -4 17 -20 15 -36H30V4z"/>`)}
${rim('tp-cup', CUP, 24.5, -34)}<ellipse class="tp-cup-in" cy="-33.6" rx="22" ry="${n1(22 * m)}"/>${tea ? `<ellipse class="${tea}-top" cy="-32.4" rx="20.4" ry="${n1(19 * m)}"/><path class="tp-shine" stroke-width="1.4" d="M-15 -33q5 -2.4 11 -2.8"/>` : '<path class="tp-crack" d="M-12 -34l6 -2 4 3 6 -3M-4 -31l6 2"/>'}`);
}

// Hot water for the next steeping. The cup is the lid.
const FLASK = { x: 603, y: 320 };
const FLASK_BODY = turned(FLASK.y, 31, [[31, -40, 31, -90, 31, -134], [31, -142, 25, -144, 24, -150]]);
function thermos() {
  const b = FLASK.y;
  const wall = (y0, r0, y1, r1) => `M${-r0} ${y0}A${r0} ${n1(r0 * open(b + y0))} 0 0 0 ${r0} ${y0}L${r1} ${y1}A${r1} ${n1(r1 * open(b + y1))} 0 0 1 ${-r1} ${y1}z`;
  const cap = `M-24.5 -154A24.5 1 0 0 0 24.5 -154L22 -194Q21.5 -198 17 -198H-17Q-21.5 -198 -22 -194z`;
  const shine = (y0, y1) => `<path class="tp-flask-hi" stroke-width="5" d="M-20 ${y0}V${y1}"/>`;
  return `<path class="bk-steel" stroke-width="4.4" d="M30 -124H40Q45 -124 45 -119V-47Q45 -42 40 -42H30"/><path class="bk-dark" stroke-width="9" d="M45 -113V-53"/><path class="bk-hi" stroke-width="1.6" d="M43 -112V-54"/>
<path class="tp-flask" d="${FLASK_BODY}"/>${within('tp-c4', FLASK_BODY, `<path class="tp-flask-d" d="M12 10V-160H40V10z"/>${shine(-20, -132)}${grain('tp-speck', 33, 150, [-31, -140, 31, -16], () => 0.6)}`)}
<path class="bk-steelfill" d="${wall(0, 31.5, -13, 31.5)}"/><path class="tp-steel-d" d="M13 ${n1(31 * open(b))}Q26 5 31.5 0V-13Q26 -9 13 -6z"/><path class="tp-steel-l" d="${near(b, 31.5, -13)}"/>
<path class="tp-collar" d="${wall(-149, 24.5, -155, 24.5)}"/><path class="bk-steelfill" d="${cap}"/><path class="tp-steel-d" d="M10 -153.4H24.5L22 -194Q21.5 -198 17 -198H9z"/><path class="tp-shine" stroke-width="3" d="M-16.5 -161L-14.8 -190"/><path class="tp-steel-l" d="M-24 -159H24"/>
<path class="bk-steelfill" d="M24 -130h9v12h-9zM24 -48h9v12h-9z"/><path class="bolt" d="M28.5 -124h0M28.5 -42h0"/>`;
}

// Herbs in a canning jar with a handwritten label, as in the photos.
const JAR = { x: 657, y: 360 };
const JAR_BODY = turned(JAR.y, 25, [[28, -1, 29, -3, 29, -7], [29, -20, 29, -34, 29, -44], [29, -50, 25, -51, 25, -54]]);
function jar() {
  const b = JAR.y;
  let leaves = '';
  for (let i = 0; i < 70; i++) {
    const turn = i * 2.4;
    leaves += `M${n1(-28 + ((i * 17.3) % 56))} ${n1(5 - ((i * 7.7) % 43))}q${n1(3 * Math.cos(turn) + Math.sin(turn))} ${n1(2 * Math.sin(turn))} ${n1(4 * Math.cos(turn))} ${n1(3 * Math.sin(turn))}`;
  }
  const r = 27;
  const ry = (y) => n1(r * open(b + y));
  let ribs = '';
  for (let a = 12; a < 180; a += 9) ribs += `M${n1(r * Math.cos((a * Math.PI) / 180))} ${n1(-62 + r * open(b - 62) * Math.sin((a * Math.PI) / 180))}v7`;
  return `<path class="tp-glass" d="${JAR_BODY}"/>${within('tp-c5', JAR_BODY, `<path class="tp-herb" d="M-30 -38Q-10 -43 6 -39T30 -40V20H-30z"/><path class="tp-herb-l" d="${leaves}"/>`)}<path class="tp-line" stroke-width="1.8" d="${JAR_BODY}"/>
<path class="tp-label" d="M-20 -34Q0 -28.5 20 -34V-10Q0 -4 -20 -10z"/><text class="tp-ink" y="-19.6">Chill</text><text class="tp-ink" y="-10.4">out!</text><path class="tp-shine" stroke-width="2.4" d="M-25 -14V-40"/>
<path class="bk-steelfill" d="M${-r} -63V-54A${r} ${ry(-54)} 0 0 0 ${r} -54V-63z"/><path class="tp-rib" d="${ribs}"/>${rim('tp-lid', b, r, -63)}${rim('tp-lid-in', b, 22, -63)}`;
}

const steam = (x, y, k = 1, lean = 1) => `<path class="tp-steam" transform="translate(${x} ${y}) scale(${n1(k * lean)} ${k})" d="M0 0C-7 -9 7 -15 1 -26S9 -42 5 -54M7 -5C3 -13 13 -18 9 -28"/>`;

export const teaTray = {
  box: '56 14 636 402',
  alt: 'Drawing: a bamboo serving tray on a red rug in camp, with the Teahouse behind it. On the tray stand a brown clay pot for puer and a glass pot with herbs and flowers in golden tea, each with a glass pitcher beside it, and a row of small blue and white cups. A green thermos and a jar of herbs labeled “Chill out!” stand on the rug.',
  draw: () => `${DEFS}<g transform="translate(-250 ${EYE - HORIZON})">${backdrop(false)}</g>
<g transform="translate(48 44) scale(.5)">${teahouse()}</g>
${rug()}${grain('gr-d', 8, 200, [56, 264, 692, 416], () => 0.5)}
${tray()}
${cast(CLAY.x, CLAY.y, [CLAY_BODY, CLAY_SPOUT], POT)}${contact(CLAY.x, CLAY.y, 29)}
<g class="tp-thin">${cast(GLASS.x, GLASS.y, [GLASS_BODY, GLASS_SPOUT], POT)}</g>${contact(GLASS.x, GLASS.y, 37)}
<g class="tp-thin">${cast(146, PITCHER, JUG_BODY)}${cast(529, PITCHER, JUG_BODY)}</g>${contact(146, PITCHER, 28)}${contact(529, PITCHER, 28)}
${[214, 275.5, 337, 398.5, 460].map((x) => cast(x, CUP, CUP_BODY) + contact(x, CUP, 14)).join('')}
<ellipse class="tp-caustic" cx="418" cy="319" rx="38" ry="8"/><ellipse class="tp-caustic" cx="536" cy="344" rx="29" ry="8"/><ellipse class="tp-caustic-2" cx="153" cy="344" rx="29" ry="8"/>
${cast(FLASK.x, FLASK.y, [FLASK_BODY, 'M-24 -150V-198H24V-150z', 'M31 -124H46V-42H31z'])}${contact(FLASK.x, FLASK.y, 34)}${cast(JAR.x, JAR.y, [JAR_BODY, 'M-27 -54V-66H27V-54z'])}${contact(JAR.x, JAR.y, 28)}
${stand(FLASK.x, FLASK.y, thermos())}
${stand(CLAY.x, CLAY.y, clayPot(), false, POT)}${stand(GLASS.x, GLASS.y, glassPot(), false, POT)}
${pitcher(146, 'tp-p1', 'tp-puer')}${pitcher(529, 'tp-p2', 'tp-gold', true)}
${stand(JAR.x, JAR.y, jar())}
${cup(214, 'tp-u1', 'tp-puer')}${cup(275.5, 'tp-u2', 'tp-puer')}${cup(337, 'tp-u3')}${cup(398.5, 'tp-u4', 'tp-gold')}${cup(460, 'tp-u5', 'tp-gold')}
${steam(190, 242, 1)}${steam(146, 256, 0.9)}${steam(485, 238, 1)}${steam(526, 256, 0.9)}`
};
