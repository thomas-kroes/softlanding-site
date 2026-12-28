// The drawings on Guide pages, placed with { "type": "drawing", "name": "bike" }
// in a page's JSON. They stand in the same desert as the camp scene on the
// donate page (camp-scene.js) and borrow its sky, ground, tents and light, but
// come in close on the things a page is about. The hour follows the theme:
// blue hour in the dark, early morning in the light (site.css, "--gd-").
//
// One drawing per page: the gradients they share have fixed ids.

import { html, raw } from './html.js';
import { DEFS, HORIZON, backdrop, teahouse, grain, n1 } from './camp-scene.js';

const GROUND = 345;

// A round tube: its colour, the side in shade, and the light along its top.
const tube = (cls, w, d, dx = 0, dy = -1) => `<path class="${cls}" stroke-width="${w}" d="${d}"/><path class="bk-lo" stroke-width="${n1(w * 0.36)}" transform="translate(${n1(-dx * w * 0.3)} ${n1(-dy * w * 0.3)})" d="${d}"/><path class="bk-hi" stroke-width="${n1(w * 0.2)}" transform="translate(${n1(dx * w * 0.27)} ${n1(dy * w * 0.27)})" d="${d}"/>`;

const polar = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
const at = (...p) => polar(...p).map(n1).join(' ');
const arc = (cx, cy, r, a, b) => `M${at(cx, cy, r, a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${at(cx, cy, r, b)}`;

function wheel(cx, cy, turn) {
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

function flower(x, y, r, petal, turn) {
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
    for (let x = left(y) + 3 + (r % 2 ? 5.6 : 0), k = r; x < right(y) - 6; x += 11.2, k++) rows[k % 2] += `M${n1(x)} ${n1(y)}q3 -1.6 6 0`;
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

// Four dials on a cable through the wheel and the frame. No key to lose.
function lock() {
  const dials = ['1', '9', '8', '6'].map((d, i) => `<rect class="bk-dial" x="${-22 + i * 11.4}" y="-9.5" width="9.6" height="19" rx="1.6"/><path class="bk-dial-s" d="M${-22 + i * 11.4} -8q0-1.5 1.6-1.5h6.4q1.6 0 1.6 1.5v2.4h-9.6zM${-22 + i * 11.4} 8q0 1.5 1.6 1.5h6.4q1.6 0 1.6-1.5v-2.4h-9.6z"/><text class="bk-num" x="${n1(-17.2 + i * 11.4)}" y="4">${d}</text>`).join('');
  return `${tube('bk-cable', 5, 'M404 238C428 262 396 288 352 268S282 250 283 226 330 208 348 224')}
<g transform="translate(374 232) rotate(9)"><rect class="bk-lock" x="-31" y="-8" width="62" height="16" rx="6"/>${dials}<path class="bk-lock-hi" stroke-width="1.2" d="M-28 -6h4M25 -6h3"/></g>`;
}

function fur(x, y) {
  const strands = [[-42, 4], [-38, 14], [-44, 22], [-30, 26], [-34, 34], [-22, 36], [-24, 44], [-13, 42], [-12, 50], [-4, 44], [-48, 12], [-28, 42]];
  return strands.map(([dx, dy], i) => `<path class="bk-fur-${(i % 3) + 1}" stroke-width="${i % 2 ? 2.6 : 3.4}" d="M${x} ${y}q${n1(dx * 0.35)} ${n1(dy * 0.1 - 5)} ${n1(dx * 0.6)} ${n1(dy * 0.55)}t${n1(dx * 0.4)} ${n1(dy * 0.45)}"/>`).join('');
}

function bike() {
  const [rx, fx, hy] = [235, 485, 269];
  const [cx, cy] = [340, 286];
  const TOP = 'M439 168C392 172 350 184 314 202S252 244 235 269';
  const LOW = 'M443 183C404 190 366 206 338 226S268 262 235 269';
  const DOWN = 'M447 194C424 238 386 272 340 286';
  const SEAT = 'M340 286L311 182';
  const FORK = 'M446 192C452 222 468 252 485 269';
  const BARS = 'M430 150C430 132 442 130 440 118S418 106 404 112L372 124';
  // The long shadow in front: the bike again, flattened onto the ground.
  const cast = `<g class="gd-cast" transform="translate(0 ${GROUND}) skewX(24) scale(1 -.27) translate(0 -${GROUND})"><circle stroke-width="12" cx="${rx}" cy="${hy}" r="70"/><circle stroke-width="12" cx="${fx}" cy="${hy}" r="70"/><path stroke-width="8" d="${TOP}${LOW}${DOWN}${SEAT}${FORK}${BARS}M235 269L340 286"/><path class="solid" d="M462 134h84l-10 50h-66zM276 160h62v14h-50zM300 280h80v14h-80z"/></g><path class="gd-cast-jug" d="M592 353h54l21-10 34 25H628z"/>`;
  const crank = (deg, cls) => {
    const [px, py] = polar(cx, cy, 30, deg);
    return `<path class="${cls}" stroke-width="4.6" d="M${cx} ${cy}L${n1(px)} ${n1(py)}"/><path class="bk-dark" stroke-width="6.5" d="M${n1(px - 9)} ${n1(py + 1)}h18"/>`;
  };
  return `${cast}
<path class="gd-contact" d="M200 345q35-6 70 0-35 7-70 0zM450 345q35-6 70 0-35 7-70 0zM584 354q44-9 96-2-44 10-96 2z"/>
<path class="bk-steel" stroke-width="2" d="M${rx} ${hy}L212 30"/><path class="bulbs gd-night" stroke-dasharray=".1 13" d="M${rx} ${hy}L212 30"/>
<path class="flag-a" d="M212 32c22-10 34 8 56 0 12-4 20-5 30-3-9 5-13 9-10 19-16-4-28 8-46 7-11-1-19-4-27 0z"/><path class="fold" d="M226 32q8 10 4 22M250 35q8 9 3 20"/>
${crank(200, 'bk-steel')}
${wheel(rx, hy, 3)}${wheel(fx, hy, 9)}
<path class="bk-steel" stroke-width="2.4" d="M${fx} ${hy}L474 186M${fx} ${hy}L532 184"/>
${tube('bk-gold', 7, arc(rx, hy, 82, 172, 306))}${tube('bk-gold', 7, arc(fx, hy, 82, 214, 338))}
<path class="bk-steel" stroke-width="2" d="M${rx} ${hy}L${at(rx, hy, 80, 186)}M${fx} ${hy}L${at(fx, hy, 80, 330)}"/>
<circle class="bk-tail" cx="150" cy="252" r="5"/><g class="gd-night"><circle cx="150" cy="252" r="17" fill="url(#cs-glow)"/></g>
<path class="bk-steel" stroke-width="4" d="M332 288L304 344h-9"/>
${tube('bk-frame', 7, `M${rx} ${hy}L${cx} ${cy}`)}${tube('bk-frame', 9, LOW)}${tube('bk-frame', 10, DOWN, -0.7, -0.6)}${tube('bk-frame', 10, SEAT, -0.9, -0.2)}${tube('bk-frame', 10, TOP)}
<path class="bk-steel" stroke-width="7" d="M311 182L306 164"/><path class="bk-dark" stroke-width="2" d="M313 188l-3-11"/>
<path class="bk-dark" stroke-width="2.4" d="M286 171q-4 4 0 7t1 7M296 172q-4 4 0 7t1 6M284 186l22-6"/>
<path class="bk-seat" d="M270 160c0-9 11-12 24-10 16 2 24 5 40 4 9 0 9 8 0 9-14 2-22 11-38 12-15 1-26-4-26-15z"/><path class="bk-seat-hi" stroke-width="2.4" d="M275 156c5-5 14-4 24-2s20 4 34 3"/>
<path class="bk-guard" d="M226 261C262 252 300 262 322 266a27 27 0 1 1-4 37C296 292 262 280 230 279q-12-9-4-18z"/><path class="bk-guard-lo" d="M230 279C262 280 296 292 318 303a27 27 0 0 0 44 0c-14 6-28 2-40-7-26-14-60-20-92-17z"/><path class="bk-hi" stroke-width="1.8" d="M228 262c34-8 72 2 95 6"/>
<path class="enso-b" d="M349 272a16 16 0 1 0 8 9"/>
${crank(20, 'bk-steel')}<circle class="bk-hub" cx="${cx}" cy="${cy}" r="5"/>
${tube('bk-frame', 13, 'M435 158L447 196', -0.9, 0.2)}<path class="bk-gold" stroke-width="3" d="M430 160l11-4M441 197l11-4"/>
${tube('bk-frame', 9, FORK, 0.8, -0.5)}
${tube('bk-steel', 6, BARS)}
<path class="bk-strap" stroke-width="5" d="M439 141L470 143M441 158L472 162"/>${basket()}
${tube('bk-dark', 9, 'M396 115L370 125')}${fur(371, 125)}
<path class="bk-steel" stroke-width="2.4" d="M409 111l-3-5"/><path class="s-gold" d="M394 107a11 11 0 0 1 21-7z"/><path class="bk-hi" stroke-width="1.6" d="M397 102a8 8 0 0 1 8-6"/>
<circle class="gd-night" cx="470" cy="205" r="44" fill="url(#cs-glow)"/>
<path class="bk-dark" stroke-width="4" d="M447 200h10"/><path class="bk-steelfill" d="M453 199q3-6 14-7v26q-11-1-14-8z"/><ellipse class="bk-lamp" cx="467" cy="205" rx="3.6" ry="13"/>
${lock()}`;
}

// A seven-gallon jug, the kind that fits in a car and has a tap.
function jug() {
  return `<g transform="translate(588 250)">
<path class="jg-a" d="M4 24q0-8 8-9h42q8 1 8 9v72q0 8-8 8H12q-8 0-8-8z"/><path class="jg-b" d="M58 16l20-8q6 0 6 7v70q0 5-4 8l-22 11q4-3 4-8V24q0-6-4-8z"/><path class="jg-c" d="M12 15L30 6h50q3 0 4 4L58 16q-2-1-4-1z"/>
<path class="jg-w" d="M4 42q15 4 29 0t29 0l22-9v52q0 5-4 8l-22 11q-2 0-4 0H12q-8 0-8-8z"/><path class="jg-l" stroke-width="1.6" d="M4 42q15 4 29 0t29 0l22-9"/>
<path class="jg-d" stroke-width="2.2" d="M14 54h38M14 64h38M14 74h22M68 38v44M75 35v43"/><path class="jg-l" stroke-width="2" d="M8 92V26q0-6 6-7h26"/>
<path class="bk-lo" stroke-width="6" d="M33 7q2-11 14-12h14q10 1 11 11"/>${tube('jg-hand', 6, 'M32 6q2-11 14-12h14q10 1 11 11')}
<path class="jg-cap-d" d="M15 14v-6h16v6q-8 3-16 0z"/><path class="jg-cap" d="M15 8q0-3 8-3t8 3-8 3-8-3z"/>
<path class="jg-cap" d="M40 82h12v6H40z"/><path class="jg-cap-d" d="M43 86h7v11h-7z"/><path class="jg-cap" d="M41 77h10v5H41z"/>
</g>`;
}

const DRAWINGS = {
  bike: {
    box: '56 14 636 402',
    alt: 'Drawing: a bright pink cruiser bike parked in camp, with a wicker basket of flowers on the front, a flag at the back, lights in its wheels and a number lock through its frame. A full water jug stands beside it.',
    draw: () => `${DEFS}<g transform="translate(-250 -10)">${backdrop(false)}</g>
<g transform="translate(48 92) scale(.5)">${teahouse()}</g>
${grain('gr-d', 8, 260, [40, HORIZON + 50, 700, 420], (u, v) => 0.3 + v * 0.6)}${bike()}${jug()}`
  }
};

/** The drawing called `name`, for a Guide page. */
export function guideDrawing(name, where) {
  const d = DRAWINGS[name];
  if (!d) throw new Error(`${where}: no drawing "${name}" in src/lib/guide-drawings.js`);
  return html`<div class="gd"><svg class="scene" viewBox="${d.box}" role="img" aria-label="${d.alt}">${raw(d.draw())}</svg></div>`;
}
