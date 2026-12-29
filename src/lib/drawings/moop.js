// MOOP on the playa: a watermelon that burst, a bottle cap, a cigarette butt
// and one sequin, seen from a few inches off the ground, with people picking up
// behind. Placed with { "type": "drawing", "name": "moop" }.
//
// The melon is worked out as a solid, so its stripes run pole to pole and the
// two halves would fit back together. Proportions are from photos of real
// ones: a melon broken in half, a 21-tooth crown cap, an 8 mm cup sequin.

import { DEFS, HORIZON, backdrop, grain, n1 } from '../camp-scene.js';

function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const RAD = Math.PI / 180;
const line = (pts) => `M${pts.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}`;
const shape = (pts) => `${line(pts)}z`;

// A closed line that bends softly through its points.
const soft = (pts) => pts.map((p, i) => {
  const q = pts[(i + 1) % pts.length];
  const m = `${n1((p[0] + q[0]) / 2)} ${n1((p[1] + q[1]) / 2)}`;
  return i ? `Q${n1(p[0])} ${n1(p[1])} ${m}` : `M${m}`;
}).join('') + `Q${n1(pts[0][0])} ${n1(pts[0][1])} ${n1((pts[0][0] + pts[1][0]) / 2)} ${n1((pts[0][1] + pts[1][1]) / 2)}z`;

// The outline of everything drawn by `lines`, seen from a point inside it: in
// each direction, how far out the furthest line is.
function outline(lines, [cx, cy]) {
  const out = [];
  for (let a = 0; a < 360; a += 3) {
    const [dx, dy] = [Math.cos(a * RAD), Math.sin(a * RAD)];
    let far = 0;
    for (const pts of lines) {
      for (let i = 1; i < pts.length; i++) {
        const [ax, ay, bx, by] = [pts[i - 1][0] - cx, pts[i - 1][1] - cy, pts[i][0] - cx, pts[i][1] - cy];
        const [sa, sb] = [dx * ay - dy * ax, dx * by - dy * bx];
        if (sa * sb > 0 || sa === sb) continue;
        const k = sa / (sa - sb);
        far = Math.max(far, dx * (ax + (bx - ax) * k) + dy * (ay + (by - ay) * k));
      }
    }
    out.push([cx + dx * far, cy + dy * far]);
  }
  return out;
}

/**
 * Half a melon. `turn` and `lift` say where its closed end points: turn 0 is to
 * the right, 90 away from us; lift is degrees up from the ground. `cut` is how
 * far the skin reaches from that end, in degrees (90 is exactly half).
 */
function half({ id, x, y, r, long, turn, lift, cut, seed }) {
  const rnd = seeded(seed);
  const [ct, st, cl, sl] = [Math.cos(turn * RAD), Math.sin(turn * RAD), Math.cos(lift * RAD), Math.sin(lift * RAD)];
  const A = [ct * cl, sl, st * cl];
  const B = [-st, 0, ct];
  const C = [-ct * sl, cl, -st * sl];
  const pitch = 10 * RAD;
  // x to the right, y up, z away from us, seen from slightly above.
  const see = ([a, b, c]) => {
    const p = [0, 1, 2].map((i) => a * A[i] + b * B[i] + c * C[i]);
    return [x + p[0], y - p[1] * Math.cos(pitch) - p[2] * Math.sin(pitch), p[1] * -Math.sin(pitch) + p[2] * Math.cos(pitch)];
  };
  const skin = (t, f) => see([long * Math.cos(t * RAD), r * Math.sin(t * RAD) * Math.cos(f * RAD), r * Math.sin(t * RAD) * Math.sin(f * RAD)]);
  const faces = (t, f) => {
    const n = [Math.cos(t * RAD) / long, Math.sin(t * RAD) * Math.cos(f * RAD) / r, Math.sin(t * RAD) * Math.sin(f * RAD) / r];
    const o = see([0, 0, 0]);
    return see(n)[2] - o[2] < 0;
  };
  // The broken edge: long tears with small teeth.
  const STEP = 5;
  const phase = [rnd() * 360, rnd() * 360];
  const tear = Array.from({ length: 360 / STEP }, (_, i) => cut + 5 * Math.sin((i * STEP * 2 + phase[0]) * RAD) + 3 * Math.sin((i * STEP * 7 + phase[1]) * RAD) + (rnd() - 0.5) * 3.4);
  const edge = (f) => tear[Math.round((((f % 360) + 360) % 360) / STEP) % tear.length];

  const net = [];
  const rim = [];
  for (let f = 0; f <= 360; f += STEP) {
    rim.push(skin(edge(f), f));
    net.push([...Array.from({ length: 13 }, (_, i) => skin((edge(f) * i) / 12, f))]);
  }
  for (let t = 10; t < cut - 8; t += 10) net.push(Array.from({ length: 73 }, (_, i) => skin(t, i * 5)));
  net.push(rim);
  const middle = [0, 1].map((i) => rim.reduce((sum, p) => sum + p[i], 0) / rim.length);
  const around = outline(net, middle);
  const body = shape(around);
  const base = Math.max(...around.map((p) => p[1]));

  // Stripes, pole to pole, with ragged sides.
  let stripes = '';
  let veins = '';
  const COUNT = 11;
  for (let k = 0; k < COUNT; k++) {
    const mid = (k * 360) / COUNT + (rnd() - 0.5) * 6;
    const left = [];
    const right = [];
    const thin = [];
    for (let t = 5; t < cut + 14; t += 3.5) {
      const wide = 5.2 + 2.2 * Math.sin(t * 0.21 + k) + rnd() * 5;
      const wide2 = 5.2 + 2.2 * Math.sin(t * 0.26 + k * 2) + rnd() * 5;
      if (t > edge(mid) || !faces(t, mid - wide * 0.6) || !faces(t, mid + wide2 * 0.6)) continue;
      left.push(skin(t, mid - wide));
      right.push(skin(t, mid + wide2));
      if (faces(t, mid + 16)) thin.push(skin(t, mid + 16.5 + (rnd() - 0.5) * 6));
    }
    if (left.length > 2) stripes += shape([...left, ...right.reverse()]);
    if (thin.length > 2) veins += line(thin);
  }

  // The inside, as rings of the same torn edge: skin, rind, pith and flesh.
  // `s` is how far out from the middle, `sink` how deep below the break.
  const inside = (s, f, sink = 0) => {
    const t = edge(f);
    return see([long * Math.cos(t * RAD) * s + sink, r * Math.sin(t * RAD) * Math.cos(f * RAD) * s, r * Math.sin(t * RAD) * Math.sin(f * RAD) * s]);
  };
  const ring = (s, rough = 0) => {
    const pts = [];
    for (let f = 0; f < 360; f += STEP) pts.push(inside(s - rnd() * rough, f));
    return soft(pts);
  };
  // Flesh breaks in lumps: each has a lit top and a dark crevice under it.
  let dark = '';
  let light = '';
  for (let i = 0; i < 46; i++) {
    const f = rnd() * 360;
    const s = 0.12 + rnd() * 0.62;
    const w = (7 + rnd() * 13) / Math.max(s, 0.3) * 0.6;
    const d = 0.05 + rnd() * 0.07;
    const lump = (o, u) => shape([inside(s + o, f - w), inside(s + o + d * u, f - w * 0.3), inside(s + o + d * 0.7 * u, f + w * 0.35), inside(s + o, f + w), inside(s + o - d * 0.35, f + w * 0.2), inside(s + o - d * 0.2, f - w * 0.45)]);
    if (i % 5 < 3) dark += lump(0, 1); else light += lump(0, 0.7);
  }
  let heart = [];
  for (let f = 0; f < 360; f += 15) heart.push(inside(0.17 + rnd() * 0.15 + 0.1 * Math.abs(Math.cos(f * RAD)), f));
  heart = shape(heart);
  // Seeds sit in a ring, in pairs, pointing at the middle.
  let seeds = '';
  let shine = '';
  for (let f = 6; f < 360; f += 12 + rnd() * 10) {
    const s = 0.52 + rnd() * 0.2;
    const [tip, tail, a, b, c] = [inside(s - 0.055, f), inside(s + 0.05, f), inside(s + 0.02, f - 3.4), inside(s + 0.02, f + 3.4), inside(s + 0.012, f - 1)];
    seeds += `M${n1(tip[0])} ${n1(tip[1])}Q${n1(a[0])} ${n1(a[1])} ${n1(tail[0])} ${n1(tail[1])}Q${n1(b[0])} ${n1(b[1])} ${n1(tip[0])} ${n1(tip[1])}z`;
    shine += `M${n1(c[0])} ${n1(c[1])}h0`;
  }
  const lit = [];
  for (let f = 0; f < 360; f += STEP) lit.push(inside(0.985, f));
  const top = lit.map((p, i) => [p, i]).filter(([p]) => p[1] < y - r * 0.35).sort((a, b) => a[0][0] - b[0][0]).map(([p]) => p);

  return {
    body,
    base,
    draw: `<clipPath id="${id}"><path d="${body}"/></clipPath>
<path class="mp-skin" d="${body}"/><g clip-path="url(#${id})"><path class="mp-vein" d="${veins}"/><path class="mp-stripe" d="${stripes}"/><path class="mp-shade" fill-rule="evenodd" d="M${x - 300} ${y - 300}h600v600h-600z${body}" transform="translate(-5 -17)"/><path class="mp-sheen" d="${body}" transform="translate(1.6 1.8)"/></g>
<path class="mp-skin-d" d="${ring(1)}"/><path class="mp-rind" d="${ring(0.975)}"/><path class="mp-pith" d="${ring(0.945)}"/><path class="mp-pink" d="${ring(0.895, 0.02)}"/><path class="mp-red" d="${ring(0.85, 0.05)}"/>
<path class="mp-red-d" d="${dark}"/><path class="mp-red-l" d="${light}"/><path class="mp-heart" d="${heart}"/><path class="mp-seed" d="${seeds}"/><path class="mp-dot" d="${shine}"/>
<path class="mp-edge" d="${line(top)}"/>`
  };
}

// A splinter of rind, flesh up: the skin below, then rind, pith and flesh.
const shard = (x, y, k, flip, turn = 0) => `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k}) rotate(${turn})">
<path class="mp-skin-d" d="M-31-5Q-16 9 6 8 24 6 33-7L30-10-29-8z"/><path class="mp-skin" d="M-22 1l5 4 7-4zM-3 3l3 5 9-1 2-5zM19 0l3 4 6-6z"/>
<path class="mp-rind" d="M-31-5Q-14 5 7 4 23 2 33-7L27-12-26-10z"/><path class="mp-pith" d="M-30-6Q-14 3 7 2 22 0 32-8L24-13-24-11z"/>
<path class="mp-pink" d="M-28-7Q-14 0 6-1 20-3 28-9L20-16-20-14z"/><path class="mp-red" d="M-26-8Q-13-2 6-3 18-5 26-10L19-17 12-16 7-23-1-20-6-25-12-18-19-17z"/>
<path class="mp-red-d" d="M-26-8Q-13-2 6-3 18-5 26-10L15-9 9-12 1-8-6-12-13-8z"/><path class="mp-red-l" d="M-6-25l5 5-3 5-7-3zM7-23l5 7-5 3-4-5z"/>
<path class="mp-seed" d="M-14-13q-3 1-4 4 4 0 4-4zM11-11q3 0 5 3-5 1-5-3z"/></g>`;

// A lump of flesh on its own.
const lump = (x, y, k, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})"><path class="gd-contact" d="M-12 1q12-5 26 0-12 5-26 0z"/><path class="mp-red" d="M-11 0l-1-7 6-6 7 1 6-3 5 7-1 8z"/><path class="mp-red-d" d="M-11 0l3-4 7 1 5-3 7 1-0 5z"/><path class="mp-red-l" d="M-12-7l6-6 7 1-3 4z"/></g>`;

function melon() {
  const big = half({ id: 'mp-a', x: 338, y: 274, r: 77, long: 92, turn: 122, lift: 14, cut: 88, seed: 91 });
  const small = half({ id: 'mp-b', x: 508, y: 299, r: 68, long: 84, turn: -52, lift: -34, cut: 82, seed: 313 });
  const cast = ({ body, base }) => `<g class="gd-cast" transform="translate(0 ${n1(base - 4)}) skewX(24) scale(1 -.3) translate(0 -${n1(base - 4)})"><path class="solid" d="${body}"/></g>`;
  // Seeds that flew out when it hit the ground.
  const rnd = seeded(57);
  let flown = '';
  for (let i = 0; i < 22; i++) {
    const a = (12 + rnd() * 156) * RAD;
    const d = 1 + rnd() * 0.7;
    const [sx, sy, w] = [415 + Math.cos(a) * 170 * d, 360 + Math.sin(a) * 24 * d, 4.6 + rnd() * 1.6];
    const s = rnd() < 0.5 ? 1 : -1;
    flown += `M${n1(sx)} ${n1(sy)}q${n1(w * 0.5 * s)} ${n1(-w * 0.42)} ${n1(w * s)} ${n1(-w * 0.1)}q${n1(w * 0.2 * s)} ${n1(w * 0.45)} ${n1(-w * 0.35 * s)} ${n1(w * 0.42)}q${n1(-w * 0.4 * s)} 0 ${n1(-w * 0.65 * s)} ${n1(-w * 0.32)}z`;
  }
  return `<path class="mp-wet" d="M258 350c10-12 60-15 104-14s76 2 118 6 96 12 98 25-30 15-60 14-40-10-76-10-28 9-62 8-32-9-62-10-52-2-60-19z"/><path class="mp-wet-2" d="M286 349c14-8 52-9 90-7s62 6 98 10 72 8 70 14-40 6-70 3-38-8-72-8-34 4-62 1-58-6-54-13z"/>
<path class="mp-gloss" d="M392 356q18-1 34 2M446 361q10 0 20 2M352 360q9 1 17 1"/>
${cast(big)}${cast(small)}<path class="gd-contact" d="M272 ${n1(big.base - 3)}q66-13 132 0-66 13-132 0zM470 ${n1(small.base - 4)}q46-12 92 0-46 12-92 0z"/>
<path class="mp-seed" d="${flown}"/>
${big.draw}${small.draw}
${shard(244, 357, 0.86, false, -4)}${shard(414, 373, 0.74, true, 3)}${lump(438, 352, 0.95, true)}${lump(318, 377, 0.8, false)}${lump(604, 372, 0.62, false)}`;
}

// A crown cap the way it lands after the opener: teeth down, one side bent up.
function cap(x, y, k) {
  const [rx, ry] = [44, 11.5];
  const TEETH = 21;
  // The opener lifts the skirt on the right-hand side and creases the top.
  const bend = (a) => 7 * Math.max(0, Math.cos((a + 6) * RAD)) ** 3;
  const on = (a, out, down) => [Math.cos(a * RAD) * rx * out, Math.sin(a * RAD) * ry * out + down - bend(a) * (down / 15)];
  const at = (...p) => on(...p).map(n1).join(' ');
  const loop = (out, down) => soft(Array.from({ length: 36 }, (_, i) => on(i * 10, out, down)));
  const teeth = Array.from({ length: TEETH * 2 }, (_, i) => on((i * 180) / TEETH + 4, i % 2 ? 1.07 : 1.23, i % 2 ? 12.4 : 16));
  // Between two teeth the metal folds in; each tooth is a rounded pleat.
  let folds = '';
  let pleats = '';
  for (let i = 0; i < TEETH; i++) {
    const a = (i * 360) / TEETH + 4;
    if (Math.sin((a + 6) * RAD) < 0.02) continue;
    const g = a + 180 / TEETH;
    folds += `M${at(g, 1.02, 4.6)}Q${at(g - 3.4, 1.05, 9)} ${at(g - 4.6, 1.12, 14)}L${at(g, 1.07, 12.4)}L${at(g + 4.6, 1.12, 14)}Q${at(g + 3.4, 1.05, 9)} ${at(g, 1.02, 4.6)}z`;
    if (Math.sin(a * RAD) > 0.1) pleats += `M${at(a - 1.5, 1.06, 7.5)}L${at(a - 1.5, 1.15, 12.6)}`;
  }
  const star = Array.from({ length: 10 }, (_, i) => { const a = (i * 36 - 90) * RAD; const s = i % 2 ? 0.22 : 0.5; return [Math.cos(a) * rx * s - 7, Math.sin(a) * ry * s + 0.2]; });
  return `<g transform="translate(${x} ${y}) scale(${k})"><path class="gd-cast-jug" d="M-50 15L48 12 76 27Q40 39-12 34-44 29-50 15z"/><ellipse class="gd-contact" cx="0" cy="17" rx="53" ry="12"/>
<path class="cp-a" d="${soft(teeth)}"/><path class="cp-lo" d="${loop(1.05, 11.5)}${loop(1.04, 5)}" fill-rule="evenodd"/><path class="cp-d" d="${folds}"/><path class="cp-hi" stroke-width="1.3" d="${pleats}"/>
<path class="cp-a" d="${loop(1.02, 2.4)}"/><ellipse class="cp-l" rx="${rx - 1}" ry="${ry - 0.4}"/><path class="cp-star" d="${shape(star)}"/>
<path class="cp-dent" d="M28-8.4Q15-1 25 9 28 8.8 30 8.2 21-1 28-8.4z"/><path class="cp-hi" stroke-width="1.2" d="M29.5-7.2Q23-1 31 7"/><path class="cp-hi" stroke-width="1.8" d="M-41-2Q-34-8.5-14-10.2"/>
<path class="cp-dust" d="M-33 5.2q10 3.4 23 3.8M-36 2.2h0M-4 7.4h0M-27 3.6h0"/></g>`;
}

// One sequin, standing in a crack: a six-sided cup with a hole in the middle.
// The crack joins two that the ground already has, and hides its lower edge.
function sequin(x, y, r) {
  const crack = [[-56.5, -5], [-34, -2.4], [-20, -2.6], [-r * 0.9, -0.4], [0, 0.8], [r, -0.2], [26, 1.6], [48, 1.8], [75, 4.5]];
  const pt = (a, s) => [Math.cos(a * RAD) * r * s, Math.sin(a * RAD) * r * s];
  const facets = Array.from({ length: 6 }, (_, i) => `<path class="sq-${[2, 1, 3, 4, 2, 5][i]}" d="M${pt(i * 60, 0.46).map(n1).join(' ')}L${pt(i * 60 + 60, 0.46).map(n1).join(' ')}L${pt(i * 60 + 60, 1).map(n1).join(' ')}A${r} ${r} 0 0 0 ${pt(i * 60, 1).map(n1).join(' ')}z"/>`).join('');
  const seams = Array.from({ length: 6 }, (_, i) => line([pt(i * 60, 0.46), pt(i * 60, 0.95)])).join('');
  const hex = shape(Array.from({ length: 6 }, (_, i) => pt(i * 60, 0.46)));
  const ray = (l, w) => `M0 ${n1(-l)}L${w} ${-w} ${n1(l * 0.8)} 0 ${w} ${w} 0 ${n1(l)} ${-w} ${w} ${n1(-l * 0.8)} 0 ${-w} ${-w}z`;
  const up = -r * 0.62;
  return `<clipPath id="mp-c"><path d="M-90-90H90V0L${[...crack].reverse().map((p) => p.map(n1).join(' ')).join('L')}L-90 0z"/></clipPath><g transform="translate(${x} ${y})">
<path class="gd-cast-jug" d="M${n1(-r * 0.76)} 1.5L${n1(r * 0.78)} 1.5Q${n1(r * 2)} ${n1(r * 0.5)} ${n1(r * 1.7)} ${n1(r * 0.8)} ${n1(r * 0.9)} ${n1(r * 1.05)} ${n1(-r * 0.76)} 1.5z"/>
<circle class="gd-night" cy="${n1(up)}" r="${n1(r * 2)}" fill="url(#cs-glow)" opacity=".6"/>
<g clip-path="url(#mp-c)"><g transform="translate(0 ${n1(up)}) rotate(-14) scale(.88 1)">${facets}<path class="sq-1" d="${hex}"/><path class="sq-3" d="${shape([pt(60, 0.46), pt(120, 0.46), pt(180, 0.46), pt(240, 0.46)])}"/><path class="sq-line" d="${seams}${hex}"/><circle class="sq-hole" r="${n1(r * 0.11)}"/><circle class="sq-rim" r="${r}"/></g></g>
<path class="mp-crack-l" transform="translate(0 1.9)" d="${line(crack)}"/><path class="mp-crack" d="${line(crack)}"/><path class="mp-crack-w" d="M${n1(-r * 1.1)} -.5Q0 -.2 ${n1(r * 1.2)} 0 0 3.4 ${n1(-r * 1.1)} -.5z"/>
<path class="sq-glint" transform="translate(${n1(r * 0.6)} ${n1(up - r * 0.62)}) rotate(8)" d="${ray(r * 0.95, 1.6)}"/></g>`;
}

// What is left of a cigarette, stubbed out: the cork-coloured filter with its
// end toward us, then a crumpled bit of white paper, burnt at the tip.
const butt = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">
<path class="gd-cast-jug" d="M-44 10L48 2 74 14Q30 26-20 23-40 20-44 10z"/><path class="gd-contact" d="M-52 13Q-44 9 0 6L52 1 50 7Q0 22-44 21-52 19-52 13z"/>
<g transform="rotate(-7)"><path class="cb-burn" d="M44-11L52-10Q57-8 54-5 59-3 56 1 58 5 53 7 50 11 45 11z"/><path class="cb-ash" d="M49-8l5 2-4 3zM52 0l4 2-5 3z"/>
<path class="cb-paper" d="M17-12.5L24-11 29-13 37-10.5 47-11.5 45-7 49-3 46 1 49 6 45 11.5 35 10 28 13 17 12.5z"/><path class="cb-fold" d="M25-11Q28-3 25 3M34-10.5Q30-2 36 9M42-10L39-3"/><path class="cb-char" d="M47-11.5L45-7 49-3 46 1 49 6 45 11.5 42 8 44 3 41-1 44-5 42-10z"/>
<path class="cb-cork" d="M-42-12.5H19Q23 0 19 12.5H-42z"/><path class="cb-speck" d="M-31-7h2M-22-3h3M-28 1h1M-14-8h2M-8 0h3M1-5h2M7 1h1M-18 4h2M-2-9h1M4-1h2M-11-4h1M-24-9h1"/>
<path class="cb-shade" d="M-42 4H20.5Q20.5 9 19 12.5H-42zM20.5 4H46L49 6 45 11.5 35 10 28 13 19 12.5Q20.5 9 20.5 4z"/><path class="cp-hi" stroke-width="1.6" d="M-34-9.5H10"/>
<ellipse class="cb-cork-l" cx="-42" rx="6.5" ry="12.5"/><ellipse class="cb-end" cx="-42.3" rx="5.2" ry="10.8"/><ellipse class="cb-tar" cx="-42" cy=".5" rx="4.4" ry="9.4"/></g>
<path class="cb-ash" d="M62 1l4-2 3 2-3 2zM71 4l2-1 2 1-2 1z"/></g>`;

// People walking the ground in a line, picking up what they find.
const sweeper = (x, y, k, flip, tone) => `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})"><path class="mp-far-sh" d="M-22 1H14L40 7H2z"/><path class="mp-limb ${tone}-l" stroke-width="5" d="M21-60L12-49 12-39"/><path class="mp-pail" d="M3-39H21L19-22H5z"/><path class="mp-pail-l" d="M4-39Q12-50 20-39"/>
<path class="mp-limb ${tone}-l" stroke-width="8" d="M-6-46L-14-24-20-3M-5-46L2-25 1-3"/><path class="mp-limb ${tone}-l" stroke-width="5" d="M-20-2h6M1-2h6"/>
<g class="${tone}"><path d="M-13-44Q-13-55-3-61L17-71Q26-72 28-66 29-60 24-57L4-41Q-10-36-13-44z"/><path d="M20-70L31-73 33-64 24-60z"/><circle cx="36" cy="-67" r="6.5"/><path d="M27-73Q33-82 42-75L50-68 45-68Q36-75 28-69z"/></g><path class="mp-limb ${tone}-l" stroke-width="5" d="M23-63L30-45 36-27"/><path class="mp-rimlight" d="M-11-52Q-7-59 0-63L16-71"/></g>`;

export const moop = {
  box: '60 66 636 402',
  alt: 'Drawing: four things that don’t belong on the playa, seen from close to the ground: a watermelon burst in two with its seeds scattered, a bent bottle cap, a cigarette butt, and one pink sequin glinting in a crack. Behind them, people from camp walk in a line, picking up what they find.',
  draw: () => `${DEFS}<g transform="translate(-250 ${n1(HORIZON * -0.25)}) scale(1.25)">${backdrop(false)}</g>
${sweeper(118, 258, 0.64, true, 'p2')}${sweeper(642, 262, 0.72, true, 'p2')}${sweeper(590, 256, 0.6, true, 'p3')}
${grain('gr-d', 8, 340, [40, HORIZON + 40, 720, 480], (u, v) => 0.3 + v * 0.6)}
${melon()}${cap(196, 412, 1.12)}${butt(352, 432, 0.92)}${sequin(533, 420.5, 16)}`
};
