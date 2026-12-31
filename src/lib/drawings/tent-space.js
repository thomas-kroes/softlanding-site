// The ground a tent takes up, for "Your space": a canvas tent, a shade beside
// it, their ropes and stakes, and a dashed line round all of it. That line is
// the width and length the member portal asks for.
//
// Worked out in metres and put through one camera, like build.js, so the
// stakes, ropes and shadows all meet the ground. The tent is a ten-foot canvas
// one with two bowed poles, from its makers' photos. The stakes are rebar with
// a tennis ball on the end, as the page asks.

import { DEFS, HORIZON, backdrop, teahouse, grain, n1 } from '../camp-scene.js';
import { jug, tube } from '../guide-drawings.js';

const CAM = { x: 382, y: 96, f: 835, eye: 2.6 };
const TURN = 0.4;
const [MID_X, MID_Z] = [-0.02, 11];
const SUN = [0.5, 0.75]; // how far a shadow runs, left and forward, for each metre of height

// u runs across the camp, v away from us, h up.
const world = ([u, v, h = 0]) => [MID_X + u * Math.cos(TURN) - v * Math.sin(TURN), h, MID_Z + u * Math.sin(TURN) + v * Math.cos(TURN)];
const flat = ([x, h, z]) => [CAM.x + (CAM.f * x) / z, CAM.y - (CAM.f * (h - CAM.eye)) / z];
const see = (p) => flat(world(p));
const shadow = (p) => { const [x, h, z] = world(p); return flat([x - h * SUN[0], 0, z - h * SUN[1]]); };
const pt = (p) => p.map(n1).join(' ');
const path = (...ps) => `M${ps.map((p) => pt(see(p))).join('L')}`;
const shape = (...ps) => `${path(...ps)}z`;
const cast = (...ps) => `M${ps.map((p) => pt(shadow(p))).join('L')}z`;
const px = (m, p) => (m * CAM.f) / world(p)[2];
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const line = (cls, w, d) => `<path class="${cls}" stroke-width="${n1(w)}" d="${d}"/>`;

const SPACE = [-2.8, 2.75, -2.4, 2.35];
const T = { u: [-2.05, 0.65], v: [-1.05, 1.65], top: [-1.93, 0.53], bow: [-0.2, 0.8], h: 1.98 };
const S = { u: [0.95, 2.35], v: [-1.75, 1.5], h: [2.0, 2.25] };

/* --------------------------------------------------------------- the stakes */
function stake(p) {
  const [x, y] = see([...p, 0]);
  const k = px(1, [...p, 0]);
  const r = k * 0.062;
  const top = y - k * 0.2;
  return `<path class="gd-contact" d="M${n1(x - r * 2.4)} ${n1(y + r * 0.7)}Q${n1(x - r)} ${n1(y - r * 0.4)} ${n1(x + r * 0.7)} ${n1(y)}Q${n1(x - r * 0.4)} ${n1(y + r * 1.2)} ${n1(x - r * 2.4)} ${n1(y + r * 0.7)}z"/>${line('ts-rebar', k * 0.028, `M${n1(x)} ${n1(y)}V${n1(top)}`)}
<circle class="ts-ball" cx="${n1(x)}" cy="${n1(top)}" r="${n1(r)}"/>${line('ts-ball-l', r * 0.2, `M${n1(x - r * 0.75)} ${n1(top - r * 0.5)}Q${n1(x + r * 0.1)} ${n1(top)} ${n1(x - r * 0.5)} ${n1(top + r * 0.8)}`)}${line('bk-hi', r * 0.24, `M${n1(x + r * 0.2)} ${n1(top - r * 0.72)}Q${n1(x + r * 0.8)} ${n1(top - r * 0.4)} ${n1(x + r * 0.72)} ${n1(top + r * 0.2)}`)}`;
}
// A rope is tied low on the stake, under the ball.
const rope = (from, to) => `${line('gd-cast ts-rope-s', 1.6, `M${pt(shadow(from))}L${pt(see([...to, 0]))}`)}${line('ts-rope', 1.8, path(from, [...to, 0.07]))}`;

/* ----------------------------------------------------------------- the tent */
function tent() {
  const [[u0, u1], [v0, v1], [a0, a1], [b0, b1], h] = [T.u, T.v, T.top, T.bow, T.h];
  const base = { fl: [u0, v0, 0], fr: [u1, v0, 0], bl: [u0, v1, 0], br: [u1, v1, 0] };
  const top = { fl: [a0, b0, h], fr: [a1, b0, h], bl: [a0, b1, h], br: [a1, b1, h] };
  // A place on the front wall: s from left to right, t from the ground up.
  const F = (s, t) => mix(mix(base.fl, base.fr, s), mix(top.fl, top.fr, s), t);
  const L = (s, t) => mix(mix(base.bl, base.fl, s), mix(top.bl, top.fl, s), t);
  const panel = (G, s0, s1, t0, t1, r = 0.05) => { const g = (s, t) => pt(see(G(s, t))); return `M${g(s0, t0)}L${g(s1, t0)}L${g(s1, t1 - r)}Q${g(s1, t1)} ${g(s1 - r, t1)}L${g(s0 + r, t1)}Q${g(s0, t1)} ${g(s0, t1 - r)}z`; };
  // The bowed pole stands just outside the wall and leans in with it.
  const pole = (u, a, s) => `M${pt(see([u + s * 0.05, v0 + 0.05, 0]))}Q${pt(see([u + (a - u) * 0.55 + s * 0.06, b0 - 0.35, h * 0.62]))} ${pt(see([a + s * 0.03, b0, h + 0.03]))}L${pt(see([a + s * 0.03, b1, h + 0.03]))}`;
  return `<path class="gd-cast solid" d="${cast(base.fl, top.fl, top.fr, base.fr)}${cast(base.bl, top.bl, top.fl, base.fl)}${cast(top.fl, top.fr, top.br, top.bl)}"/>
<path class="ts-side" d="${shape(base.bl, base.fl, top.fl, top.bl)}"/><path class="ts-mesh" d="${panel(L, 0.24, 0.78, 0.3, 0.84)}"/>${line('ts-hem', 1.4, panel(L, 0.24, 0.78, 0.3, 0.84))}
${line('ts-pole', px(0.035, base.fl), pole(u0, a0, -1))}
<path class="ts-front" d="${shape(base.fl, base.fr, top.fr, top.fl)}"/><path class="ts-front-lo" d="M${pt(see(F(0, 0)))}L${pt(see(F(1, 0)))}L${pt(see(F(1, 0.1)))}Q${pt(see(F(0.5, 0.18)))} ${pt(see(F(0, 0.1)))}z"/>
<path class="ts-mesh" d="${panel(F, 0.09, 0.4, 0.34, 0.84)}"/>${line('ts-hem', 1.4, panel(F, 0.09, 0.4, 0.34, 0.84))}<path class="ts-curtain" d="${panel(F, 0.09, 0.17, 0.34, 0.84, 0.02)}"/>
<path class="ts-door" d="${panel(F, 0.52, 0.84, 0.03, 0.88)}"/><path class="gd-night" fill="url(#ts-in)" d="${panel(F, 0.52, 0.84, 0.03, 0.88)}"/>
<path class="ts-bed" d="${shape(F(0.53, 0.05), F(0.83, 0.05), F(0.83, 0.2), F(0.53, 0.2))}"/><path class="s-pink" d="M${pt(see(F(0.53, 0.2)))}L${pt(see(F(0.72, 0.2)))}L${pt(see(F(0.75, 0.05)))}L${pt(see(F(0.53, 0.05)))}z"/><path class="ts-pillow" d="${panel(F, 0.74, 0.83, 0.18, 0.28, 0.03)}"/>
<path class="ts-flap" d="M${pt(see(F(0.84, 0.88)))}Q${pt(see(F(0.8, 0.6)))} ${pt(see(F(0.87, 0.42)))}L${pt(see(F(0.9, 0.03)))}L${pt(see(F(0.8, 0.03)))}Q${pt(see(F(0.83, 0.25)))} ${pt(see(F(0.84, 0.42)))}Q${pt(see(F(0.77, 0.6)))} ${pt(see(F(0.79, 0.88)))}z"/>${line('tie', 2.4, `M${pt(see(F(0.83, 0.42)))}L${pt(see(F(0.88, 0.42)))}`)}
${line('ts-hem', 1.6, panel(F, 0.52, 0.84, 0.03, 0.88))}${line('fold', 1.3, `M${pt(see(F(0.46, 0.96)))}Q${pt(see(F(0.45, 0.6)))} ${pt(see(F(0.47, 0.06)))}M${pt(see(F(0.95, 0.94)))}Q${pt(see(F(0.93, 0.5)))} ${pt(see(F(0.95, 0.08)))}M${pt(see(F(0.04, 0.9)))}Q${pt(see(F(0.06, 0.5)))} ${pt(see(F(0.03, 0.08)))}`)}
<path class="ts-roof" d="${shape(top.fl, top.fr, top.br, top.bl)}"/><path class="ts-valance" d="M${pt(see(top.fl))}L${pt(see(top.fr))}L${pt(see(F(1, 0.93)))}Q${pt(see(F(0.5, 0.89)))} ${pt(see(F(0, 0.93)))}z"/>${line('bk-hi', 1.8, path(top.fl, top.fr))}
${line('ts-pole', px(0.035, base.fr), pole(u1, a1, 1))}${line('bk-hi', 1.2, pole(u1 + 0.01, a1 + 0.01, 1))}
${[base.fl, mix(base.fl, base.fr, 0.33), mix(base.fl, base.fr, 0.67), base.fr, mix(base.fl, base.bl, 0.5)].map((p) => { const [x, y] = see(p); return line('bk-dark', 2.6, `M${n1(x)} ${n1(y - 2)}l-3 6`); }).join('')}`;
}

/* ---------------------------------------------------------------- the shade */
function shadeBack() {
  const [[u0, u1], [v0, v1], [h0, h1]] = [S.u, S.v, S.h];
  const pole = (u, v, h) => { const a = [u, v, 0]; const [x, y] = see(a); return `<ellipse class="gd-contact" cx="${n1(x)}" cy="${n1(y)}" rx="9" ry="3"/>${tube('ts-steel', px(0.045, a), path(a, [u, v, h + 0.06]), -0.9, -0.2)}`; };
  return {
    cast: `<path class="gd-cast solid" d="${cast([u0, v0, h0], [u1, v0, h0], [u1, v1, h1], [u0, v1, h1])}"/>`,
    back: pole(u0, v1, h1) + pole(u1, v1, h1),
    front: pole(u0, v0, h0) + pole(u1, v0, h0)
  };
}
function cloth() {
  const [[u0, u1], [v0, v1], [h0, h1]] = [S.u, S.v, S.h];
  const at = (s, t, sag = 0) => [u0 + (u1 - u0) * s, v0 + (v1 - v0) * t, h0 + (h1 - h0) * t - sag];
  const edge = (a, b, m) => `Q${pt(see(m))} ${pt(see(b))}`;
  const strip = (s0, s1) => `M${pt(see(at(s0, 0, s0 % 1 ? 0.09 : 0)))}L${pt(see(at(s1, 0, s1 % 1 ? 0.09 : 0)))}Q${pt(see(at(s1, 0.5, s1 % 1 ? 0.12 : 0.05)))} ${pt(see(at(s1, 1, s1 % 1 ? 0.07 : 0)))}L${pt(see(at(s0, 1, s0 % 1 ? 0.07 : 0)))}Q${pt(see(at(s0, 0.5, s0 % 1 ? 0.12 : 0.05)))} ${pt(see(at(s0, 0, s0 % 1 ? 0.09 : 0)))}z`;
  const d = `M${pt(see(at(0, 0)))}${edge(0, at(1, 0), at(0.5, 0, 0.17))}${edge(0, at(1, 1), at(1, 0.5, 0.05))}${edge(0, at(0, 1), at(0.5, 1, 0.14))}${edge(0, at(0, 0), at(0, 0.5, 0.05))}z`;
  let bulbs = '';
  for (let i = 1; i < 12; i++) { const s = i / 12; bulbs += `M${pt(see(at(s, 0, 0.17 * 2 * s * (1 - s) + 0.07)))}h0`; }
  return `<clipPath id="ts-c"><path d="${d}"/></clipPath><path class="s-red" d="${d}"/><g clip-path="url(#ts-c)"><path class="s-gold" d="${strip(0.2, 0.4)}${strip(0.6, 0.8)}"/></g>
${line('fold', 1.3, `M${pt(see(at(0, 0)))}Q${pt(see(at(0.4, 0.3, 0.1)))} ${pt(see(at(0.5, 0.5, 0.16)))}M${pt(see(at(1, 0)))}Q${pt(see(at(0.75, 0.3, 0.1)))} ${pt(see(at(0.62, 0.45, 0.16)))}M${pt(see(at(1, 1)))}Q${pt(see(at(0.75, 0.75, 0.1)))} ${pt(see(at(0.6, 0.6, 0.16)))}`)}
${line('bk-hi', 2, `M${pt(see(at(0, 0)))}${edge(0, at(1, 0), at(0.5, 0, 0.17))}`)}<path class="bulbs" d="${bulbs}"/>`;
}

/* ----------------------------------------------- what stands under the shade */
function chair(p, k) {
  const [x, y] = see(p);
  return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><path class="gd-contact" d="M-40 2Q0-12 40 0 10 14-40 2z"/>${line('ts-frame', 4, 'M-24 0L22-34M24 0L-22-34M-30-8L14-38M31-8L-15-38')}
<path class="ts-seat-lo" d="M-26-84Q0-78 26-84L23-34H-23z"/><path class="ts-seat" d="M-23-36Q0-30 23-36L28-28Q0-18-28-28z"/>${line('ts-frame', 4, 'M-27-88L-24-32M27-88L24-32M-30-52L-28-26M30-52L28-26')}${line('ts-arm', 6, 'M-31-54L-24-58M31-54L24-58')}<path class="s-gold" d="M-14-46q14-5 28 0l1 13q-15 6-30 0z"/>${line('bk-hi', 1.8, 'M-25-83Q0-77 25-83')}</g>`;
}
function cooler(p, k) {
  const [x, y] = see(p);
  return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><path class="gd-contact" d="M-46 2Q0-8 44-4 20 12-46 2z"/><path class="jb-cool" d="M-32-36H20V0H-28q-4 0-4-4z"/><path class="ts-cool-s" d="M20-36L36-44V-8L20 0z"/><path class="jb-lid" d="M-35-47H22V-35H-35z"/><path class="ts-lid-s" d="M22-47L39-55V-43L22-35z"/><path class="ts-lid-t" d="M-35-47L-18-55H39L22-47z"/>${line('jb-cool-l', 2.4, 'M-18-22h24')}</g>`;
}

/* ------------------------------------------------------------ the dashed line */
function outline() {
  const [u0, u1, v0, v1] = SPACE;
  const c = [[u0, v0, 0], [u1, v0, 0], [u1, v1, 0], [u0, v1, 0]];
  const d = `${path(c[0], c[1])}${path(c[1], c[2])}${path(c[2], c[3])}${path(c[3], c[0])}`;
  return `<path class="ts-dash-s" d="${d}"/><path class="ts-dash" d="${d}"/>`;
}
function label(p, dx, dy, w, text) {
  const [x, y] = see(p).map((v, i) => Math.round(v + [dx, dy][i]));
  const box = `<rect x="${x - w / 2}" y="${y - 19}" width="${w}" height="38" rx="19"/>`;
  return `<g class="ar-bub-s" transform="translate(2 4)">${box}</g><g class="ar-bub">${box}</g><text class="ar-t ts-t" x="${x}" y="${y + 8}">${text}</text>`;
}

const STAKES = { fl: [-2.6, -2.2], fm: [0.8, -2.2], fr: [2.55, -2.2], bl: [-2.6, 2.15], bm: [0.85, 2.15], br: [2.55, 2.15] };
function draw() {
  const shade = shadeBack();
  const [u0, u1] = T.top;
  return `${DEFS}<defs><radialGradient id="ts-in"><stop offset="0" class="g-in1"/><stop offset="1" class="g-in0"/></radialGradient></defs>
<g transform="translate(-90 ${CAM.y - HORIZON})">${backdrop(false)}</g>
<g transform="translate(74 28) scale(.32)">${teahouse()}</g>
${grain('gr-d', 8, 300, [40, 170, 700, 420], (u, v) => 0.3 + v * 0.6)}
${outline()}${shade.cast}
${rope([u0, T.bow[1], T.h], STAKES.bl)}${rope([S.u[1], S.v[1], S.h[1]], STAKES.br)}${rope([S.u[0], S.v[1], S.h[1]], STAKES.bm)}${stake(STAKES.bl)}${stake(STAKES.br)}${stake(STAKES.bm)}
${shade.back}
<path class="rug" d="${shape([1.0, -1.5, 0], [2.25, -1.5, 0], [2.25, 0.6, 0], [1.0, 0.6, 0])}"/>${line('rug-b', 1.6, shape([1.08, -1.4, 0], [2.17, -1.4, 0], [2.17, 0.5, 0], [1.08, 0.5, 0]))}
${tent()}
${cooler([1.42, -0.4, 0], 0.66)}${chair([1.98, -0.5, 0], 0.86)}<g transform="translate(${pt(see([2.2, -1.3, 0]))}) scale(.4) translate(-40 -104)">${jug()}</g>
${shade.front}${cloth()}
${rope([u0, T.bow[0], T.h], STAKES.fl)}${rope([S.u[0], S.v[0], S.h[0]], STAKES.fm)}${rope([S.u[1], S.v[0], S.h[0]], STAKES.fr)}${stake(STAKES.fl)}${stake(STAKES.fm)}${stake(STAKES.fr)}
${label([0, SPACE[2], 0], 10, 16, 92, 'width')}${label([SPACE[0], 0, 0], -14, 0, 98, 'length')}`;
}

export const tentSpace = {
  box: '56 14 636 402',
  alt: 'Drawing: a canvas tent with a striped shade beside it. Ropes run from both out to stakes, each with a tennis ball on top. A dashed line on the ground goes round everything, the stakes included, and its sides are marked width and length.',
  draw
};
