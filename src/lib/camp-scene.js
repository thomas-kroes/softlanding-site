// The drawing on the donate page: camp at blue hour, with the Teahouse, the
// shower and the solar panels under one string of lanterns. The lanterns are
// the progress bar, one for every $1,000. It is modelled on photos of camp in
// public/assets/img: the peaked canvas tents (build), the silks (tent-silks),
// the signs on timber posts (signage) and the light over the hills (dusk-camp).
//
// Everything is inline SVG, coloured by classes in site.css ("camp scene").
// The sky and ground are drawn far past the edges of the picture, so they fill
// the whole panel it stands in. Textures use a seeded random, so every build
// gives the same drawing.

import { html, raw } from './html.js';

export const HORIZON = 236;
export const n1 = (v) => String(Math.round(v * 10) / 10);

function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

// Print grain: dots scattered over a box, kept where `keep` (0 to 1) allows.
export function grain(cls, seed, count, [x0, y0, x1, y1], keep) {
  const rnd = seeded(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * (x1 - x0);
    const y = y0 + rnd() * (y1 - y0);
    if (rnd() < keep((x - x0) / (x1 - x0), (y - y0) / (y1 - y0))) d += `M${n1(x)} ${n1(y)}h0`;
  }
  return `<path class="${cls}" d="${d}"/>`;
}

// A range of hills: a skyline broken into smaller and smaller steps, with
// gullies running down the side away from the light.
function hills(cls, seed, base, height, step) {
  const rnd = seeded(seed);
  let pts = [];
  for (let x = -1300, up = true; x <= 2300; x += step * (0.6 + rnd() * 0.9), up = !up) pts.push([x, height * (up ? 0.6 + rnd() * 0.4 : 0.22 + rnd() * 0.3)]);
  for (let rough = height * 0.2; rough > 1; rough *= 0.5) {
    pts = pts.flatMap(([x, h], i) => {
      const next = pts[i + 1];
      return next ? [[x, h], [(x + next[0]) / 2 + (rnd() - 0.5) * 6, (h + next[1]) / 2 + (rnd() - 0.35) * rough]] : [[x, h]];
    });
  }
  let gullies = '';
  pts.forEach(([x, h], i) => {
    const before = pts[i - 1];
    const next = pts[i + 1];
    if (!before || !next || h < before[1] || h < next[1] || h < height * 0.3) return;
    const drop = h * (0.55 + rnd() * 0.4);
    const w = 7 + rnd() * h * 0.3;
    gullies += `M${n1(x)} ${n1(base - h)}l${n1(w * 0.5)} ${n1(drop * 0.3)} ${n1(-w * 0.2)} ${n1(drop * 0.2)} ${n1(w * 0.6)} ${n1(drop * 0.5)} ${n1(w * 0.8)} ${n1(-drop * 0.12)}L${n1(next[0])} ${n1(base - next[1])}z`;
  });
  return `<path class="${cls}" d="M-1300 ${base}L${pts.map(([x, h]) => `${n1(x)} ${n1(base - h)}`).join('L')}L2300 ${base}z"/><path class="${cls}-s" d="${gullies}"/>`;
}

// Clouds after sunset: banks of thin wisps, lit from under the horizon.
function clouds(seed) {
  const rnd = seeded(seed);
  const out = ['', '', ''];
  for (let i = 0; i < 17; i++) {
    const y = -170 + (i / 17) * 350;
    const x = -1000 + rnd() * 2700;
    const size = 150 + rnd() * 210;
    for (let k = 0; k < 9; k++) {
      const w = size * (0.35 + rnd() * 0.75);
      const cx = x + (rnd() - 0.5) * size * 1.5;
      const cy = y + (rnd() - 0.5) * 26 - (cx - x) * 0.05;
      const h = 1.5 + rnd() * 4.5;
      out[y > 80 ? 2 : y > -30 ? 1 : 0] += `M${n1(cx - w / 2)} ${n1(cy + 2)}Q${n1(cx - w * 0.1)} ${n1(cy - h * 1.6)} ${n1(cx + w / 2)} ${n1(cy - 3)}Q${n1(cx + w * 0.1)} ${n1(cy + h)} ${n1(cx - w / 2)} ${n1(cy + 2)}z`;
    }
  }
  return out.map((d, i) => `<path class="cl${i}" d="${d}"/>`).join('');
}

// The dried lakebed: a net of cracked plates running back to the horizon.
function cracks(seed) {
  const rnd = seeded(seed);
  const rows = Array.from({ length: 13 }, (_, j) => {
    const depth = 1 + (12 - j) * 0.34;
    return Array.from({ length: Math.round(17 * depth) }, (_, i) => {
      const wide = 100 / depth;
      return [400 + (i - (17 * depth) / 2 + (rnd() - 0.5) * 0.55) * wide, HORIZON + 200 / depth + (rnd() - 0.5) * 17 / depth];
    });
  });
  const parts = ['', ''];
  rows.forEach((row, j) => {
    const below = rows[j + 1];
    if (!below) return;
    let d = '';
    row.forEach(([x, y], i) => { if (i && rnd() > 0.2) d += `M${n1(row[i - 1][0])} ${n1(row[i - 1][1])}L${n1(x)} ${n1(y)}`; });
    row.forEach(([x, y], i) => {
      if (rnd() < 0.3) return;
      const near = below.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a));
      if (Math.abs(near[0] - x) < 70) d += `M${n1(x)} ${n1(y)}L${n1(near[0])} ${n1(near[1])}`;
    });
    parts[j < 6 ? 0 : 1] += d;
  });
  return `<path class="crack crack-far" d="${parts[0]}"/><path class="crack-l" transform="translate(0 1.4)" d="${parts[1]}"/><path class="crack" d="${parts[1]}"/>`;
}

// Far out on the playa: tall timber spires lit from within, an art car
// strung with lights, and people riding home on glowing wheels.
function farOut() {
  const y = HORIZON + 8;
  const spire = (x, k) => {
    // Half the width of the spire at height t, from 0 at the ground to 1.
    const half = (t) => 31 * Math.pow(1 - t, 2.1) + 0.8;
    const side = (sgn) => Array.from({ length: 13 }, (_, i) => `${n1(sgn * half(i / 12))} ${n1(-88 * (i / 12))}`);
    let lattice = '';
    for (let t = 0; t < 0.72; t += 0.09) {
      const [a, b, ya, yb] = [half(t), half(t + 0.18), -88 * t, -88 * (t + 0.18)];
      lattice += `M${n1(-a)} ${n1(ya)}L${n1(b)} ${n1(yb)}M${n1(a)} ${n1(ya)}L${n1(-b)} ${n1(yb)}`;
    }
    const shape = `M${side(-1).join('L')}L${side(1).reverse().join('L')}`;
    return `<g transform="translate(${x} 0) scale(${k})"><path class="tm-in" d="${shape}z"/><path class="tm-bar" d="${lattice}${shape}"/><path class="tm-door" d="M-6 0v-9q0-6 6-10 6 4 6 10v9z"/></g>`;
  };
  const temple = spire(-37, 0.5) + spire(37, 0.5) + spire(0, 1);
  const rider = (x, yy, k, c) => `<g transform="translate(${x} ${yy}) scale(${k})"><circle class="wheel ${c}" cx="-13" cy="-10" r="9"/><circle class="wheel ${c}" cx="14" cy="-10" r="9"/><path class="bike" d="M-13-10L-5-24H9L14-10M-5-24L0-10H-13M0-10L9-24M9-24l-1-6h5"/><path class="rider" d="M-7-27c-2-8 4-17 10-18l4 3-3 8 6 5-1 2-9-4-1 5 4 8-3 9h-3l1-9-6-6z"/><circle class="rider" cx="7" cy="-49" r="4.5"/></g>`;
  return `<g transform="translate(676 ${y})"><ellipse cy="-24" rx="92" ry="66" fill="url(#cs-glow)"/>${temple}<path class="tm-lamps" d="M-60-1h0M-70 0h0M60-1h0M70 0h0"/></g>
<g transform="translate(590 ${y + 5})"><ellipse cy="-6" rx="34" ry="20" fill="url(#cs-glow)"/><path class="tm" d="M-19-4q-5-9 3-11H-4l3-8h11l2 8q9 1 9 11z"/><path class="car-l" d="M-17-13q8 5 16 0t19 0M0-21q5 3 9 0"/><circle class="tm" cx="-11" cy="-3" r="3.5"/><circle class="tm" cx="12" cy="-3" r="3.5"/></g>
${rider(762, 262, 0.42, 'w-b')}${rider(788, 265, 0.46, 'w-p')}`;
}

export function backdrop(far = true) {
  const rnd = seeded(77);
  const stars = Array.from({ length: 150 }, () => [rnd() * 3300 - 1200, 120 - rnd() * rnd() * 640, 0.6 + rnd() * rnd() * 1.5]);
  // The rest of the city along the horizon, as far-off lights and rooftops.
  let city = '';
  let roofs = '';
  for (let x = -1200; x < 2100; x += 9 + rnd() * 26) {
    city += `M${n1(x)} ${n1(HORIZON + 1 + rnd() * 4)}h0`;
    if (rnd() < 0.4) { const w = 6 + rnd() * 14; const h = 3 + rnd() * 6; roofs += `M${n1(x)} ${HORIZON + 5}v${n1(-h)}l${n1(w / 2)} ${n1(-h * 0.6)}l${n1(w / 2)} ${n1(h * 0.6)}v${n1(h)}z`; }
  }
  return `<rect x="-1300" y="-2600" width="3500" height="${2600 + HORIZON + 4}" fill="url(#cs-sky)"/>
<ellipse cx="640" cy="${HORIZON}" rx="620" ry="190" fill="url(#cs-after)"/>
${stars.map(([x, y, r]) => `<circle class="star" cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"/>`).join('')}
${clouds(41)}
${hills('h1', 11, HORIZON + 2, 70, 120)}
${hills('h2', 29, HORIZON + 2, 36, 90)}
<rect x="-1300" y="${HORIZON - 34}" width="3500" height="38" fill="url(#cs-haze)"/>
<rect x="-1300" y="${HORIZON + 2}" width="3500" height="1700" fill="url(#cs-ground)"/>
<path class="roofs" d="${roofs}"/><path class="city" d="${city}"/>
${grain('gr-l', 5, 900, [-200, HORIZON + 8, 1300, 400], (u, v) => 0.7 - v * 0.6)}
${grain('gr-d', 6, 900, [-200, HORIZON + 20, 1300, 420], (u, v) => 0.2 + v * 0.6)}
${cracks(19)}${far ? farOut() : ''}`;
}

// A shape with light catching one edge: drawn bright, then dark a step away.
const lit = (shape, dx, dy, tone) => `<g class="rim">${shape}</g><g class="${tone}" transform="translate(${dx} ${dy})">${shape}</g>`;
const put = (x, y, scale, flip, inner) => `<g transform="translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})">${inner}</g>`;

// People, in profile, facing right, with 0,0 on the ground.
const HEAD = 'M-5.5-47c-3-6 0-12.5 6-12.5 4.5 0 6.8 3 6.8 6.5l1.7 3.2-1.9.7.2 2.6c0 1.7-1.3 2.2-3.8 1.9l.3 4.6h-8z';
const SIT = `<path d="M-19 0c-6-1-6-9 1-12 2-1 3-2 3-4-3-11-1-21 7-25l8-2c6 1 10 6 11 13l1 13c8-2 17 3 20 11 1 4-1 6-5 6z"/><path d="${HEAD}"/>`;
const ARM_CUP = '<path class="limb" d="M-1-36L7-22 20-27"/><path d="M18-33h8l-1 6q-3 3-6 0z"/>';
const BUN = '<path d="M-6-52c-2-8 4-11 9-10 4 1 5 3 5 5-5-1-7 1-8 6z"/><circle cx="-5.5" cy="-61" r="4"/>';
const HAT = '<path d="M-13-54c6-2 9-1 10-2 0-6 1-10 6-10s6 4 6 10c2 1 4 0 8 3-10 3-20 2-30-1z"/>';
const CAP = '<path d="M-6.5-52c-1-7 3-10.5 7.5-10.5S8-60 8-55l7 1.5v1.5z"/>';

export function teahouse() {
  const [cx, top, eave, base] = [160, 74, 190, 352];
  // The roof hangs from its pole in curves, with a seam between panels.
  const edge = [16, 52, 94, 138, 182, 226, 268, 304];
  const y = (x) => eave - 6 * (1 - Math.abs(x - cx) / 144);
  const seam = (x) => `Q${n1(cx + (x - cx) * 0.3)} ${n1(top + 74)} ${x} ${n1(y(x))}`;
  const back = (x) => `Q${n1(cx + (x - cx) * 0.3)} ${n1(top + 74)} ${cx} ${top}`;
  let roof = '';
  let valance = '';
  for (let i = 0; i < edge.length - 1; i++) {
    const [a, b] = [edge[i], edge[i + 1]];
    roof += `<path class="cv${i % 2 ? 'b' : 'a'}" d="M${cx} ${top}${seam(a)}L${b} ${n1(y(b))}${back(b)}z"/>`;
    const w = (b - a) / 3;
    let d = `M${a} ${n1(y(a))}v11`;
    for (let k = 0; k < 3; k++) d += `q${n1(w / 2)} 9 ${n1(w)} ${n1((y(b) - y(a)) / 3)}`;
    valance += `<path class="cv${i % 2 ? 'd' : 'c'}" d="${d}V${n1(y(b))}z"/>`;
  }
  // Small bulbs along the eaves.
  let bulbs = '<path class="bulbs" d="';
  for (let x = 22; x <= 300; x += 13.9) bulbs += `M${n1(x)} ${n1(y(x) + 3)}h0`;
  bulbs += '"/>';
  // The silks: long swags from the centre pole to the walls.
  const silks = ['s-red', 's-gold', 's-pink', 's-olive', 's-red', 's-gold'];
  const swags = [-1, 1].map((side) => silks.map((c, i) => {
    const x = cx + side * (128 - i * 6);
    const [y0, y1] = [188 + i * 7, 190 + i * 13];
    return `<path class="${c}" d="M${cx} ${y0 - 14}Q${n1(cx + side * 60)} ${y1 + 22} ${x} ${y1 - 8}v15Q${n1(cx + side * 62)} ${y1 + 40} ${cx} ${y0}z"/><path class="fold" d="M${cx} ${y0 - 6}Q${n1(cx + side * 60)} ${y1 + 30} ${x} ${y1}"/>`;
  }).reverse().join('')).join('');
  const hanging = (x, h, w, c) => `<path class="${c}" d="M${x} 232h${w}v${h}h-${w}z"/>`;
  const lamp = (x, yy, r) => `<path class="cord" d="M${x} 200V${yy - r}"/><circle cx="${x}" cy="${yy}" r="${r * 3.4}" fill="url(#cs-glow)"/><circle class="lamp" cx="${x}" cy="${yy}" r="${r}"/>`;
  const cushion = (x, yy, w, c) => `<path class="${c}" d="M${x - w} ${yy}q-4-10 6-11h${w * 2 - 12}q10 1 6 11-${w} 5-${w * 2} 0z"/>`;
  return `<path class="spill" fill="url(#cs-spill)" d="M44 ${base}H276L352 452H-44z"/>
<path class="guy" d="M18 188L-22 356M302 188L342 356"/><path class="stake" d="M-24 350l3 10M344 350l-3 10"/>
<path class="in" d="M30 184H290V${base}H30z"/>
${hanging(64, 66, 46, 't1')}${hanging(136, 66, 48, 't2')}${hanging(210, 66, 46, 't3')}
<circle class="t-line" cx="160" cy="264" r="17"/><path class="t-line" d="M160 278v-14m0 0l-9-8m9 8l9-8m-9 8v-14M72 282q7-10 15 0t15 0M72 289q7-10 15 0t15 0M233 282v-12m-9 12l-6-9m24 9l6-9m-28 13h27"/><circle class="t-sun" cx="87" cy="258" r="9"/>
<rect x="30" y="184" width="260" height="${base - 184}" fill="url(#cs-inner)"/>
<path class="floor" d="M30 316H290V${base + 4}H30z"/>
<path class="rug" d="M62 322H258L286 ${base + 6}H34z"/><path class="rug-b" d="M69 326H251L273 ${base + 1}H47z"/><path class="rug-c" d="M80 338l8-6 8 6-8 6zM224 338l8-6 8 6-8 6zM104 338l6-4 6 4-6 4zM204 338l6-4 6 4-6 4z"/>
${swags}
<path class="pole" d="M157.5 ${top}h5v246h-5z"/>
${lamp(96, 236, 5.5)}${lamp(224, 240, 5.5)}${lamp(130, 226, 4)}${lamp(194, 224, 4)}
<circle cx="160" cy="312" r="74" fill="url(#cs-glow)"/>
${put(130, 322, 0.86, false, lit('<path d="M-22 0c-6-2-5-9 2-12l7-3c-3-11-2-19 4-22l6-2.5h6l6 2.5c6 3 7 11 4 22l7 3c7 3 8 10 2 12z"/><path d="M-3-37h6v-8h-6z"/><ellipse cy="-50" rx="6" ry="7.5"/><path d="M-7-49c-1-13 15-13 14 0 2 6 4 9 3 14-3 1-5 0-6-2l1-13c-3-1-6-2-7-4-1 2-2 3-3 4l1 13c-1 2-3 3-6 2-1-5 1-8 3-14z"/>', 0, 1.2, 'p1'))}
${cushion(84, 346, 25, 's-olive')}${put(84, 342, 1, false, lit(SIT + BUN + ARM_CUP, -1.4, 0.4, 'p2'))}
${cushion(240, 346, 25, 's-pink')}${put(240, 342, 1.02, true, lit(SIT + HAT + '<path class="limb" d="M-1-36L8-25 22-33"/>', -1.4, 0.4, 'p3'))}
<path class="table" d="M124 328h74l5 6h-84zM128 334h5v13h-5zM189 334h5v13h-5z"/>
<path class="pot" d="M147 328c-7-4-7-15 2-18h14c9 3 9 14 2 18zM152 309q4-5 8 0zM167 322l9-9 3 2-10 13z"/><path class="pot-h" d="M146 313c-8-1-8 11 0 11"/><circle class="pot" cx="156" cy="305.5" r="1.8"/>
<path class="cup" d="M129 322h9l-1.5 5q-3 2-6 0zM184 322h9l-1.5 5q-3 2-6 0z"/>
<path class="steam" d="M178 308c-6-8 6-12 0-22M184 304c-4-6 4-9 0-16"/>
<path class="wall-a" d="M18 188H58Q54 250 38 296T34 ${base + 2}H14z"/><path class="wall-b" d="M302 188H262Q266 250 282 296T286 ${base + 2}H306z"/>
<path class="fold-d" d="M28 194Q30 260 23 350M42 194Q42 246 30 300M292 194Q290 260 297 350M278 194Q278 246 290 300"/>
<path class="tie" d="M33 296l9 3M287 296l-9 3"/>
${roof}<path fill="url(#cs-roof)" d="M${cx} ${top}${seam(16)}L304 ${n1(y(304))}${back(304)}z"/>
<path class="guy" d="M${cx} ${top}${seam(94)}M${cx} ${top}${seam(226)}"/>
${valance}
${bulbs}
<path class="mast" d="M158.5 ${top + 2}V40h3v${top - 38}z"/><path class="flag-a" d="M161 42c14-6 20 6 34 0 6-2 10-2 14-1-7 4-9 7-16 10-13 5-19-4-32 1z"/>`;
}

// The Teahouse's sign, with the ensō.
const sign = () => `<path class="wd" d="M320 254h7v104h-7zM395 254h7v104h-7z"/><path class="wd-s" d="M325 254h2v104h-2zM400 254h2v104h-2z"/>
<path class="board" d="M313 264h96v56h-96z"/><path class="board-e" d="M316 267h90v50h-90z"/><text class="board-t" x="320" y="289">Full Circle</text><text class="board-t" x="320" y="302">Teahouse</text><path class="enso-b" d="M391 281a11 11 0 1 0 7 5"/>
<path class="cord" d="M361 264v-9"/><circle cx="361" cy="258" r="22" fill="url(#cs-glow)"/><circle class="lamp" cx="361" cy="258" r="3.5"/>`;

function shower() {
  let slats = '';
  for (let y = 276; y < 346; y += 8.6) slats += `<path class="sl${Math.round(y / 8.6) % 3}" d="M446 ${n1(y)}h90v7.2h-90z"/>`;
  return `<path class="spill" fill="url(#cs-spill2)" d="M436 356H546L590 430H392z"/>
<path class="wd-d" d="M456 204h6v146h-6zM520 204h6v146h-6z"/>
<path class="glass" d="M446 206h90v72h-90z"/><rect x="446" y="200" width="90" height="80" fill="url(#cs-shower)"/>
<path class="pipe" d="M526 278v-64q0-6-6-6h-14v6"/><path class="pipe-f" d="M497 215h18l3 5h-24z"/>
<path class="drops" d="M499 224v6M506 226v7M513 224v6M497 236v6M504 239v6M511 236v7M516 240v5M499 250v5M508 251v6"/>
${put(492, 292, 1, false, lit('<path d="M-20 0c0-16 6-22 15-24h9c10 2 16 8 16 24z"/><path d="M-4.5-22l-1-7c-5-5-4-15 3-17 8-2 13 4 12 11-1 5-3 7-5 8l.5 5z"/><path class="limb" d="M-14-17L-22-33-6-41M14-17L22-32 8-42"/>', -0.9, 1, 'p1'))}
${slats}<path class="sl-sh" d="M446 276h12v70h-12z"/>
<path class="wd" d="M438 192h9v164h-9zM535 192h9v164h-9z"/><path class="wd-s" d="M444.5 192h2.5v164h-2.5zM541.5 192h2.5v164h-2.5z"/>
<path class="wd" d="M428 190h126v9H428z"/><path class="wd-s" d="M428 196.5h126v2.5H428z"/>
<path class="wd" d="M447 222l24-23h8l-32 31zM535 222l-24-23h-8l32 31z"/>
<path class="wd" d="M424 350h134v7H424z"/><path class="wd-s" d="M424 357h134v5H424z"/><path class="slot" d="M440 350v7M456 350v7M472 350v7M488 350v7M504 350v7M520 350v7M536 350v7"/>
<path class="bolt" d="M442 203h0M539 203h0M442 346h0M539 346h0"/>
<path class="s-pink" d="M508 273h20v44q-10 4-20 0z"/><path class="towel" d="M508 305q10 4 20 0M508 311q10 4 20 0M515 274v40"/>
<path class="boot" d="M562 346h9v13q9 0 10 7h-19zM575 342h9v14q9 0 10 8h-19z"/><path class="boot-t" d="M562 346h9v3h-9zM575 342h9v3h-9z"/>`;
}

function solar() {
  // One panel, leaning back and turned a little, with the sky caught in it.
  const panel = (x, y, s) => {
    const at = (u, v) => [x + (u * 62 + v * 15) * s, y - (v * 66 + u * 5) * s];
    const pt = (u, v) => at(u, v).map(n1).join(' ');
    const quad = (a, b, c, d) => `M${pt(a, b)}L${pt(c, b)}L${pt(c, d)}L${pt(a, d)}z`;
    let cells = '';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) cells += quad(0.05 + i * 0.228, 0.035 + j * 0.157, 0.05 + i * 0.228 + 0.212, 0.035 + j * 0.157 + 0.143);
    const [bx, by] = at(0.5, 0.62);
    return `<path class="pshadow" d="M${n1(x - 6 * s)} ${y + 17 * s}l${70 * s} ${-5 * s} ${34 * s} ${4 * s} ${-72 * s} ${7 * s}z"/>
<path class="leg-b" d="M${n1(bx + 8 * s)} ${n1(by)}L${n1(bx + 34 * s)} ${n1(y + 14 * s)}"/><path class="leg" d="M${pt(0.12, 0)}V${n1(y + 17 * s)}M${pt(0.88, 0)}V${n1(y + 13 * s)}"/>
<path class="frame" d="${quad(-0.02, -0.02, 1.02, 1.02)}"/><path class="cell" d="${cells}"/>
<path fill="url(#cs-sheen)" d="${quad(0, 0, 1, 1)}"/><path class="glint" d="M${pt(0.12, 1)}L${pt(0.42, 1)}L${pt(0.2, 0)}L${pt(0, 0)}L${pt(0, 0.44)}z"/><path class="edge" d="M${pt(-0.02, 1.02)}L${pt(1.02, 1.02)}"/>`;
  };
  const STAND = '<path d="M-10-48c-1 16-2 30-3 41l-2 7h14l-1-6c2-10 3-20 4-28 2 9 4 18 5 28l-1 6h14l-6-6c0-14 0-28-2-42z"/><path d="M-11-76c4-5 17-6 21 0 3 9 3 21 4 32-8 3-20 3-27 0 0-11-1-23 2-32z"/><path class="limb" d="M7-72L15-56 30-64M-7-72l-5 15 3 15"/><path d="M-4-78v-8h8v8z"/><path d="M-6-89c0-12 13-12 14-1l1.5 3-2 .5c0 4-2 5-6 5-4 0-6.5-2-7.5-7.5z"/><path d="M-16-92c5-1 8-2 9-3 0-7 2-10 8-10s7 4 8 10c2 1 5 1 9 4-10 4-23 3-34-1z"/>';
  return `<path class="cable" d="M700 372C600 398 440 372 330 376S250 366 250 358"/><path class="power" d="M700 372C600 398 440 372 330 376S250 366 250 358"/>
${panel(770, 334, 0.86)}${panel(706, 338, 0.9)}${panel(640, 342, 0.94)}
${put(618, 358, 1, false, `<path class="p-sh" d="M-14 2l-40 14 44 0 28-14z"/>${lit(STAND, -1.2, 0.6, 'p2')}<path class="scarf" d="M-6-84q7 4 13-1l3 6q-8 6-17 1z"/>`)}
<g transform="translate(104 10)"><path class="box-sh" d="M596 372l50 4 20-6-14-6z"/><path class="box" d="M598 340h42v30h-42z"/><path class="box-t" d="M598 340l8-7h42l-8 7z"/><path class="box-r" d="M640 340l8-7v29l-8 8z"/>
<path class="bolt-i" d="M620 344l-8 12h6l-2 10 9-13h-6z"/><circle class="led" cx="633" cy="346" r="1.7"/><path class="cable" d="M640 362q16 6 22-6"/></g>`;
}

export const DEFS = `<defs>
<linearGradient id="cs-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-420" x2="0" y2="${HORIZON}"><stop offset="0" class="g-sky1"/><stop offset=".42" class="g-sky2"/><stop offset=".72" class="g-sky3"/><stop offset=".9" class="g-sky4"/><stop offset="1" class="g-sky5"/></linearGradient>
<linearGradient id="cs-ground" gradientUnits="userSpaceOnUse" x1="0" y1="${HORIZON}" x2="0" y2="470"><stop offset="0" class="g-gr1"/><stop offset=".45" class="g-gr2"/><stop offset="1" class="g-gr3"/></linearGradient>
<linearGradient id="cs-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="g-hz0"/><stop offset="1" class="g-hz1"/></linearGradient>
<radialGradient id="cs-after"><stop offset="0" class="g-af1"/><stop offset="1" class="g-af0"/></radialGradient>
<radialGradient id="cs-glow"><stop offset="0" class="g-gl1"/><stop offset="1" class="g-gl0"/></radialGradient>
<radialGradient id="cs-inner" gradientUnits="userSpaceOnUse" cx="160" cy="306" r="150"><stop offset="0" class="g-in1"/><stop offset="1" class="g-in0"/></radialGradient>
<radialGradient id="cs-roof" gradientUnits="userSpaceOnUse" cx="160" cy="214" r="136"><stop offset="0" class="g-rf1"/><stop offset="1" class="g-rf0"/></radialGradient>
<linearGradient id="cs-shower" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="g-sh1"/><stop offset="1" class="g-sh2"/></linearGradient>
<linearGradient id="cs-spill" gradientUnits="userSpaceOnUse" x1="0" y1="350" x2="0" y2="446"><stop offset="0" class="g-sp1"/><stop offset="1" class="g-gl0"/></linearGradient>
<linearGradient id="cs-spill2" gradientUnits="userSpaceOnUse" x1="0" y1="356" x2="0" y2="424"><stop offset="0" class="g-sp2"/><stop offset="1" class="g-gl0"/></linearGradient>
<linearGradient id="cs-sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="g-ss1"/><stop offset=".55" class="g-ss2"/><stop offset="1" class="g-ss3"/></linearGradient>
</defs>`;

// The string of lanterns. `lit` are glowing, the next one waits with a faint
// light, and `marks` puts an amount under a lantern.
const PAPER = ['gold', 'red', 'olive', 'pink'];
function lantern(k, x, y, { count, lit: on, marks }, r = 19) {
  const last = k === count - 1;
  const state = k < on ? 'is-lit' : k === on ? 'is-next' : 'is-out';
  const ribs = [-0.62, -0.24, 0.14, 0.52].map((t) => { const w = r * Math.sqrt(1 - t * t); return `M${n1(x - w)} ${n1(y + r * 0.86 * t)}q${n1(w)} ${n1(r * 0.2)} ${n1(w * 2)} 0`; }).join('');
  const mark = marks[k + 1];
  return `<g class="ln ${state} ln-${PAPER[k % PAPER.length]} ln-d${k}" data-ln="${k}"><circle class="halo" cx="${n1(x)}" cy="${n1(y)}" r="${n1(r * 2.5)}" fill="url(#cs-glow)"/><path class="string" d="M${n1(x)} ${n1(y - r - 10)}v10"/><ellipse class="paper" cx="${n1(x)}" cy="${n1(y)}" rx="${r}" ry="${n1(r * 0.88)}"/><ellipse class="heart" cx="${n1(x)}" cy="${n1(y + 2)}" rx="${n1(r * 0.6)}" ry="${n1(r * 0.52)}"/><path class="rib" d="${ribs}"/><path class="cap" d="M${n1(x - 6)} ${n1(y - r * 0.88 - 2)}h12v4h-12zM${n1(x - 6)} ${n1(y + r * 0.88 - 2)}h12v4h-12z"/>${mark ? `<path class="tag-l" d="M${n1(x)} ${n1(y + r + 1)}v9"/><text class="mark" x="${n1(last ? x + r : x)}" y="${n1(y + r + 25)}" text-anchor="${last ? 'end' : 'middle'}">${mark}</text>` : ''}</g>`;
}

function string(from, count, [x0, x1], top, sag, progress, r) {
  const mid = (x0 + x1) / 2;
  let out = `<path class="string" d="M${x0} ${top}Q${mid} ${top + sag * 2} ${x1} ${top}"/>`;
  // The string itself glows as far as the last lit lantern: one dash of a
  // 100-long line, so site.js can lengthen it when the total comes in.
  const on = Math.max(0, Math.min(progress.lit - from, count));
  out += `<path class="string-lit" pathLength="100" stroke-dasharray="${n1(on === count ? 100 : Math.max(0, on - 0.5) * 100 / count)} 200" data-from="${from}" data-count="${count}" d="M${x0} ${top}Q${mid} ${top + sag * 2} ${x1} ${top}"/>`;
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    out += lantern(from + i, x0 + (x1 - x0) * t, top + sag * 4 * t * (1 - t) + (r || 19) + 10, progress, r);
  }
  return out;
}

const ALT = 'Drawing: camp in the last light of the day. Three people drink tea in the glowing Teahouse, someone washes off the dust in a sturdy timber shower, and a camper in a wide hat sets up solar panels. Far off, timber spires glow and two people ride by on lit-up bikes.';

/** Camp, with the lanterns strung over it. `progress`: { count, lit, marks }. */
export function campScene(progress) {
  const half = Math.ceil(progress.count / 2);
  const posts = [6, 420, 834].map((x) => `<path class="wd" d="M${x - 3} -58h6v414h-6z"/><path class="wd-s" d="M${x + 1} -58h2v414h-2z"/>`).join('');
  return html`<svg class="scene" viewBox="0 -70 840 476" role="img" aria-label="${ALT}">${raw(`${DEFS}${backdrop()}<g class="wide">${posts}</g>${teahouse()}${sign()}${shower()}${solar()}<g class="wide">${string(0, half, [6, 420], -54, 17, progress)}${string(half, progress.count - half, [420, 834], -54, 17, progress)}</g>`)}</svg>`;
}

/** The same lanterns in two rows, for phones, where the drawing is small. */
export function lanternRows(progress) {
  const half = Math.ceil(progress.count / 2);
  return html`<svg class="ln-rows" viewBox="0 0 390 190" aria-hidden="true" focusable="false">${raw(string(0, half, [0, 390], 2, 9, progress, 20) + string(half, progress.count - half, [0, 390], 88, 9, progress, 20))}</svg>`;
}

/** The Teahouse on its own, for the home page's donate card. */
export function teahouseScene() {
  return html`<svg class="scene" viewBox="-20 20 360 330" role="img" aria-label="Drawing: three people drink tea in the glowing Teahouse at dusk, under bright silks.">${raw(DEFS + backdrop(false) + teahouse())}</svg>`;
}
