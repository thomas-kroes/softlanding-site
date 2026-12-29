// The serving station, for "Serving in the Teahouse", as the server sees it. It
// follows the "FCT front of house" sketch in the training materials: a curved
// table with the server on the inside, the thermos and the server's own cup on
// their left, and for each tea a line away from them, pot, pitcher, then the
// cups, which stand on the table past the tray. A tube drains the tray.
// The silks, the hangings and the pole are the ones in tent-silks, the cups and
// the jar those in tea-pour. In a pot the tip of the spout, the rim and the top
// of the handle are level, so it fills to the brim.

import { DEFS, backdrop, grain, n1 } from '../camp-scene.js';
import { FACE, ear, features, limb } from './meeting.js';

// Eye level. The further something is below it, the rounder its rim looks.
const EYE = 90;
const open = (y) => Math.max(0.03, (y - EYE) * 0.0013);
const MID = 400;
const FRONT = 388;
const narrow = (y) => 1 - (FRONT - y) * 0.0026;
// A point on the tray: `u` is the distance from the middle, measured at the front.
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
const stand = (x, y, inner, k = 1) => `<g transform="translate(${x} ${y})${k === 1 ? '' : ` scale(${k})`}">${inner}</g>`;
// The shadow: the outline laid down on the ground, toward the viewer.
const cast = (x, y, d, k = 1) => `<g class="gd-cast" transform="translate(${x} ${y}) skewX(24) scale(${k} ${n1(-27 * k) / 100})">${[].concat(d).map((p) => `<path class="solid" d="${p}"/>`).join('')}</g>`;
const contact = (x, y, r) => `<ellipse class="gd-contact" cx="${x + 2}" cy="${y + 1.5}" rx="${r}" ry="${n1(r * open(y) + 1)}"/>`;

// Away from the server on the tray, and then on the table: one line for each tea.
const PITCHERS = [344, 584];
const CUPS = [[304, 'tp-puer'], [346, 'tp-puer'], [388, 'tp-puer'], [530, 'tp-gold'], [572, 'tp-gold'], [614, 'tp-gold']];

// Inside the Teahouse: silks gathered at the pole, hangings on the walls, and
// the open door with the playa outside, where the hour follows the theme.
const POLE = [334, 58];
function room() {
  const [px, py] = POLE;
  const wall = 206;
  const silks = ['s-red', 's-pink', 's-gold', 's-olive', 's-red', 's-pink', 's-gold', 's-red', 's-olive', 's-pink', 's-gold', 's-red'];
  // Where each length of silk leaves the picture, from left to right over our heads.
  const out = [[30, 74], [30, 38], [30, 4], [30, -40], [126, -40], [222, -40], [306, -40], [392, -40], [490, -40], [600, -40], [720, -24], [720, 22], [720, 76]];
  const sag = ([x, y]) => `${n1(px + (x - px) * 0.5)} ${n1(py + (y - py) * 0.5 + Math.abs(x - px) * 0.07)}`;
  let roof = '';
  silks.forEach((c, i) => {
    const [a, b] = [out[i], out[i + 1]];
    roof += `<path class="${c}" d="M${px} ${py}Q${sag(a)} ${a.join(' ')}L${b.join(' ')}Q${sag(b)} ${px} ${py}z"/>`;
    for (const t of [0.25, 0.5, 0.78]) {
      const m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      roof += `<path class="fold" d="M${px} ${py}Q${sag(m)} ${m.map(n1).join(' ')}"/>`;
    }
    roof += `<path class="tp-hem" d="M${px} ${py}Q${sag(b)} ${b.join(' ')}"/>`;
  });
  // Behind them, two more lengths on each side, slung to the walls.
  const slung = [[30, 's-gold', 40], [30, 's-red', 24], [720, 's-olive', 42], [720, 's-pink', 24]].map(([x, c, d]) => `<path class="${c}" d="M${px} ${py}Q${n1((px + x) / 2)} ${100 + d} ${x} ${64 + d}V60H${px}z"/><path class="fold" d="M${px} ${py}Q${n1((px + x) / 2)} ${90 + d} ${x} ${54 + d}"/>`).join('');
  const lamp = (x, top, y) => `<path class="cord" d="M${x} ${top}V${y}"/><circle class="gd-night" cx="${x}" cy="${y + 13}" r="46" fill="url(#cs-glow)"/><path class="tp-lamp" d="M${x - 4} ${y}h8l7 12-7 14h-8l-7-14z"/><path class="tp-lamp-l" d="M${x} ${y + 4}v18M${x - 6} ${y + 12}h12M${x - 3.5} ${y + 6}l-2 6 3 8M${x + 3.5} ${y + 6}l2 6-3 8"/>`;
  let branches = '';
  for (let a = -150; a <= -30; a += 20) {
    const [c, d] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
    branches += `M481 152Q${n1(481 + c * 8)} ${n1(146 + d * 10)} ${n1(481 + c * 27)} ${n1(144 + d * 27)}M${n1(481 + c * 16)} ${n1(144 + d * 17)}l${n1(c * 6 - d * 7)} ${n1(d * 6 + c * 7)}`;
  }
  return `<rect class="tp-wall" x="30" y="50" width="700" height="${wall - 50}"/><rect class="tp-day" x="30" y="50" width="700" height="${wall - 50}"/>
<rect x="30" y="50" width="700" height="${wall - 50}" fill="url(#cs-inner)"/>
<path class="tp-seam" d="M176 60V${wall}M424 60V${wall}M548 60V${wall}M634 60V${wall}"/>
<clipPath id="tp-door"><path d="M240 60H318V${wall}H240z"/></clipPath><g clip-path="url(#tp-door)"><g transform="translate(-110 -62)">${backdrop(false)}</g></g>
<path class="tp-flap" d="M236 60H262Q262 120 240 158L236 ${wall}zM322 60H304Q304 120 318 158L322 ${wall}z"/><path class="fold" d="M244 64Q246 120 238 168M254 64Q254 112 243 150M313 64Q312 120 320 166"/><path class="tie" d="M237 159l8 3M313 161l8-3"/>
<clipPath id="tp-h1"><path d="M52 76H160V186H52z"/></clipPath><g clip-path="url(#tp-h1)"><path class="tp-h-red" d="M52 70H160V186H52z"/><circle class="s-gold" cx="132" cy="112" r="16"/><path class="tp-h-blue" d="M52 156L92 106 104 106 164 178V186H52z"/><path class="tp-h-snow" d="M80 121L92 106H104L117 122 109 119 103 126 97 119 90 126z"/><path class="tp-h-wave" d="M52 168q12-16 26-6-9 1-8 9 14-14 30-4-9 1-8 9 14-14 32-4-9 1-8 9 16-12 44-6V190H52z"/><path class="tp-h-foam" d="M52 168q12-16 26-6M70 171q14-14 30-4M92 176q14-14 32-4M116 177q16-12 44-6"/></g>
<path class="tp-h-ink" d="M436 88H526V190H436z"/><circle class="tp-h-line" cx="481" cy="138" r="38"/><path class="tp-h-tree" d="M481 168V148M481 166q-7 5-12 4M481 166q7 5 12 4${branches}"/><path class="tp-h-star" d="M445 97h0M517 97h0M445 181h0M517 181h0"/>
<clipPath id="tp-h4"><path d="M642 80H720V188H642z"/></clipPath><g clip-path="url(#tp-h4)"><path class="tp-h-sky" d="M642 80H720V188H642z"/><path class="tp-h-ray" d="M676 126L640 96M676 126L656 78M676 126L684 76M676 126L712 88"/><circle class="tp-h-sun" cx="676" cy="126" r="15"/><path class="tp-h-blue" d="M642 146L656 126 668 142 682 124 700 146 720 130V190H642z"/><path class="tp-h-wave" d="M642 164q20-9 40 0t40 0V190H642z"/></g>
<path class="floor" d="M30 ${wall}H730V320H30z"/><path class="rug" d="M30 214H730V320H30z"/><path class="rug-b" d="M30 219H730"/>
${slung}<path class="pole" d="M${px - 4} ${py - 4}h8V240h-8z"/><path class="tp-pole-l" d="M${px - 2.4} ${py}V240"/>
${roof}<path class="tp-dim" d="M30 -40H720V76Q500 104 ${px} ${py} 180 98 30 74z"/><circle class="s-red" cx="${px}" cy="${py + 2}" r="8"/><path class="fold" d="M${px - 5} ${py + 5}q5 4 10 0M${px - 6} ${py}q6 4 12 0"/>
${lamp(134, 78, 92)}${lamp(538, 80, 96)}`;
}

// Three guests across the table. 0,0 is the edge of the table in front of them.
// The heads in profile are the ones in meeting.js.
const SIDE = 'M-50 40C-54 4-54-30-32-46-24-52-14-54-11-60L13-60C16-54 24-50 29-42 38-26 40 6 40 40z';
const FACING = 'M-62 40C-62 4-60-28-45-42-34-51-16-50-12-58H12C16-50 34-51 45-42 60-28 62 4 62 40z';
const HAIR = 'M76 22C70 6 56 -4 40 -4C16 -4 -3 14 -2 40C-1 56 6 68 14 74C22 72 28 64 30 52C36 40 52 38 76 22z';
const profile = (inner) => `<g transform="translate(-16 -118) scale(.52)">${inner}</g>`;
function guests() {
  const lit = (cls, d) => `<path class="mt-rim" transform="translate(0 -1.8)" d="${d}"/><path class="${cls}" d="${d}"/>`;
  const line = (w, d, cls = 'mt-line') => `<path class="${cls}" stroke-width="${w}" d="${d}"/>`;
  const held = (id, x, y) => cup(x, y, id, 'tp-gold', 0.72);
  const person = (x, y, flip, robe, inner) => `<g class="${robe}" transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}">${inner}</g>`;
  const bun = `${lit('tp-hair', 'M-9 1a16 15 0 1 0 32 0a16 15 0 1 0 -32 0z')}${profileHead('mt-skin-a')}<path class="tp-hair" d="${HAIR}"/>${line(2, 'M72 18C52 22 34 28 22 46M60 6C40 10 20 22 11 44M46 0C28 4 10 16 4 34', 'tp-hair-l')}${ear('mt-skin-a')}${line(2.6, 'M37 73a5 5 0 1 0 1 0', 'mt-gold')}`;
  const beanie = `${profileHead('mt-skin-b')}<path class="tp-hair" d="M26 58C26 86 34 108 58 112 74 113 80 104 78 95 74 90 66 92 58 88 48 82 44 70 43 52z"/>${line(2.4, 'M76 91C71 93 66 92 63 88')}${ear('mt-skin-b')}<path class="s-red" d="M-1 44C-6 8 18-10 44-10S84 10 80 34L78 36 2 50z"/><path class="tp-scarf-3" d="M-3 36L80 20 81 36 0 54z"/>${line(1.6, 'M14 34l2 15M30 31l2 15M46 28l2 15M62 25l2 14')}`;
  const face = 'M-17-90C-18-104-10-112 0-112S18-104 17-90C16-76 9-66 0-66S-16-76-17-90z';
  return `${person(194, 222, false, 'tp-g1', `${profile(bun)}${lit('tp-robe', SIDE)}${line(1.4, 'M-34-20Q-28 6-32 30M8-34Q14-10 10 30', 'fold')}<path class="tp-scarf-1" d="M-19-52Q2-42 18-54L27-43Q4-26-27-41z"/>${line(1.2, 'M-20-44Q2-34 21-46', 'fold')}
${lit('mt-skin-a', limb([[28, -12, 5.5], [40, -16, 6], [54, -17, 3.4]]))}${held('tp-g1c', 48, -18)}${lit('mt-skin-a', limb([[34, -16, 4], [40, -24, 3], [44, -31, 2.4]]))}${lit('tp-robe-l', limb([[-16, -28, 14], [4, 4, 12.5], [32, -13, 9]]))}${line(1.4, 'M-2-2Q4 2 8 0M22-10Q26-6 28-2', 'fold')}`)}
${person(402, 216, false, 'tp-g2', `${lit('mt-skin-b', 'M-9-46V-72H9V-46Q0-38-9-46z')}${lit('mt-skin-b', face)}<path class="mt-shade" d="M-9-69Q0-62 9-69V-60Q0-56-9-62z"/>${line(1.5, 'M-11-88q3.500-3.500 7 0M4-88q3.500-3.500 7 0M-6-76Q0-71 6-76')}${line(1.1, 'M0-87l-2 6h3')}<path class="mt-blush" d="M-14-80a3.600 2.600 0 1 0 7.200 0a3.600 2.600 0 1 0-7.200 0zM6.800-80a3.600 2.600 0 1 0 7.200 0a3.600 2.600 0 1 0-7.200 0z"/>
${lit('tp-robe', FACING)}<path class="mt-skin-b" d="M-10-57Q0-42 10-57z"/><path class="tp-fringe" d="M-13-56Q0-26 13-56"/><circle class="s-gold" cy="-38" r="4"/>${line(1.4, 'M-30-34Q-24 0-28 30M30-34Q24 0 28 30', 'fold')}
${lit('tp-hair', 'M-17-96C-24-70-31-56-26-30L-17-27C-12-44-14-70-13-92zM17-96C24-70 31-56 26-30L17-27C12-44 14-70 13-92z')}${line(1.4, 'M-22-66l6 3M-26-54l9 3M-27-42l10 2M22-66l-6 3M26-54l-9 3M27-42l-10 2', 'tp-hair-l')}${line(3, 'M-26-31l9 3M26-31l-9 3', 'mt-gold')}
${lit('tp-hat', 'M-48-97C-30-105-20-105-18-105-18-122-10-127 0-127S18-122 18-105C20-105 30-105 48-97 24-89-24-89-48-97z')}<path class="tp-scarf-2" d="M-18-105Q0-99 18-105V-100Q0-94-18-100z"/>
${lit('mt-skin-b', limb([[-24, 0, 5.5], [-13, -7, 6], [-7, -12, 4]]))}${lit('mt-skin-b', limb([[24, 0, 5.5], [13, -7, 6], [7, -12, 4]]))}${held('tp-g2c', 0, -2)}${lit('mt-skin-b', limb([[-18, -5, 5], [-9, -7, 4]]))}${lit('mt-skin-b', limb([[18, -5, 5], [9, -7, 4]]))}${lit('tp-robe-l', limb([[-47, -26, 14], [-41, 8, 12.5], [-20, 0, 8.5]]))}${lit('tp-robe-l', limb([[47, -26, 14], [41, 8, 12.5], [20, 0, 8.5]]))}`)}
${person(592, 222, true, 'tp-g3', `${profile(beanie)}${lit('tp-robe', SIDE)}${line(1.4, 'M-34-20Q-28 6-32 30', 'fold')}<path class="tp-scarf-3" d="M-22-49Q0-38 19-52L27-41 17-33 21-2 7 0 4-30Q-14-30-28-39z"/>${line(1.2, 'M-20-42Q2-32 22-45M9-24l2 20M14-24l2 20', 'fold')}
${lit('mt-skin-b', limb([[34, -26, 5.5], [44, -34, 6], [56, -36, 3.4]]))}${held('tp-g3c', 52, -37)}${lit('mt-skin-b', limb([[38, -32, 4], [44, -42, 3], [48, -49, 2.4]]))}${lit('tp-robe-l', limb([[-16, -28, 14], [10, 2, 12.5], [36, -26, 9]]))}${line(1.4, 'M4-4Q10 0 14-3', 'fold')}`)}`;
}
const profileHead = (skin) => `<path class="mt-rim" transform="translate(0 -3.500)" d="${FACE}"/><path class="${skin}" d="${FACE}"/>${features('tp-hair-line')}`;

// The table curves round the server, so its edges arch away from them.
function table() {
  const edge = (x, y, bend) => y + bend * ((x - 374) / 318) ** 2;
  const arch = (y, bend, x0 = 30, x1 = 720) => `M${x0} ${n1(edge(x0, y, bend))}Q374 ${n1(2 * y - edge(x0, y, bend))} ${x1} ${n1(edge(x1, y, bend))}`;
  const far = (d = 0) => arch(220 + d, 34);
  return `<path class="tp-table" d="${far()}V480H30z"/>
<path class="tp-wood" d="${[24, 52, 84, 120, 160].map((d) => arch(220 + d, 34 + d * 0.12)).join('')}"/><path class="tp-wood" d="M110 252L96 268M300 244L298 272M520 245L524 276M650 300L666 340M70 330L52 380"/>
<path class="tp-edge" d="${far(1)}"/><path class="tp-table-side" d="${arch(428, 62)}V500H30z"/><path class="tp-edge" d="${arch(428, 62)}"/>`;
}

// The tray: a bamboo box with slats, so spilled tea and the first steeping run through.
function tray() {
  const [back, W, T] = [304, 262, 17];
  const [l, r, inner] = [MID - W, MID + W, W - 13];
  const foot = FRONT + T;
  let slats = '';
  let light = '';
  for (let u = -180; u <= 180; u += 12) {
    slats += `M${spot(u, 318)}L${spot(u, 370)}`;
    light += `M${spot(u + 2.4, 318)}L${spot(u + 2.4, 370)}`;
  }
  return `<path class="tp-shade" d="M${l + 6} ${foot - 2}L${l + 20} ${foot + 8}H${r + 16}L${n1(MID + W * narrow(back) + 14)} ${back + 8}L${r - 40} ${back + 30}z"/>
<path class="tp-bam" d="${strip(-W, W, back, FRONT)}"/>
<path class="tp-bam-in" d="${strip(-inner, inner, 310, 379)}"/><path class="tp-bam-2" d="${strip(-inner, inner, 313, 379)}"/>
<path class="tp-grain" d="M${spot(-238, 320)}L${spot(-238, 366)}M${spot(-220, 316)}L${spot(-220, 350)}M${spot(-202, 330)}L${spot(-202, 374)}M${spot(204, 318)}L${spot(204, 356)}M${spot(226, 326)}L${spot(226, 374)}M${spot(-150, 375)}H500M${spot(-90, 315.5)}H520"/>
<path class="tp-slat" d="${slats}"/><path class="tp-slat-l" d="${light}"/>
<path class="tp-edge" d="M${spot(-inner, 379)}H${n1(MID + inner * narrow(379))}"/>
<path class="tp-side" d="M${l} ${FRONT}H${r}V${foot - 3}q0 3-3 3H${l + 3}q-3 0-3-3z"/><path class="tp-side-lo" d="M${l} ${FRONT + 11}H${r}V${foot - 3}q0 3-3 3H${l + 3}q-3 0-3-3z"/>
<path class="tp-node" d="M${l + 86} ${FRONT + 2}v13M${l + 214} ${FRONT + 2}v13M${l + 352} ${FRONT + 2}v13"/>
<path class="tp-edge" d="M${l + 1} ${FRONT}H${r - 1}M${spot(-W, back)}L${spot(-W, FRONT)}"/>
<path class="tp-grain" d="M${spot(-W, FRONT)}L${spot(-inner, 379)}M${spot(W, FRONT)}L${spot(inner, 379)}M${spot(-W, back)}L${spot(-inner, 310)}M${spot(W, back)}L${spot(inner, 310)}"/>`;
}

// The tube from the tray to a bucket under the table.
const drain = () => `${tube('tp-tube', 7, `M628 ${FRONT + 9}C652 ${FRONT + 9} 668 ${FRONT + 20} 668 470`)}<path class="bk-steelfill" d="M617 ${FRONT + 3}h13v12h-13z"/><path class="tp-steel-l" d="M621 ${FRONT + 4}v10M626 ${FRONT + 4}v10"/>`;

// A clay pot for the puer.
const CLAY = { x: 220, y: 367 };
const CLAY_BODY = turned(CLAY.y, 26, [[36, -2, 46, -14, 46, -30], [46, -46, 38, -57, 27, -62]]);
const CLAY_SPOUT = 'M-40 -44C-52 -46 -60 -54 -68 -64Q-73 -66 -77 -61C-70 -46 -58 -28 -42 -20z';
const CLAY_HANDLE = 'M37 -54C48 -64 66 -61 71 -47S62 -16 41 -15';
function clayPot() {
  const b = CLAY.y;
  const lid = turned(b - 63, 28.5, [[28.5, -1, 28.5, -2, 28, -3], [24, -10, 12, -14, 5, -15]]);
  return `<g transform="scale(-1 1)">${tube('tp-clay-l', 9, CLAY_HANDLE)}
<path class="tp-clay" d="${CLAY_SPOUT}"/><path class="tp-clay-hi" stroke-width="2.4" d="M-66 -61C-59 -52 -52 -46 -44 -43"/><path class="tp-clay-d" d="M-77 -61C-70 -46 -58 -28 -42 -20L-41 -28C-55 -34 -66 -48 -73 -63z"/><ellipse class="tp-hole" cx="-72.4" cy="-63.6" rx="4.4" ry="1.9" transform="rotate(-24 -72.4 -63.6)"/></g>
<path class="tp-clay" d="${CLAY_BODY}"/>${within('tp-c1', CLAY_BODY, `<path class="tp-clay-d" d="M-50 -30C-40 -4 20 0 30 -60L60 -60V20H-50z"/><ellipse class="tp-clay-h" cx="-14" cy="-44" rx="24" ry="13" transform="rotate(-20 -14 -44)"/>${grain('tp-speck', 21, 90, [-46, -60, 46, 0], () => 0.7)}`)}
<path class="tp-clay-hi" stroke-width="2.4" d="M-43 -38C-42 -47 -37 -54 -29 -58"/>
${rim('tp-clay-s', b, 28.5, -61.5)}${stand(0, -63, `<path class="tp-clay" d="${lid}"/><path class="tp-clay-hi" stroke-width="2" d="M-24 -6C-19 -11 -12 -13 -5 -14.5"/><path class="tp-clay-s2" d="${near(b, 28.5, 0)}"/><path class="tp-clay" d="M-4 -13q1 -4 -1 -7h10q-2 3 -1 7z"/><circle class="tp-clay" cy="-22.5" r="7.6"/><path class="tp-clay-hi" stroke-width="2" d="M-5 -24.5a5.6 5.6 0 0 1 5 -3.6"/>`)}`;
}

// A glass pot for the herbs, so everyone sees them open. The tea stands as high in the spout as in the pot.
const GLASS = { x: 452, y: 367 };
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

// A glass pitcher. Its handle is on the server's side. The tea from the pot goes in here
// first, so every cup gets the same steeping.
const PITCHER = 330;
const POUR = 0.88;
const JUG_BODY = turned(PITCHER, 26, [[30, -4, 34, -12, 34, -23], [34, -40, 23, -46, 22, -58], [22, -64, 24, -68, 27, -72]]);
const JUG_HANDLE = 'M-24 -56C-34 -68 -54 -62 -56 -45S-47 -18 -34 -18';
function pitcher(x, id, tea) {
  const b = PITCHER;
  const level = -41;
  const ry = n1(27 * open(b - 72));
  // The rim is a circle drawn out into a lip on one side.
  const mouth = `M-27 -72A27 ${ry} 0 0 1 12 ${n1(-72 - 27 * open(b - 72) * 0.9)}Q26 -76 39 -75.5Q30 -70 18 ${n1(-72 + 27 * open(b - 72) * 0.75)}A27 ${ry} 0 0 1 -27 -72z`;
  return stand(x, b, `${tube('tp-glass-t', 5.4, JUG_HANDLE)}
<path class="tp-glass" d="${JUG_BODY}"/><path class="tp-glass" d="M39 -75.5Q31 -70 24.5 -64L22 -70z"/>${within(id, JUG_BODY, `<path class="${tea}" d="M-40 ${level}H40V20H-40z"/><ellipse cy="-14" rx="30" ry="20" class="tp-lit"/>${rim(`${tea}-top`, b, 27, level)}`)}
<path class="tp-line" stroke-width="1.8" d="M39 -75.5Q29 -70 24.4 -65C22.5 -62 22 -60 22 -58C23 -46 34 -40 34 -23 34 -12 30 -4 26 0A26 ${n1(26 * open(b))} 0 0 1 -26 0C-30 -4 -34 -12 -34 -23 -34 -40 -23 -46 -22 -58 -22 -64 -24 -68 -27 -72"/><path class="tp-line" stroke-width="2.2" d="${mouth}"/>
<path class="tp-shine" stroke-width="3" d="M-27 -22Q-27 -31 -22 -37"/><path class="tp-shine" stroke-width="1.8" d="M22 -9Q18 -5 12 -4"/>`, POUR);
}

// The cups in our photos: crackled white with a blue band of scrolls.
const CUP = 256;
const CUP_SIZE = 0.8;
const cupBody = (y) => turned(y, 14, [[14, -2, 14, -3, 14.5, -4.5], [21, -7, 24, -18, 24.5, -34]]);
function cup(x, y, id, tea, k = CUP_SIZE) {
  const body = cupBody(y);
  let curls = '';
  for (const u of [-19.5, -10, 0, 10, 19.5]) {
    const v = n1(-20 + 26 * open(y) * Math.sqrt(1 - (u / 26) ** 2));
    curls += `M${u - 4.6} ${n1(v - 1)}q1 -5 5 -4.6 4 .6 3.4 4 -.8 2.4 -3.2 1.6 -1.6 -1 -.2 -2.4`;
  }
  const m = open(y - 34);
  return stand(x, y, `<path class="tp-cup" d="${body}"/>${within(id, body, `<path class="tp-blue" d="${near(y, 26, -24)}V-9A24 ${n1(24 * open(y))} 0 0 1 -24 -9z"/><path class="tp-curl" d="${curls}"/><path class="tp-crack" d="M-8 -3l3 -4M4 -1l-2 -5 5 -3M-20 -28l5 3M9 -30l3 5"/><path class="tp-cup-s" d="M4 2C16 -4 17 -20 15 -36H30V4z"/>`)}
${rim('tp-cup', y, 24.5, -34)}<ellipse class="tp-cup-in" cy="-33.6" rx="22" ry="${n1(22 * m)}"/>${tea ? `<ellipse class="${tea}-top" cy="-32.4" rx="20.4" ry="${n1(19 * m)}"/><path class="tp-shine" stroke-width="1.4" d="M-15 -33q5 -2.4 11 -2.8"/>` : '<path class="tp-crack" d="M-12 -34l6 -2 4 3 6 -3M-4 -31l6 2"/>'}`, k);
}

// Hot water for the next steeping. The cup is the lid.
const FLASK = { x: 94, y: 372 };
const FLASK_BODY = turned(FLASK.y, 31, [[31, -40, 31, -90, 31, -134], [31, -142, 25, -144, 24, -150]]);
function thermos() {
  const b = FLASK.y;
  const wall = (y0, r0, y1, r1) => `M${-r0} ${y0}A${r0} ${n1(r0 * open(b + y0))} 0 0 0 ${r0} ${y0}L${r1} ${y1}A${r1} ${n1(r1 * open(b + y1))} 0 0 1 ${-r1} ${y1}z`;
  const cap = `M-24.5 -154A24.5 1 0 0 0 24.5 -154L22 -194Q21.5 -198 17 -198H-17Q-21.5 -198 -22 -194z`;
  const shine = (y0, y1) => `<path class="tp-flask-hi" stroke-width="5" d="M-20 ${y0}V${y1}"/>`;
  return `<path class="tp-steel" stroke-width="4.4" d="M30 -124H40Q45 -124 45 -119V-47Q45 -42 40 -42H30"/><path class="bk-dark" stroke-width="9" d="M45 -113V-53"/><path class="bk-hi" stroke-width="1.6" d="M43 -112V-54"/>
<path class="tp-flask" d="${FLASK_BODY}"/>${within('tp-c4', FLASK_BODY, `<path class="tp-flask-d" d="M12 10V-160H40V10z"/>${shine(-20, -132)}${grain('tp-speck', 33, 150, [-31, -140, 31, -16], () => 0.6)}`)}
<path class="bk-steelfill" d="${wall(0, 31.5, -13, 31.5)}"/><path class="tp-steel-d" d="M13 ${n1(31 * open(b))}Q26 5 31.5 0V-13Q26 -9 13 -6z"/><path class="tp-steel-l" d="${near(b, 31.5, -13)}"/>
<path class="tp-collar" d="${wall(-149, 24.5, -155, 24.5)}"/><path class="bk-steelfill" d="${cap}"/>${rim('tp-lid', b, 19, -196)}<path class="tp-steel-d" d="M10 -153.4H24.5L22 -194Q21.5 -198 17 -198H9z"/><path class="tp-shine" stroke-width="3" d="M-16.5 -161L-14.8 -190"/><path class="tp-steel-l" d="M-24 -159H24"/>
<path class="bk-steelfill" d="M24 -130h9v12h-9zM24 -48h9v12h-9z"/><path class="bolt" d="M28.5 -124h0M28.5 -42h0"/>`;
}

// Herbs in a canning jar with a handwritten label, as in the photos.
const JAR = { x: 655, y: 300 };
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
  box: '56 -14 636 460',
  alt: 'Drawing: the serving station inside the Teahouse, seen from the server’s seat. On a bamboo tray stand a clay pot for puer and a glass pot with herbs and flowers. Past each pot stands its glass pitcher, and past that, on the table, the small blue and white cups. A green thermos and the server’s own cup are on the left. Three guests sit across the curved table, under bright silks.',
  draw: () => `${DEFS}${room()}${guests()}${table()}
${cast(FLASK.x, FLASK.y, [FLASK_BODY, 'M-24 -150V-198H24V-150z'])}${contact(FLASK.x, FLASK.y, 34)}
${tray()}${drain()}
${cast(CLAY.x, CLAY.y, CLAY_BODY, POT)}${contact(CLAY.x, CLAY.y, 26)}
<g class="tp-thin">${cast(GLASS.x, GLASS.y, [GLASS_BODY, GLASS_SPOUT], POT)}${PITCHERS.map((x) => cast(x, PITCHER, JUG_BODY, POUR)).join('')}</g>${contact(GLASS.x, GLASS.y, 36)}${PITCHERS.map((x) => contact(x, PITCHER, 24)).join('')}
<ellipse class="tp-caustic" cx="458" cy="373" rx="35" ry="11"/><ellipse class="tp-caustic-2" cx="${PITCHERS[0] + 6}" cy="336" rx="25" ry="8"/><ellipse class="tp-caustic" cx="${PITCHERS[1] + 6}" cy="336" rx="25" ry="8"/>
${CUPS.map(([x]) => cast(x, CUP, cupBody(CUP), CUP_SIZE) + contact(x, CUP, 12)).join('')}${cast(98, 424, cupBody(424))}${contact(98, 424, 15)}${cast(JAR.x, JAR.y, JAR_BODY, 0.8)}${contact(JAR.x, JAR.y, 23)}
${CUPS.map(([x, tea], i) => cup(x, CUP, `tp-u${i}`, tea)).join('')}${stand(JAR.x, JAR.y, jar(), 0.8)}
${steam(346, 222, 0.6)}${steam(572, 222, 0.6)}
${pitcher(PITCHERS[0], 'tp-p1', 'tp-puer')}${pitcher(PITCHERS[1], 'tp-p2', 'tp-gold')}
${stand(CLAY.x, CLAY.y, clayPot(), POT)}${stand(GLASS.x, GLASS.y, glassPot(), POT)}
${stand(FLASK.x, FLASK.y, thermos())}${cup(98, 424, 'tp-own', 'tp-gold', 1)}
${steam(98, 382, 0.7)}`
};
