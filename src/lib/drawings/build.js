// Build week at sunrise, for the Guide's build and strike page. One shade
// stands finished; the next is half up: the legs are in along one side, the
// other side still rests on the ground, and someone brings the last legs over.
// That is how these pipe shades go up (Black Rock Hardware's instructions):
// frame and cloth together flat on the ground, then one side, then the other.
//
// The shades are worked out in metres and put through one camera, so every
// pipe meets its fitting, every foot is on the ground and every shadow falls
// away from the same sun.

import { DEFS, HORIZON, backdrop, grain, n1 } from '../camp-scene.js';

const CAM = { x: 374, f: 900, eye: 0.92 };
const SUN = { x: 0.12, z: 1.5 }; // how far a shadow runs for each metre of height
const see = ([x, y, z]) => [CAM.x + (CAM.f * x) / z, HORIZON - (CAM.f * (y - CAM.eye)) / z];
const pt = (p) => see(p).map(n1).join(' ');
const line = (...ps) => `M${ps.map(pt).join('L')}`;
const shape = (...ps) => `${line(...ps)}z`;
const shade = ([x, y, z]) => [x - y * SUN.x, 0, z - y * SUN.z];
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const wide = (m, z) => n1((m * CAM.f) / z);

// A pipe between two points: its colour, the side in shade, the light on top.
function pipe(cls, a, b, m = 0.05) {
  const w = (m * CAM.f) / ((a[2] + b[2]) / 2);
  const [[x0, y0], [x1, y1]] = [see(a), see(b)];
  const len = Math.hypot(x1 - x0, y1 - y0) || 1;
  // Light comes from the sun side: up for a lying pipe, the left for a leg.
  let [nx, ny] = [(y1 - y0) / len, -(x1 - x0) / len];
  if (Math.abs(ny) > 0.35 ? ny > 0 : nx > 0) [nx, ny] = [-nx, -ny];
  const d = line(a, b);
  const move = (k) => `transform="translate(${n1(nx * w * k)} ${n1(ny * w * k)})"`;
  return `<path class="${cls}" stroke-width="${n1(w)}" d="${d}"/><path class="bk-lo" stroke-width="${n1(w * 0.36)}" ${move(-0.3)} d="${d}"/><path class="bk-hi" stroke-width="${n1(w * 0.2)}" ${move(0.27)} d="${d}"/>`;
}

const [WIDE, BAY, LEG, STUB] = [3.66, 3.05, 2.1, 0.17];

// One shade, 12 by 20 feet: `turn` is which way it faces, `tilt` how far its
// near-left side is still down. u runs across it, v along it, w up from it.
function frame({ at: [ox, oz], turn, tilt, rise }) {
  const [ct, st, ck, sk] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt)];
  const p = (u, v, w = 0) => {
    const along = u * ck - w * sk;
    return [ox + along * ct - v * st, rise + u * sk + w * ck, oz + along * st + v * ct];
  };
  const joint = (u, v, leg) => {
    const ends = [];
    if (u > 0) ends.push([u - STUB, v, 0]);
    if (u < WIDE) ends.push([u + STUB, v, 0]);
    if (v > 0) ends.push([u, v - STUB, 0]);
    if (v < 2 * BAY) ends.push([u, v + STUB, 0]);
    const c = p(u, v);
    // The bolts with a ring that hold each pipe in its sleeve.
    const bolt = ends.map((e) => { const [x, y] = see(p(...e.map((n, i) => n + ([u, v, 0][i] - n) * 0.3))); const r = (0.022 * CAM.f) / c[2]; return `<path class="bk-steel" stroke-width="${n1(r * 0.55)}" d="M${n1(x)} ${n1(y)}v${n1(r * 2.2)}"/><circle class="bk-steel" stroke-width="${n1(r * 0.55)}" cx="${n1(x)}" cy="${n1(y + r * 3)}" r="${n1(r)}"/>`; }).join('');
    return `${bolt}${leg ? pipe('bk-gold', c, p(u, v, -STUB), 0.066) : ''}${ends.map((e) => pipe('bk-gold', c, p(...e), 0.066)).join('')}`;
  };
  return { p, joint };
}

// The cloth, a hand's width inside the pipes, held by a ball bungee at every
// eyelet: through the eyelet, round the pipe and back over its ball.
const IN = 0.17;
function cloth(p, sag) {
  const [u0, u1, v0, v1] = [IN, WIDE - IN, IN, 2 * BAY - IN];
  const nu = 6;
  const nv = 10;
  const eyes = [];
  for (let i = 0; i <= nu; i++) eyes.push([u0 + ((u1 - u0) * i) / nu, v0, 0, -1]);
  for (let i = 0; i <= nv; i++) eyes.push([u1, v0 + ((v1 - v0) * i) / nv, 1, 0]);
  for (let i = nu; i >= 0; i--) eyes.push([u0 + ((u1 - u0) * i) / nu, v1, 0, 1]);
  for (let i = nv; i >= 0; i--) eyes.push([u0, v0 + ((v1 - v0) * i) / nv, -1, 0]);
  const drop = (u, v) => -sag * Math.sin(Math.PI * Math.min(1, Math.max(0, u / WIDE))) * Math.abs(Math.sin((Math.PI * v) / BAY));
  let d = '';
  eyes.forEach(([u, v, a, b], i) => {
    const [x, y] = see(p(u, v));
    if (!i) { d = `M${n1(x)} ${n1(y)}`; return; }
    const [pu, pv] = eyes[i - 1];
    // Between two eyelets the edge gives a little.
    const mid = p((u + pu) / 2 - a * 0.07, (v + pv) / 2 - b * 0.07);
    d += `Q${pt(mid)} ${n1(x)} ${n1(y)}`;
  });
  let ties = '';
  let balls = '';
  let rings = '';
  eyes.forEach(([u, v, a, b]) => {
    const e = p(u - a * 0.04, v - b * 0.04);
    const [s, t] = b ? [0.035, 0] : [0, 0.035];
    const to = [u + a * IN, v + b * IN];
    ties += `${line(p(to[0] - s, to[1] - t), e, p(to[0] + s, to[1] + t))}`;
    balls += `M${pt(p(to[0], to[1], 0.03))}h0`;
    rings += `M${pt(e)}h0`;
  });
  return { d: `${d}z`, ties, balls, rings, drop, box: [u0, u1, v0, v1] };
}
const bungees = (c, z) => `<path class="bd-tie" stroke-width="${wide(0.014, z)}" d="${c.ties}"/><path class="bd-eye" stroke-width="${wide(0.036, z)}" d="${c.rings}"/><path class="bd-ball" stroke-width="${wide(0.046, z)}" d="${c.balls}"/>`;

// The shadow of a flat frame: its cloth and its pipes, laid on the ground.
function cast(p, feet) {
  const s = (...a) => shade(p(...a));
  let bars = line(s(0, 0), s(WIDE, 0), s(WIDE, 2 * BAY), s(0, 2 * BAY), s(0, 0));
  for (const [top, foot] of feet) bars += line(shade(top), [foot[0], 0, foot[2]]);
  return `<g class="gd-cast"><path class="solid" stroke-width="0" d="${shape(s(0, 0), s(WIDE, 0), s(WIDE, 2 * BAY), s(0, 2 * BAY))}"/><path stroke-width="6" d="${bars}"/></g>`;
}

// The half-raised shade.
function rising() {
  const tilt = Math.atan((LEG - STUB) / WIDE);
  const { p, joint } = frame({ at: [-2.12, 7.1], turn: 0.5, tilt, rise: STUB * Math.cos(tilt) });
  const vs = [0, BAY, 2 * BAY];
  const c = cloth(p, 0.12);
  const legs = vs.map((v) => [p(WIDE, v), p(WIDE, v, -LEG)]);
  const [u0, u1, v0, v1] = c.box;
  // Creases pull from the eyelets; the crosspipe under the cloth shows through.
  let creases = '';
  let light = '';
  for (let i = 0; i <= 10; i++) {
    const v = v0 + ((v1 - v0) * i) / 10;
    const k = 0.5 + (i % 3) * 0.28;
    creases += `M${pt(p(u0 + 0.06, v))}Q${pt(p(u0 + k * 0.6, v + 0.05, -0.03))} ${pt(p(u0 + k, v + 0.16, c.drop(k, v)))}`;
    light += `M${pt(p(u1 - 0.06, v))}Q${pt(p(u1 - k * 0.6, v + 0.04, -0.03))} ${pt(p(u1 - k * 1.1, v - 0.12, c.drop(u1 - k, v)))}`;
  }
  const bay = (a, b) => shape(p(u0 + 0.5, a + 0.35), p(u1 - 0.45, a + 0.3), p(u1 - 0.6, b - 0.3), p(u0 + 0.4, b - 0.4));
  const stubs = vs.map((v) => `<path class="gd-contact" d="M${pt(add(p(0, v, -STUB), -0.16, 0))}Q${pt(add(p(0, v, -STUB), 0, -0.14))} ${pt(add(p(0, v, -STUB), 0.2, 0))}Q${pt(add(p(0, v, -STUB), 0, 0.12))} ${pt(add(p(0, v, -STUB), -0.16, 0))}z"/>`).join('');
  return `${cast(p, legs)}${stubs}
${legs.slice().reverse().map(([a, b]) => foot(b) + pipe('bk-steel', a, b)).join('')}
${pipe('bk-steel', p(0, 2 * BAY), p(WIDE, 2 * BAY))}${pipe('bk-steel', p(WIDE, 2 * BAY), p(WIDE, 0))}
${joint(WIDE, 2 * BAY, true)}${joint(WIDE, BAY, true)}${joint(0, 2 * BAY, true)}
<path class="bd-red" d="${c.d}"/><path fill="url(#bd-glow)" d="${c.d}"/>
<path class="bd-red-lo" d="${bay(0, BAY)}${bay(BAY, 2 * BAY)}"/>
<path class="bd-under" stroke-width="${wide(0.05, 8.5)}" d="${line(p(u0, BAY), p(u1, BAY))}"/><path class="bk-hi" opacity=".5" stroke-width="1.4" d="${line(p(u0, BAY + 0.03), p(u1, BAY + 0.03))}"/>
<path class="fold" d="${creases}"/><path class="bd-crease" d="${light}"/>
<path class="bd-hem" stroke-width="1.6" d="${line(p(u0 + 0.09, v0 + 0.09), p(u1 - 0.09, v0 + 0.09), p(u1 - 0.09, v1 - 0.09), p(u0 + 0.09, v1 - 0.09), p(u0 + 0.09, v0 + 0.09))}"/>
${pipe('bk-steel', p(0, 2 * BAY), p(0, 0))}${pipe('bk-steel', p(0, 0), p(WIDE, 0))}
${joint(0, BAY, true)}${joint(0, 0, true)}${joint(WIDE, 0, true)}${bungees(c, 7.8)}`;
}

const add = ([x, , z], dx, dz) => [x + dx, 0, z + dz];
// The end of a leg where it stands on the ground.
const foot = (b) => `<path class="gd-contact" d="M${pt(add(b, -0.14, 0))}Q${pt(add(b, 0, -0.12))} ${pt(add(b, 0.14, 0))}Q${pt(add(b, 0, 0.1))} ${pt(add(b, -0.14, 0))}z"/>`;

// A foot plate, screwed down with a lag bolt.
function plate(b) {
  const r = (0.1 * CAM.f) / b[2];
  const [x, y] = see([b[0], 0, b[2]]);
  return `<ellipse class="bk-hub" cx="${n1(x)}" cy="${n1(y)}" rx="${n1(r)}" ry="${n1(r * 0.3)}"/><path class="bk-dark" stroke-width="${n1(r * 0.34)}" d="M${n1(x - r * 0.62)} ${n1(y)}v${n1(-r * 0.4)}M${n1(x + r * 0.62)} ${n1(y)}v${n1(-r * 0.4)}"/>`;
}

const STANDS = { at: [0.87, 13.6], turn: 0.3, tilt: 0, rise: LEG };
// The finished one: level, on six legs, with a side cloth against the wind.
function standing() {
  const { p, joint } = frame(STANDS);
  const vs = [0, BAY, 2 * BAY];
  const c = cloth(p, 0.1);
  const legs = [0, WIDE].flatMap((u) => vs.map((v) => [p(u, v), p(u, v, -LEG)]));
  const leg = ([a, b]) => foot(b) + pipe('bk-steel', a, b) + plate(b);
  const out = (v) => p(WIDE + 1.25, v, -LEG);
  // The side cloth: from the roof pipe down to stakes in the ground.
  const side = shape(p(WIDE, 0.1), p(WIDE, 2 * BAY - 0.1), out(2 * BAY - 0.1), out(0.1));
  const stripe = shape(p(WIDE, 0.1), p(WIDE, BAY), out(BAY), out(0.1));
  // Straps from the corners out to stakes, on the open side.
  const strap = (u, v, du, dv) => {
    const [a, b] = [p(u, v), p(u + du, v + dv, -LEG)];
    return `<path class="bd-strap" stroke-width="2.2" d="${line(a, b)}"/><path class="bk-dark" stroke-width="3.4" d="${line(mix(a, b, 0.6), mix(a, b, 0.68))}"/><path class="bk-dark" stroke-width="3" d="M${pt(b)}v-4"/>`;
  };
  const pole = p(0, 2 * BAY, -LEG);
  return `${cast(p, [...legs, [[pole[0] - 0.09, 4.5, pole[2]], [pole[0] - 0.09, 0, pole[2]]]])}<path class="gd-cast solid" d="${shape(shade(p(WIDE, 0.1)), out(0.1), out(2 * BAY), shade(p(WIDE, 2 * BAY)))}"/>
${mast(pole)}${strap(0, 2 * BAY, -1.1, 0)}${[legs[2], legs[5], legs[1], legs[4]].map(leg).join('')}
<path class="bd-pink" d="${side}"/><path class="bd-pale" d="${stripe}"/><path class="fold" d="${[0.7, 1.4, 2.2, 3.7, 4.4, 5.3].map((v) => `M${pt(p(WIDE, v))}Q${pt(p(WIDE + 0.55, v + 0.2, -LEG * 0.5))} ${pt(out(v))}`).join('')}"/>
<path class="bk-dark" stroke-width="3" d="${[0.1, BAY, 2 * BAY - 0.1].map((v) => `M${pt(out(v))}v-5`).join('')}"/>
<path class="bd-canvas" d="${c.d}"/><path fill="url(#bd-roof)" d="${c.d}"/>
${pipe('bk-steel', p(0, 2 * BAY), p(WIDE, 2 * BAY))}${pipe('bk-steel', p(0, BAY), p(WIDE, BAY))}${pipe('bk-steel', p(WIDE, 2 * BAY), p(WIDE, 0))}${pipe('bk-steel', p(0, 2 * BAY), p(0, 0))}
${joint(0, 2 * BAY)}${joint(0, BAY)}
${strap(0, 0, -1.1, 0)}${[legs[3], legs[0]].map(leg).join('')}${pipe('bk-steel', p(0, 0), p(WIDE, 0))}${joint(WIDE, 0, true)}${joint(0, 0, true)}${bungees(c, 15)}${kneeler(legs[0][1])}`;
}

// The camp's flag, on a pole tied to a back leg, in the same wind as ever.
function mast(b) {
  const top = [b[0] - 0.09, 4.5, b[2]];
  const [x, y] = see(top);
  return `${pipe('bk-steel', [b[0] - 0.09, 0, b[2]], top, 0.045)}<circle class="s-gold" cx="${n1(x)}" cy="${n1(y - 2)}" r="3"/><g transform="translate(${n1(x + 1)} ${n1(y + 3)})"><path class="flag-a" d="M0 0c15-7 25 6 42 0 12-4 20-4 29-2-6 10-7 17-3 30-12-3-20 0-30 3-14 4-24-3-38 1z"/><path class="fold" d="M16-1q7 14 3 33M46-1q7 15 2 32"/><path class="bd-enso" d="M37 7.500a9 9 0 1 0 5.5 5"/></g>`;
}

// A shape through a row of round joints [x, y, radius]: limbs, sleeves, boots.
function limb(...js) {
  let d = '';
  for (let i = 1; i < js.length; i++) {
    const [[x0, y0, r0], [x1, y1, r1]] = [js[i - 1], js[i]];
    const a = Math.atan2(y1 - y0, x1 - x0);
    const b = Math.acos(Math.max(-1, Math.min(1, (r0 - r1) / Math.hypot(x1 - x0, y1 - y0))));
    const on = (x, y, r, t) => `${n1(x + r * Math.cos(t))} ${n1(y + r * Math.sin(t))}`;
    d += `M${on(x0, y0, r0, a + b)}A${r0} ${r0} 0 ${b < Math.PI / 2 ? 1 : 0} 1 ${on(x0, y0, r0, a - b)}L${on(x1, y1, r1, a - b)}A${r1} ${r1} 0 ${b > Math.PI / 2 ? 1 : 0} 1 ${on(x1, y1, r1, a + b)}z`;
  }
  return d;
}

// A figure is drawn 225 high for someone of 1.75 m, with 0,0 on the ground
// between the feet. The sun is behind them on the left, so that edge is lit.
const TALL = 225 / 1.75;
const person = (at, parts) => {
  const k = CAM.f / at[2] / TALL;
  const flat = parts.replace(/class="[^"]*"/g, '').replace(/fill="[^"]*"/g, '');
  const [x, y] = see(at);
  // The shadow: the figure laid down on the ground, away from the sun.
  const fall = `matrix(${k.toFixed(3)} 0 ${(k * SUN.x * 1.6).toFixed(3)} ${(-k * SUN.z * 0.19).toFixed(3)} ${n1(x)} ${n1(y)})`;
  return `<g class="bd-fall" transform="${fall}">${flat}</g><g transform="translate(${n1(x)} ${n1(y)}) scale(${k.toFixed(3)})"><g class="bd-rim" transform="translate(-2 -1)">${flat}</g>${parts}</g>`;
};
const fill = (cls, d) => `<path class="${cls}" d="${d}"/>`;

// The last three legs of the shade, on a shoulder.
function poles() {
  const one = (dx, dy) => {
    const y = (x) => -186 - x * 0.16 + dy;
    const [x0, x1] = [-126 + dx, 144 + dx];
    const d = (o) => `M${x0} ${n1(y(x0) + o)}L${x1} ${n1(y(x1) + o)}`;
    return `<path class="bd-pole" d="M${x0} ${n1(y(x0) - 3.6)}L${x1} ${n1(y(x1) - 3.6)}v7.2L${x0} ${n1(y(x0) + 3.6)}z"/><path class="bk-lo" stroke-width="2.4" d="${d(2.2)}"/><path class="bk-hi" stroke-width="1.6" d="${d(-2)}"/><ellipse class="bk-hub" cx="${x0}" cy="${n1(y(x0))}" rx="2" ry="3.8"/><ellipse class="bk-eye" cx="${x0}" cy="${n1(y(x0))}" rx="1.2" ry="2.5"/>`;
  };
  return one(-5, -12.2) + one(7, -6.2) + one(0, 0);
}
function carrier() {
  const boot = (d, sole) => `${fill('bd-boot', d)}<path class="bd-sole" d="${sole}"/>`;
  return person([2.02, 0, 7.9], `
${fill('bd-skin-lo', limb([4, -172, 8], [25, -148, 6.5], [33, -122, 5]))}${fill('bd-shirt-lo', limb([4, -174, 10], [18, -157, 9.5]))}${fill('bd-glove', limb([33, -121, 6], [33, -111, 6.5], [29, -105, 4]))}
${fill('bd-skin-lo', limb([-20, -72, 9.5], [-26, -58, 9], [-31, -40, 9], [-39, -14, 5.5]))}${fill('bd-sock', limb([-33.5, -31, 7.8], [-35, -26, 7.4]))}${boot(limb([-35, -22, 7.8], [-37, -9, 8], [-54, -8, 6], [-63, -9, 4.6]), 'M-39-1L-64-4.6')}<path class="bd-lace" d="M-42-22l-4 2M-43-18l-4 2M-46-14l-3 3"/>
${fill('bd-shorts-lo', limb([-1, -112, 16], [-20, -70, 13.5]))}
${fill('bd-skin', limb([13, -72, 10.5], [16, -60, 9.6], [27, -42, 9.4], [43, -19, 5.6]))}${fill('bd-shin', limb([20, -58, 5], [32, -41, 4.6], [45, -20, 3]))}${fill('bd-sock', limb([35.5, -33, 7.8], [39, -28, 7.4]))}${boot(limb([41, -25, 7.8], [46, -16, 7.8], [34, -7, 6.4], [26, -4.6, 4.6]), 'M51-11L38-1 24-.4')}<path class="bd-lace" d="M35-21l-3 3M33-17l-3 3M29-14l-2 3"/>
${fill('bd-shorts', limb([2, -113, 17.5], [13, -70, 14.5]))}<path class="bd-seam" d="M0-126L-1-118M9-112Q15-92 24-70M1-60L26-62"/>
${fill('bd-shirt', 'M-17-181C-26-164-23-140-17-110Q0-104 20-111C22-140 24-160 17-181Q0-194-17-181z')}${fill('bd-shirt-sh', 'M7-187Q17-184 18-178C23-160 22-140 20-111Q10-107 2-107C10-130 13-160 7-187z')}<path class="bd-seam" d="M-15-140Q-4-134 6-138M-14-124Q0-117 14-122M-16-112Q0-106 19-113"/>
${fill('bd-belt', 'M-17-114Q0-107 20-114l-.4 8Q0-100-16.4-107z')}${fill('bd-pouch', 'M8-112h15l2 19q-9 5-18 1z')}<path class="bd-seam" d="M8-106h15"/>
${fill('bd-skin', limb([-1, -186, 7.5], [-5, -199, 7.5]))}
${fill('bd-skin', 'M-19-206C-22-222-13-229-3-229 9-229 12-219 10-209 9-199 3-195-5-194-13-194-17-198-19-206z')}<path class="bd-ear" d="M4-211q5-2 4 4-2 4-5 2"/>
${fill('bd-hair', 'M4-216q7-2 6 6-1 9-7 13-1-6 1-10z')}
${fill('bd-scarf', 'M-22-209C-14-205-4-206 7-209L9-196C6-188 0-184-6-183L-19-164C-22-176-25-194-22-209z')}<path class="bd-seam" d="M-17-200Q-6-197 6-202M-18-190Q-8-187 2-190M-18-180l6-1"/>
<path class="bd-band" d="M-19-213L8-214"/><rect class="bk-eye" x="-23" y="-218.5" width="13" height="8.6" rx="3.6"/><path class="bd-lens" d="M-20.5-214.800h7"/>
<g transform="translate(0 -3) rotate(-5 -3 -222)">${fill('bd-hat', 'M-17-222C-18-240-12-245-5-242 2-246 12-243 12-222z')}${fill('bd-hat-band', 'M-17.3-227H12v6h-29z')}${fill('bd-hat-lo', 'M-36-217C-26-225-12-223-2-223S20-226 29-220C18-213 4-216-6-215S-27-211-36-217z')}</g>
${poles()}
${fill('bd-skin', limb([-3, -164, 8], [-15, -147, 7.4], [-29, -164, 5.8], [-38, -176, 5]))}${fill('bd-shirt', limb([4, -176, 11.5], [-7, -157, 10.5]))}<path class="bd-seam" d="M-16-160Q-8-150 2-150"/>
${fill('bd-glove', limb([-37, -174, 6], [-42, -183, 7.8]))}<path class="bd-finger" d="M-48-186l3 9M-43.5-187l3 10M-39-187.500l3 10"/>`);
}

// Someone driving the bolt into a foot plate with a cordless drill.
function kneeler(foot) {
  return person([foot[0] + 0.568, 0, foot[2] - 0.02], `
${fill('bd-skin-lo', limb([-34, -58, 9], [-33, -34, 8], [-31, -14, 5.5]))}${fill('bd-boot', limb([-30, -16, 7], [-30, -8, 7.4], [-46, -6, 5]))}${fill('bd-shorts-lo', limb([12, -52, 16], [-32, -58, 12.5]))}
${fill('bd-skin-lo', limb([-16, -100, 7], [-46, -84, 6], [-62, -56, 5]))}
${fill('bd-pants', limb([12, -52, 17], [-6, -14, 12], [46, -9, 8]))}${fill('bd-boot', limb([48, -9, 7.5], [60, -14, 7], [63, -6, 5]))}
${fill('bd-top', 'M30-52C30-84 14-116-10-122-26-122-32-108-26-94-18-78-10-62-6-44Q14-36 30-52z')}<path class="bd-seam" d="M-2-50Q14-44 28-56M4-108Q18-90 20-70"/>
${fill('bd-skin', limb([-22, -112, 7], [-32, -124, 7]))}${fill('bd-skin', limb([-37, -131, 12.5], [-41, -126, 10]))}${fill('bd-hair', limb([-28, -133, 8], [-20, -120, 5], [-14, -106, 3]))}
<g transform="rotate(-24 -36 -140)">${fill('bd-straw', 'M-49-139C-49-156-24-156-23-139z')}${fill('bd-hat-band', 'M-49.5-143h27v5h-27z')}${fill('bd-straw', 'M-66-137Q-36-145-6-137-36-129-66-137z')}</g>
<path class="bk-steel" stroke-width="3.4" d="M-65-30V-5"/>${fill('bk-guard', 'M-73-58h16v22q0 4-4 6h-8q-4-2-4-6z')}${fill('bk-eye', 'M-69-31h8v7h-8zM-60-52h16v9h-16zM-50-57h11v18h-11z')}
${fill('bd-skin', limb([-14, -102, 8], [-32, -72, 6.6], [-50, -50, 5]))}${fill('bd-top', limb([-12, -106, 11], [-22, -88, 10]))}${fill('bd-glove', limb([-50, -49, 6.5], [-56, -47, 6]))}`);
}

// A box in the world: its back (toward us), side and top.
function trailer() {
  const [x, z, w, h, l, y] = [-9.1, 27, 2.5, 2.5, 6, 0.55];
  const f = (a, b, c = 0) => [x + a * w, y + b * h, z + c * l];
  const post = (a) => shape(f(a, 0.28), f(a + 0.03, 0.28), f(a + 0.03, 0.96), f(a, 0.96));
  return `<path class="gd-contact" d="${shape([x - 0.5, 0, z - 3], [x + w, 0, z - 3], [x + w + 0.4, 0, z + l], [x, 0, z + l])}"/>
<path class="bk-eye" d="${shape([x + w - 0.1, 0, z + 2], [x + w - 0.1, 0, z + 4.4], [x + w - 0.1, 0.7, z + 4.4], [x + w - 0.1, 0.7, z + 2])}"/>
<path class="bd-tr-side" d="${shape(f(1, 0), f(1, 0, 1), f(1, 1, 1), f(1, 1))}"/><path class="bd-tr" d="${shape(f(0, 0), f(1, 0), f(1, 1), f(0, 1))}"/><path class="bk-eye" d="${shape(f(0.08, 0.04), f(0.92, 0.04), f(0.92, 0.92), f(0.08, 0.92))}"/>
<path class="bd-tr-in" d="${shape(f(0.12, 0.06), f(0.44, 0.06), f(0.44, 0.34), f(0.12, 0.34))}${shape(f(0.12, 0.5), f(0.36, 0.5), f(0.36, 0.72), f(0.12, 0.72))}"/><path class="s-red" d="${shape(f(0.5, 0.06), f(0.86, 0.06), f(0.86, 0.26), f(0.5, 0.26))}"/><path class="s-gold" d="${shape(f(0.42, 0.5), f(0.62, 0.5), f(0.62, 0.66), f(0.42, 0.66))}"/><path class="jg-a" d="${shape(f(0.66, 0.5), f(0.86, 0.5), f(0.86, 0.76), f(0.66, 0.76))}"/>
<path class="bk-steel" stroke-width="1.4" d="${line(f(0.08, 0.48), f(0.92, 0.48))}"/><path class="bd-tr" d="${post(0.02)}"/><path class="bk-tail" d="${shape(f(0.02, 0.02), f(0.07, 0.02), f(0.07, 0.1), f(0.02, 0.1))}${shape(f(0.93, 0.02), f(0.98, 0.02), f(0.98, 0.1), f(0.93, 0.1))}"/>
<path class="bd-ramp" d="${shape(f(0.06, 0.02), f(0.94, 0.02), [x + w * 0.94, 0, z - 2], [x + w * 0.06, 0, z - 2])}"/>`;
}

// Pin flags along the edge of camp: the ground is flagged out before anything goes up.
const pins = () => [[-1.6, 19], [0.6, 19.6], [-3.3, 18.4]].map(([x, z]) => { const [a, b] = see([x, 0, z]); return `<path class="bk-steel" stroke-width="1.1" d="M${n1(a)} ${n1(b)}v-19"/><path class="s-pink" d="M${n1(a)} ${n1(b - 19)}l10 1.5-1.5 3 1.5 3.5-10-.5z"/>`; }).join('');

// By the frame: a crate of ball bungees, a mallet, and coffee. Build starts at six.
function kit() {
  const [x, y] = see([-0.78, 0, 5.75]);
  let holes = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) holes += `M${4.5 + c * 8.2} ${-33 + r * 10}h4.600v5.600h-4.600z`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) holes += `M${57.5 + c * 6.4} ${n1(-35 + r * 10 - c * 2.4)}l3.8-1.400v5.600l-3.8 1.400z`;
  const loop = (a, b, c) => `<path class="bd-loop" d="M${a} ${b}q-7-12 1-15 8 1 1 15"/><circle class="${c}" cx="${a}" cy="${b}" r="3.8"/>`;
  return `<g transform="translate(${n1(x)} ${n1(y)})">
<path class="gd-contact" d="M-4-1L52 3 86-11 98-4 60 17-6 13z"/>
${fill('bk-eye', 'M0-40L22-49H77L54-40z')}${loop(20, -41, 'bk-eye')}${loop(46, -42, 'bk-eye')}${loop(33, -40, 's-red')}${loop(58, -43, 'bk-eye')}${loop(11, -40, 'bk-eye')}
${fill('jg-a', 'M0-40H54V0H3Q0 0 0-3z')}${fill('jg-b', 'M54-40L77-49V-10L54 0z')}${fill('bk-eye', holes)}<path class="jg-l" stroke-width="1.8" d="M1-40H54L77-49"/>
<g transform="translate(-34 3)"><path class="gd-contact" d="M-12-1q14-6 34 0l6 9q-20 5-40 0z"/>${fill('bk-guard', 'M-9-47q0-4 4-4H8q4 0 4 4V-2q0 3-4 3H-5q-4 0-4-3z')}${fill('bk-guard-lo', 'M5-51h3q4 0 4 4V-2q0 3-4 3H3q3-20 2-52z')}${fill('bk-steelfill', 'M-7-62q0-3 3-3H7q3 0 3 3v9H-7z')}<path class="bk-lo" stroke-width="1.6" d="M-7-56H10"/><path class="bk-hi" stroke-width="2" d="M-5.5-46V-6"/>
<path class="bk-dark" stroke-width="3" d="M12-40q9 1 9 10t-9 12"/></g>
<g transform="translate(-68 9)"><path class="gd-contact" d="M-10-1q12-5 28 0l5 8q-16 4-34 0z"/><path class="bd-mug-h" d="M8-14q8-1 8 4t-8 5"/>${fill('bd-mug', 'M-9-18H9V-2Q9 1 5 1H-5Q-9 1-9-2z')}<ellipse class="bk-eye" cx="0" cy="-18" rx="9" ry="2.6"/><path class="steam" d="M-2-24c-7-9 7-13 0-24s5-10 2-16M4-25c-5-7 5-10 0-18"/></g></g>`;
}

// The sun coming up, behind the hills.
const RISE = CAM.x + (CAM.f * SUN.x) / SUN.z;
const sky = () => backdrop(false).replace('<path class="h1"', `<g transform="translate(99 0)"><circle cx="${n1(RISE)}" cy="205" r="120" fill="url(#cs-glow)"/><circle class="gd-night bd-sun" cx="${n1(RISE)}" cy="222" r="24"/><circle class="gd-day bd-sun-day" cx="${n1(RISE)}" cy="206" r="24"/></g>$&`);

export const build = {
  box: '56 14 636 402',
  alt: 'Drawing: build week at sunrise. One pipe shade stands finished with the camp flag flying, and someone kneels to drill its foot to the ground. In front, a second shade with a red cloth is half up: its legs are in along one side and the other side still rests on the desert floor. A camper in a hat and bandana carries the last three legs over. A crate of bungees, a flask and a steaming mug stand ready.',
  draw: () => `${DEFS}<defs><linearGradient id="bd-glow" gradientUnits="userSpaceOnUse" x1="120" y1="330" x2="420" y2="130"><stop offset="0" class="bd-g0"/><stop offset="1" class="bd-g1"/></linearGradient><linearGradient id="bd-roof" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="bd-g1"/><stop offset="1" class="bd-g0"/></linearGradient></defs>
<g transform="translate(-99 0)">${sky()}</g>
${grain('gr-d', 8, 260, [40, HORIZON + 50, 700, 420], (u, v) => 0.3 + v * 0.6)}${trailer()}${pins()}${standing()}${rising()}${carrier()}${kit()}`
};
