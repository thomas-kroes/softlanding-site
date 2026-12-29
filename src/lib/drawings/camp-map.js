// Camp from above, for "Arriving and leaving": where to park first, where to
// check in, and where the car goes after that.
//
// The layout follows camp's own plans for 2025 and 2026: the street, a strip
// for signs, flags and visitors' bikes, the Teahouse on the left and the
// Palenque Norte tent on the right, tents and shade behind, a fire lane down
// each side, and a car park beside camp that opens onto one. Sizes are in
// feet, close to the plans. It is a typical year, not this year's map: fuel,
// generators, the storage trailer and names stay off it on purpose.
//
// Things are built in feet (x along the street, y back from it, z up) and
// projected, so everything stands on the ground at the same angle, in the
// same light, with its shadow falling the same way.

import { grain, n1 } from '../camp-scene.js';

const K = 2;
const P = (x, y, z = 0) => [100 + x * K, 385 - y * K * 0.766 - z * K * 0.8];
const pt = (p) => P(...p).map(n1).join(' ');
const line = (pts) => `M${pts.map(pt).join('L')}`;
const face = (cls, pts) => `<path class="${cls}" d="${line(pts)}z"/>`;
const lerp = (a, b, t) => a + (b - a) * t;

function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

// The outline round a set of points on the page.
function outline(points) {
  const g = [...new Set(points.map((p) => p.map(n1).join(' ')))].map((s) => s.split(' ').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const h = [];
    for (const p of list) {
      while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (p[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (p[0] - h.at(-2)[0]) <= 0) h.pop();
      h.push(p);
    }
    return h.slice(0, -1);
  };
  return `M${[...half(g), ...half([...g].reverse())].map((p) => p.join(' ')).join('L')}z`;
}

// A shadow: each point slides along the light to the ground.
const cast = (pts) => outline(pts.map(([x, y, z]) => P(x + z * 0.8, y - z * 0.42)));

// Everything that stands on the ground: { y, svg, shadow }, drawn back to front.
const thing = (y, svg, ...pts) => ({ y, svg, shadow: pts.map(cast).join('') });

const turned = (cx, cy, deg) => {
  const [c, s] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  return (u, v, z = 0) => [cx + u * c - v * s, cy + u * s + v * c, z];
};

// The sides of a box that face the viewer. `top` can be smaller than the base.
function box(at, [u0, u1, v0, v1], [z0, z1], cls, inset = [0, 0, 0]) {
  const [a, b, w] = inset;
  const low = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([u, v]) => at(u, v, z0));
  const high = [[u0 + a, v0 + w], [u1 - b, v0 + w], [u1 - b, v1 - w], [u0 + a, v1 - w]].map(([u, v]) => at(u, v, z1));
  const sides = [0, 1, 2, 3].map((i) => {
    const j = (i + 1) % 4;
    const quad = [low[i], low[j], high[j], high[i]];
    const [e, f] = [quad[1].map((v, k) => v - quad[0][k]), quad[3].map((v, k) => v - quad[0][k])];
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const len = Math.hypot(...n);
    return { nx: n[0] / len, ny: n[1] / len, seen: (n[2] * 0.766 - n[1] * 0.8) / len, quad };
  }).filter((s) => s.seen > 0.02).sort((p, q) => q.ny - p.ny);
  return { low, high, sides, svg: sides.map((s) => face(cls, s.quad) + (s.nx > 0.2 ? face('cm-sh', s.quad) : '')).join('') + face(cls, high) + face('cm-top', high) };
}

const disc = (at, u, v, z, r) => Array.from({ length: 12 }, (_, i) => at(u + r * Math.cos((i * Math.PI) / 6), v, z + r * Math.sin((i * Math.PI) / 6)));

// A car, seen from above. `load` straps something to the roof.
function car(x, y, deg, cls, { load = '', lights = false } = {}) {
  const at = turned(x, y, deg);
  const [L, W] = [7.8, 3.2];
  const body = box(at, [-L, L, -W, W], [1.1, 3.7], cls);
  const cabin = box(at, [-L + 1, L - 4.4, -W + 0.3, W - 0.3], [3.7, 6.1], 'cm-glass', [1.2, 2.4, 0.5]);
  // Wheels, on whichever long side faces us.
  const side = at(0, -W)[1] < at(0, W)[1] ? -W : W;
  const wheels = Math.abs(Math.cos((deg * Math.PI) / 180)) < 0.2 ? '' : [-4.9, 4.9].map((u) => face('cm-tyre', disc(at, u, side, 1.4, 1.45)) + face('cm-hub', disc(at, u, side, 1.4, 0.65))).join('');
  const roof = face(cls, cabin.high) + face('cm-top cm-rim', cabin.high);
  const pillars = `<path class="cm-pillar ${cls}-l" d="${cabin.sides.map((s) => { const m = (a, b) => a.map((v, k) => lerp(v, b[k], 0.45)); return line([s.quad[0], s.quad[3]]) + line([s.quad[1], s.quad[2]]) + (Math.hypot(s.quad[0][0] - s.quad[1][0], s.quad[0][1] - s.quad[1][1]) > 7 ? line([m(s.quad[0], s.quad[1]), m(s.quad[3], s.quad[2])]) : ''); }).join('')}"/>`;
  const bag = load ? box(at, [-5, 1.4, -2, 2], [6.1, 8], load, [0.5, 0.5, 0.4]).svg + `<path class="cm-strap" d="${[-3.4, -0.2].map((u) => line([at(u, side * 0.62, 6.2), at(u, side * 0.5, 8), at(u, -side * 0.5, 8)])).join('')}"/>` : '';
  const lamp = lights ? `<path class="gd-night cm-beam" fill="url(#cm-beam)" d="${line([at(L, -2.2, 0), at(L + 20, -8, 0), at(L + 20, 8, 0), at(L, 2.2, 0)])}z"/>` : '';
  const dots = `<path class="cm-head" d="${[-2.2, 2.2].map((v) => `M${pt(at(L, v, 2.6))}h0`).join('')}"/><path class="cm-tail" d="${[-2.2, 2.2].map((v) => `M${pt(at(-L, v, 2.7))}h0`).join('')}"/>`;
  const front = at(L, 0)[1] < y + 0.5;
  const back = at(-L, 0)[1] < y + 0.5;
  return thing(y, `${lamp}${body.svg}${wheels}${front || back ? dots : ''}${cabin.svg}${pillars}${roof}${bag}`, [...body.low, ...body.high.map(([a, b]) => [a, b, 3.7]), ...cabin.high]);
}

// An RV: a tall box with a cab, windows, a stripe and a hatch on the roof.
function rv(x, y, deg, stripe) {
  const at = turned(x, y, deg);
  const cab = box(at, [8.6, 12.6, -3.4, 3.4], [1.2, 6.4], 'cm-white', [0, 2, 0.3]);
  const b = box(at, [-12, 9, -3.9, 3.9], [1.4, 10.6], 'cm-white');
  const side = at(0, -1)[1] < at(0, 1)[1] ? -3.9 : 3.9;
  const pane = (u0, u1, z0, z1, cls) => face(cls, [at(u0, side, z0), at(u1, side, z0), at(u1, side, z1), at(u0, side, z1)]);
  const wheels = [-7, 8.8].map((u) => face('cm-tyre', disc(at, u, side, 1.5, 1.6)) + face('cm-hub', disc(at, u, side, 1.5, 0.7))).join('');
  return thing(y, `${cab.svg}${face('cm-glass', [at(9.2, side * 0.9, 3.8), at(11.6, side * 0.88, 3.8), at(10.6, side * 0.88, 6), at(9.2, side * 0.9, 6)])}${b.svg}${pane(-12, 9, 3.2, 4.3, stripe)}${pane(-9.6, -5, 5.6, 8.4, 'cm-pane')}${pane(-0.4, 3.2, 5.6, 8.4, 'cm-pane')}${pane(-3.6, -1.6, 1.8, 8.6, 'cm-door')}${wheels}${box(at, [-6, -2.6, -1.6, 1.6], [10.6, 11.6], 'cm-white').svg}`, [...b.low, ...b.high], cab.high);
}

// A pole tent with one peak or two: panels hang from the poles in a curve to
// the eaves, walls below, guy ropes to stakes all round. `len` is the length
// between the poles; with none it is round.
function poleTent({ x, y, turn, len, r, eave, peak, n, cls, valance, guys, flag }) {
  const at = turned(x, y, turn);
  const ring = [];
  const half = len / 2;
  for (const [mid, from] of len ? [[half, -90], [-half, 90]] : [[0, -90]]) {
    const span = len ? 180 : 360;
    const steps = len ? n / 2 : n;
    for (let i = 0; i <= steps - (len ? 0 : 1); i++) {
      const a = ((from + (span * i) / steps) * Math.PI) / 180;
      ring.push([mid + r * Math.cos(a), r * Math.sin(a), mid, Math.cos(a), Math.sin(a)]);
    }
    if (len) for (const t of [1 / 3, 2 / 3]) ring.push([lerp(mid, -mid, t), from < 0 ? r : -r, lerp(mid, -mid, t), 0, from < 0 ? 1 : -1]);
  }
  const top = (m) => (len ? peak - (peak - eave) * 0.34 * (1 - (m / half) ** 2) : peak);
  // Down the panel from the ridge (t = 0) to the eave (t = 1).
  const down = ([u, v, m], t) => at(lerp(m, u, t), lerp(0, v, t), eave + (top(m) - eave) * (1 - t) ** 1.7);
  const T = [0, 0.12, 0.26, 0.42, 0.6, 0.8, 1];
  const panels = ring.map((a, i) => ({ a, b: ring[(i + 1) % ring.length], i })).sort((p, q) => at(q.a[0] + q.b[0], q.a[1] + q.b[1])[1] - at(p.a[0] + p.b[0], p.a[1] + p.b[1])[1]);
  const facing = (a, b) => at(a[3] + b[3], a[4] + b[4]).map((v, k) => v - [x, y, 0][k]);
  const wall = (p, u) => at(p[0] * u, p[1] * u);
  const at3 = (q, z) => [q[0], q[1], z];
  let walls = '';
  let skin = '';
  let trim = '';
  for (const { a, b, i } of panels) {
    const [nx, ny] = facing(a, b);
    const quad = [at3(wall(a, 0.96), 0), at3(wall(b, 0.96), 0), at3(wall(b, 0.96), eave), at3(wall(a, 0.96), eave)];
    if (ny < 0) walls += face(i % 2 ? 'cvb' : 'cva', quad) + (nx > 0.1 ? face('cm-sh', quad) : '');
    const shape = [...T.map((t) => down(a, t)), ...[...T].reverse().map((t) => down(b, t))];
    skin += face(`${cls}${i % 2 ? '-2' : '-1'}`, shape) + (nx > 0.25 ? `<path class="cm-sh" opacity="${n1(Math.min(1, 0.45 + nx * 0.35))}" d="${line(shape)}z"/>` : nx < -0.6 ? face('cm-top', shape) : '');
    if (ny < 0.35) {
      const [p, q] = [down(a, 1), down(b, 1)];
      let d = `M${pt(p)}`;
      for (let k = 1; k <= 3; k++) {
        const [e, f] = [(k - 0.5) / 3, k / 3].map((t) => p.map((v, m) => lerp(v, q[m], t)));
        d += `Q${pt([e[0], e[1], eave - 3])} ${pt(f)}`;
      }
      trim += `<path class="${valance[i % valance.length]}" d="${d}z"/>`;
    }
  }
  const ropes = ring.map((p) => [down(p, 1), at(p[0] + p[3] * guys, p[1] + p[4] * guys)]);
  const behind = ropes.filter(([a]) => a[1] >= y);
  const before = ropes.filter(([a]) => a[1] < y);
  const rope = (list) => `<path class="cm-guy" d="${list.map((l) => line(l)).join('')}"/><path class="cm-stake" d="${list.map(([, s]) => `M${pt(s)}h0`).join('')}"/>`;
  const eaveBulbs = panels.filter(({ a, b }) => facing(a, b)[1] < 0.35).flatMap(({ a, b }) => [0, 1 / 3, 2 / 3].map((t) => { const [p, q] = [down(a, 1), down(b, 1)]; return p.map((v, k) => lerp(v, q[k], t)); }));
  const poles = (len ? [-half, half] : [0]).map((m) => at(m, 0, peak));
  const masts = poles.map((p) => { const [fx, fy] = P(p[0], p[1], peak + 5.5); return `<path class="cm-mast" d="${line([p, [p[0], p[1], peak + 5.5]])}"/><path class="${flag}" d="M${n1(fx)} ${n1(fy)}c5-2 7 2 12 0 2-1 4-1 6-.6-2 2-3 3-3 5.6-5 1-9-2-15 0z"/>`; }).join('');
  const seen = [...ring.map((p) => down(p, 1)), ...poles];
  return { at, ring, shadow: seen, back: rope(behind), svg: walls, over: `${skin}${trim}<path class="bulbs" d="${eaveBulbs.map((p) => `M${pt(p)}h0`).join('')}"/>${rope(before)}${masts}` };
}

// A doorway in the front wall with lamplight in it and a rug laid out.
function doorway(x, y, w, h, rug, inside) {
  const arch = [[x - w, y, 0], [x + w, y, 0], [x + w, y, h - 1.5], [x + w * 0.5, y, h], [x - w * 0.5, y, h], [x - w, y, h - 1.5]];
  return `${face('cm-in', arch)}${face(inside, arch)}<path class="cm-flap" d="${line([[x - w, y, h - 1.5], [x - w - 1.5, y - 0.6, 0]])}${line([[x + w, y, h - 1.5], [x + w + 1.5, y - 0.6, 0]])}"/>${rug ? `${face('rug', [[x - 2.6, y + 1], [x + 2.6, y + 1], [x + 3, y - 10], [x - 3, y - 10]])}${face('rug-b', [[x - 1.9, y], [x + 1.9, y], [x + 2.2, y - 9.2], [x - 2.2, y - 9.2]])}` : ''}`;
}

// A small tent: a dome of two bent poles, or a pointed bell.
function pitch(x, y, r, cls, bell = false) {
  const n = 8;
  const h = bell ? r * 1.35 : r * 0.95;
  const T = bell ? [0, 0.35, 0.7, 1] : [0, 0.25, 0.5, 0.75, 0.92, 1];
  const z = (t) => (bell ? h * (1 - t) ** 1.25 : h * Math.sqrt(1 - t * t * 0.999));
  const ring = Array.from({ length: n }, (_, i) => ((22.5 + i * 45) * Math.PI) / 180);
  const at = (a, t) => [x + r * t * Math.cos(a), y + r * t * Math.sin(a), z(t)];
  const order = ring.map((a, i) => [a, ring[(i + 1) % n]]).sort((p, q) => Math.sin(q[0] + Math.PI / 8) - Math.sin(p[0] + Math.PI / 8));
  let out = '';
  for (const [a, b] of order) {
    const mid = a + Math.PI / 8;
    const shape = [...T.map((t) => at(a, t)), ...[...T].reverse().map((t) => at(b, t))];
    const d = bell ? `${line(shape)}z` : outline(shape.map((q) => P(...q)));
    const tone = Math.cos(mid) > 0.3 ? 'cm-sh' : Math.cos(mid) < -0.3 ? 'cm-top' : '';
    out += `<path class="${cls}" d="${d}"/>${tone ? `<path class="${tone}" d="${d}"/>` : ''}`;
  }
  const door = [[x - r * 0.26, y - r * 0.93, 0], [x + r * 0.26, y - r * 0.93, 0], [x, y - r * 0.68, h * 0.62]];
  return thing(y, `${out}${face('cm-in', door)}${face('gd-night cm-lit', door)}`, [...ring.map((a) => [x + r * Math.cos(a), y + r * Math.sin(a), 0]), ...ring.map((a) => at(a, 0.5)), [x, y, h]]);
}

// Community shade: ten-foot squares of cloth on a frame of pipes.
function shade(x0, y0, cols, rows, cloth, seed, z = 9) {
  const rnd = seeded(seed);
  const [w, d] = [cols * 10, rows * 10];
  let top = '';
  for (let j = rows - 1; j >= 0; j--) for (let i = 0; i < cols; i++) {
    const [a, b] = [x0 + i * 10, y0 + j * 10];
    const q = [[a, b, z], [a + 10, b, z], [a + 10, b + 10, z], [a, b + 10, z]];
    top += face(cloth[Math.floor(rnd() * cloth.length)], q) + (rnd() > 0.5 ? face('cm-top', q) : '');
  }
  let pipes = '';
  for (let i = 0; i <= cols; i++) pipes += line([[x0 + i * 10, y0, z], [x0 + i * 10, y0 + d, z]]);
  for (let j = 0; j <= rows; j++) pipes += line([[x0, y0 + j * 10, z], [x0 + w, y0 + j * 10, z]]);
  let legs = '';
  for (let i = 0; i <= cols; i++) legs += line([[x0 + i * 10, y0, 0], [x0 + i * 10, y0, z]]);
  const under = [[x0, y0, 0], [x0 + w, y0, 0], [x0 + w, y0, z], [x0, y0, z]];
  const corners = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + d], [x0, y0 + d]];
  return { x0, y0, w, d, z, y: y0 + d / 2, shadow: cast(corners.map(([a, b]) => [a, b, z])), wrap: (inside) => `${face('cm-under', under)}${inside}${top}<path class="cm-pipe" d="${pipes}"/><path class="cm-leg" d="${legs}"/>` };
}

// Someone on foot, about six feet tall.
const person = (x, y, cls) => {
  const [a, b] = P(x, y);
  return thing(y, `<path class="cm-legs" d="M${n1(a - 1.2)} ${n1(b)}l.8-4M${n1(a + 1.5)} ${n1(b - 0.4)}l-1.1-3.6"/><path class="${cls}" d="M${n1(a - 2.2)} ${n1(b - 3.4)}q-.2-5 2.2-5.2 2.4.2 2.2 5.200z"/><circle class="cm-skin" cx="${n1(a)}" cy="${n1(b - 10)}" r="1.7"/><path class="cm-hat" d="M${n1(a - 2.9)} ${n1(b - 10.6)}h5.8"/>`, [[x - 1, y, 0], [x + 1, y, 0], [x - 0.6, y, 6], [x + 0.6, y, 6]]);
};

// Visitors' bikes leaning in a rack.
function bikes(x, y, count, colours) {
  let out = '';
  const [x0, y0] = P(x, y + 1.6);
  const [x1] = P(x + count * 5, y);
  out += `<path class="cm-rack" d="M${n1(x0 - 2)} ${n1(y0)}v-6H${n1(x1)}v6${Array.from({ length: count * 2 }, (_, i) => `M${n1(x0 + 2 + i * 5)} ${n1(y0)}v-6`).join('')}"/>`;
  const ground = [];
  for (let i = 0; i < count; i++) {
    const at = turned(x + 2 + i * 5, y - 1, 38);
    const wheel = (u) => `${line(disc(at, u, 0, 1.61, 1.61))}z`;
    out += `<path class="cm-wheel" d="${wheel(-2.59)}${wheel(2.59)}"/><path class="cm-frame ${colours[i % colours.length]}-l" d="${line([at(-2.59, 0.0, 1.61), at(-0.42, 0.0, 1.54), at(1.82, 0.0, 3.64), at(-1.12, 0.0, 3.64), at(-2.59, 0.0, 1.61)])}${line([at(-0.42, 0.0, 1.54), at(-1.26, 0.0, 4.34)])}${line([at(2.59, 0.0, 1.61), at(1.75, 0.0, 4.62)])}"/><path class="cm-bar" d="${line([at(1.68, -1.26, 4.76), at(1.68, 1.26, 4.76)])}${line([at(-1.96, 0.0, 4.48), at(-0.7, 0.0, 4.48)])}"/>`;
    ground.push([at(-4.06, 0.0, 0.0), at(4.06, 0.0, 0.0), at(1.68, 0.0, 4.62), at(-1.26, 0.0, 4.34)]);
  }
  return thing(y, out, ...ground);
}

// The three signs on timber posts, as they stand out front: camp's in the
// middle and hung higher, the other two angled to face people coming.
function signs(x, y) {
  const board = (at, w, z0, z1, cls, art) => {
    const post = (u) => `<path class="cm-post" d="${line([at(u, 0, 0), at(u, 0, z1 + 0.8)])}"/>`;
    return `${post(-w - 0.4)}${post(w + 0.4)}${face(cls, [at(-w, 0, z0), at(w, 0, z0), at(w, 0, z1), at(-w, 0, z1)])}${art}`;
  };
  const [l, m, r] = [turned(x - 9, y - 1.4, -25), turned(x, y, 0), turned(x + 9, y - 1.4, 25)];
  const [ex, ey] = P(...l(1.3, 0, 5));
  const words = (at, rows) => `<path class="cm-words" d="${rows.map(([a, b, z]) => line([at(a, 0, z), at(b, 0, z)])).join('')}"/>`;
  return thing(y, `${board(l, 3.6, 2.8, 7.2, 'cm-board', `${words(l, [[-2.8, -0.6, 5.8], [-2.8, -0.2, 4.2]])}<circle class="cm-enso" cx="${n1(ex)}" cy="${n1(ey)}" r="2.7"/>`)}${board(r, 3.6, 2.8, 7.2, 'cm-board-pn', words(r, [[-2.4, 1, 5.8], [-0.4, 2.4, 4.2]]))}${board(m, 5, 6.4, 11.4, 'cm-board', `<path class="cm-words" d="M${pt(m(-3.6, 0, 8))}q3-7 5 0t5-1 4 0 5-1"/>`)}`, [[x - 5.4, y, 0], [x + 5.4, y, 0], [x + 5.4, y, 12], [x - 5.4, y, 12]], [l(-4, 0, 0), l(4, 0, 0), l(4, 0, 7.5), l(-4, 0, 7.5)], [r(-4, 0, 0), r(4, 0, 0), r(4, 0, 7.5), r(-4, 0, 7.5)]);
}

const banner = (x, y, cls, h = 15) => {
  const [a, b] = P(x, y, h);
  return thing(y, `<path class="cm-post cm-thin" d="${line([[x, y, 0], [x, y, h]])}"/><path class="${cls}" d="M${n1(a)} ${n1(b)}c6-3 8 3 14 0 3-1 5-1 8-.5-3 2-4 4-4 7-6 2-11-2-18 .500z"/>`, [[x - 0.3, y, 0], [x + 0.3, y, 0], [x, y, h]], [[x, y, h], [x, y, h - 4], [x + 9, y, h], [x + 9, y, h - 4]]);
};

// A label. With a number it is a step on the way in.
function label(x, y, text, w, n) {
  const pad = n ? 30 : 12;
  return `<g transform="translate(${x} ${y})"><rect class="cm-tag-s" x="1.5" y="3" width="${w}" height="30" rx="15"/><rect class="cm-tag" width="${w}" height="30" rx="15"/>${n ? `<circle class="cm-num-b" cx="15" cy="15" r="12"/><text class="cm-num" x="15" y="21.5">${n}</text>` : ''}<text class="cm-t" x="${pad + (w - pad - 12) / 2}" y="22">${text}</text></g>`;
}

function map() {
  const rnd = seeded(23);
  const silks = ['s-red', 's-gold', 's-pink', 's-olive'];
  const paint = ['cm-c1', 'cm-c2', 'cm-c3', 'cm-c4', 'cm-c5'];

  // Cracked ground: a loose net of plates, laid flat.
  let cracks = '';
  const node = (i, j) => { const r = seeded(i * 971 + j * 7919 + 5003); r(); return [-60 + i * 12 + (r() - 0.5) * 9, -58 + j * 12 + (r() - 0.5) * 9]; };
  for (let j = 0; j < 25; j++) for (let i = 0; i < 30; i++) {
    if (rnd() > 0.3) cracks += line([node(i, j), node(i + 1, j)]);
    if (rnd() > 0.3) cracks += line([node(i, j), node(i, j + 1)]);
  }

  // The neighbours: other camps, softer, so ours stands out.
  const near = [];
  for (const [x0, x1, y0, y1] of [[-50, -30, 14, 210], [204, 285, 142, 222], [204, 285, 6, 16]]) {
    for (let y = y0; y <= y1; y += 17) for (let x = x0 + rnd() * 8; x <= x1; x += 17 + rnd() * 7) near.push(rnd() > 0.72 ? car(x, y, 90, paint[Math.floor(rnd() * 5)]) : pitch(x, y + rnd() * 5, 5 + rnd() * 2.5, ['cva', 'cm-t2', 's-olive', 'cm-t1'][Math.floor(rnd() * 4)], rnd() > 0.5));
  }

  const tea = poleTent({ x: 62, y: 53, turn: 180 / 14, len: 0, r: 20, eave: 8.5, peak: 32, n: 14, cls: 'cm-tea', valance: ['s-red', 's-gold', 's-pink', 's-olive'], guys: 6.5, flag: 'flag-a' });
  const pn = poleTent({ x: 124, y: 50, turn: -9, len: 34, r: 17, eave: 9, peak: 28, n: 16, cls: 'cm-pn', valance: ['cm-c1', 'cm-t1'], guys: 5.5, flag: 'cm-t1' });
  const annex = box(turned(81, 71, -45), [-5, 5, -8, 7], [0, 8], 'cva');
  const [dx, dy] = [124 + 17 * Math.sin((-9 * Math.PI) / 180), 50 - 17 * Math.cos((9 * Math.PI) / 180) + 0.3];

  const cloth = shade(34, 136, 6, 5, ['cm-cloth', 'cm-cloth', 'cm-cloth-2', 'cm-cloth-3'], 91);
  const kitchen = shade(104, 136, 6, 3, ['s-gold', 'cm-cloth', 's-red'], 57);
  const own = [
    { y: 60, svg: `${tea.back}${annex.svg}`, shadow: cast([...annex.low, ...annex.high]) },
    { y: 52, svg: `${tea.svg}${doorway(62, 34.4, 4.2, 7.8, true, 'cm-warm')}${tea.over}`, shadow: cast(tea.shadow) },
    { y: 49, svg: `${pn.back}${pn.svg}${doorway(dx, dy, 4.4, 7.6, false, 'cm-cool')}${pn.over}`, shadow: cast(pn.shadow) },
    { y: cloth.y0, svg: cloth.wrap([[42, 140], [57, 142], [72, 140], [86, 142]].map(([x, y], i) => pitch(x, y, 5, ['s-pink', 'cm-t1', 's-gold', 's-red'][i]).svg).join('')), shadow: cloth.shadow },
    { y: kitchen.y0, svg: kitchen.wrap([112, 132, 152].map((x) => box(turned(x, 140, 0), [-6, 6, -1.5, 1.5], [0, 2.8], 'cm-table').svg).join('')), shadow: kitchen.shadow },
    ...[139, 159, 179].map((y, i) => rv(15, y, 180, ['s-red', 'cm-c1', 's-gold', 's-olive'][i])),
    ...[[12, 192], [30, 197], [47, 194], [64, 199], [82, 195], [98, 199], [116, 197], [134, 200], [152, 198], [110, 179], [127, 176], [144, 180], [160, 176], [22, 216], [140, 219]].map(([x, y], i) => pitch(x, y + 5, i % 4 === 1 ? 8 : 6.2, ['s-gold', 'cva', 's-red', 'cm-t1', 's-pink', 'cva', 's-olive'][i % 7], i % 4 === 1)),
    // Just arrived: cars out front, clear of the street and the fire lanes.
    car(38, 7, 0, 'cm-c2', { load: 's-red' }), car(122, 7, 0, 'cm-c1', { load: 'cm-t2' }), car(143, 7, 0, 'cm-c5'),
    bikes(16, 20, 5, paint), bikes(108, 20, 6, paint), signs(84, 11),
    banner(3, 3, 's-red'), banner(3, 24, 's-gold', 13), banner(156, 3, 's-olive'), banner(156, 24, 's-pink', 13),
    person(52, 15, 's-gold'), person(57, 23, 'cm-t1'), person(70, 27, 's-pink'), person(93, 24, 's-olive'), person(99, 140, 'cm-c1'), person(24, 84, 's-gold')
  ];

  // The car park: two rows nosed in at a slant, one down the middle, and room
  // to drive round. It opens onto the fire lane.
  const lot = [];
  [212, 224, 236, 248, 260].forEach((x, i) => { lot.push(car(x, 104, 62, paint[(i * 2) % 5], i === 1 ? { load: 's-gold' } : {})); if (i !== 0) lot.push(car(x, 38, -62, paint[(i * 2 + 1) % 5], i === 3 ? { load: 'cm-t1' } : {})); });
  [226, 246, 266].forEach((x, i) => lot.push(car(x, 71, 180, paint[(i + 2) % 5])));
  const arriving = car(-28, -14, 0, 'cm-c4', { load: 's-olive', lights: true });

  const all = [...own, ...lot, arriving].sort((a, b) => b.y - a.y);
  const back = near.sort((a, b) => b.y - a.y);
  const flat = (cls, x0, x1, y0, y1) => face(cls, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  const lane = (x) => {
    const [cx, cy] = P(x + 10, 142);
    let bars = '';
    for (let y = -2; y < 226; y += 9) bars += line([[x + 1, y], [x + 19, y + 8]]);
    return `${flat('cm-lane', x, x + 20, -4, 230)}<path class="cm-bars" d="${bars}"/><path class="cm-edge" d="${line([[x, -4], [x, 230]])}${line([[x + 20, -4], [x + 20, x > 0 ? 28 : 230]])}${x > 0 ? line([[x + 20, 116], [x + 20, 230]]) : ''}"/><text class="cm-lane-t" transform="translate(${n1(cx + 7.5)} ${n1(cy)}) rotate(-90)">Fire lane</text>`;
  };
  const curve = (pts) => pts.map(([c, ...p]) => c + p.map(pt).join(' ')).join('');
  const drive = (d) => `<path class="cm-way-s" d="${d}"/><path class="cm-way" d="${d}"/>`;
  const tip = ([x, y], deg) => `<path class="cm-tip" transform="translate(${P(x, y).map(n1).join(' ')}) rotate(${deg})" d="M-7-6.500L6 0-7 6.500z"/>`;
  const tyres = [-34, -30, -20, -16].map((y) => { let d = `M${pt([-60, y])}`; for (let x = -40; x <= 300; x += 40) d += `L${pt([x, y + Math.sin(x / 47 + y) * 1.2])}`; return d; }).join('');

  return `<defs><linearGradient id="cm-ground" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="160" y2="472"><stop offset="0" class="g-gr1"/><stop offset="1" class="g-gr2"/></linearGradient>
<radialGradient id="cs-glow"><stop offset="0" class="g-gl1"/><stop offset="1" class="g-gl0"/></radialGradient>
<linearGradient id="cm-beam"><stop offset="0" class="g-gl1"/><stop offset="1" class="g-gl0"/></linearGradient>
<linearGradient id="cm-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="cm-f1"/><stop offset="1" class="cm-f0"/></linearGradient></defs>
<rect width="672" height="472" fill="url(#cm-ground)"/><path class="cm-crack" d="${cracks}"/>${grain('gr-d', 8, 700, [0, 0, 672, 472], () => 0.6)}${grain('gr-l', 5, 500, [0, 0, 672, 472], () => 0.5)}
<g class="cm-near"><path class="cm-cast" d="${back.map((t) => t.shadow).join('')}"/>${back.map((t) => t.svg).join('')}</g>
${flat('cm-street', -60, 300, -60, -4)}<path class="cm-kerb" d="${line([[-60, -4], [300, -4]])}"/><path class="cm-tyres" d="${tyres}"/>
${flat('cm-lot', 190, 276, 28, 116)}<path class="cm-lot-e" d="${line([[190, 28], [276, 28], [276, 116], [190, 116]])}"/><path class="cm-bay" d="${[206, 218, 230, 242, 254, 266].map((x) => line([[x - 4, 95], [x + 4, 113]]) + line([[x - 4, 47], [x + 4, 29]])).join('')}"/>
${lane(-20)}${lane(170)}
<path class="cm-spot" d="${line([[24, 1.5], [70, 1.5], [70, 13], [24, 13]])}z${line([[100, 1.5], [156, 1.5], [156, 13], [100, 13]])}z"/>
<g class="gd-night"><ellipse cx="224" cy="334" rx="92" ry="46" fill="url(#cs-glow)"/><ellipse cx="340" cy="344" rx="84" ry="36" fill="url(#cs-glow)"/></g>
<path class="cm-cast" d="${all.map((t) => t.shadow).join('')}"/>
${drive(curve([['M', [-17, -14]], ['C', [0, -14], [8, 5], [25, 7]]]))}${tip([25, 7], -4)}
<path class="cm-walk" d="${curve([['M', [50, 11]], ['C', [54, 14], [61, 16], [62, 24]]])}"/>
${drive(curve([['M', [49, 7]], ['C', [62, 5], [62, -14], [78, -14]], ['L', [160, -14]], ['C', [174, -14], [180, -8], [180, 4]], ['L', [180, 48]], ['C', [180, 54], [184, 55], [190, 55]], ['L', [203, 55]]]))}${tip([204, 55], 0)}
${all.map((t) => t.svg).join('')}
<rect width="672" height="70" fill="url(#cm-far)"/>
<path class="cm-lead" d="M172 430V386M224 209V232"/>${label(106, 181, 'Teahouse: check in', 236, 2)}${label(264, 212, 'Palenque Norte', 172)}${label(112, 428, 'Park here first', 186, 1)}${label(516, 166, 'Parking', 122, 3)}${label(178, 13, 'Where we sleep', 176)}<text class="cm-street-t" x="642" y="450">Street</text>`;
}

export const campMap = {
  box: '0 0 672 472',
  alt: 'Drawing: camp from above, in three steps. One: from the street, park in front of the tents, beside the signs and the bikes. Two: walk to the Teahouse, the round tent at the front on the left, to check in. The long Palenque Norte tent stands to its right, and the tents and shade where we sleep are behind them. Three: once you are placed, drive round by the street and the fire lane at the edge of camp to the parking beside camp, never through camp. There is a fire lane down each side, with nothing parked in it.',
  draw: map
};
