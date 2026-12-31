// A camper with a presence, in the dust storm and at the radio: long braids
// with bells in them, a bandana, and a sleeveless army overall hung with
// things. Drawn after someone in camp, as a character and not a portrait.

import { n1 } from '../camp-scene.js';

export const line = (cls, w, d) => `<path class="${cls}" stroke-width="${w}" d="${d}"/>`;

// A smooth curve through points: where it is and which way it runs, every `step`.
function walk(pts, step) {
  const all = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
    const c = (k, t) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3);
    for (let t = 0; t < 1; t += 0.02) all.push([c(0, t), c(1, t)]);
  }
  all.push(pts.at(-1));
  const out = [];
  let left = 0;
  for (let i = 1; i < all.length; i++) {
    const [dx, dy] = [all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]];
    left -= Math.hypot(dx, dy);
    if (left <= 0) { out.push([...all[i], (Math.atan2(dy, dx) * 180) / Math.PI]); left += step; }
  }
  return out;
}

/** A plait through `pts`, `w` wide, thinner at the end: lobes laid over each other from both sides. */
export function braid(pts, w) {
  const at = walk(pts, w * 0.52);
  const lobes = at.map(([x, y, a], i) => {
    const k = (w / 10) * (1 - (0.38 * i) / at.length);
    const s = i % 2 ? 1 : -1;
    return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${n1(k * 100) / 100} ${n1(k * 100 * s) / 100})"><path class="of-hair" d="M-6 1C-5-6 3-7 8-2 9 1 6 4 1 4-3 4-6 4-6 1z"/><path class="of-hair-l" d="M-4-1.500C-2-4.600 2-5 6-2M-3 1.300C0-1 3-1 6 1"/></g>`;
  }).join('');
  const [x, y, a] = at.at(-1);
  const k = w / 13;
  // Tied off, with the loose end past the tie.
  return `${lobes}<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${n1(k * 100) / 100})"><path class="of-hair" d="M0-3C8-6 14-3 22-5 18 0 20 3 21 5 13 3 7 6 0 3z"/><path class="of-tie" d="M-2-4h5v8h-5z"/></g>`;
}

/** The things that hang off it. 0,0 is where each is clipped on. */
export const hung = {
  bell: `${line('of-metal', 1.4, 'M0 0V7')}<circle class="of-silver" cx="0" cy="13" r="6.500"/>${line('of-dark', 1.3, 'M-6 13.500H6M0 14v5')}${line('of-shine', 1.4, 'M-3.500 10q1.500-2.500 4-2.500')}`,
  ring: `${line('of-metal', 2.2, 'M-4 3q0-4 4-4t4 4v13q0 4-4 4t-4-4z')}${line('of-gold', 2, 'M-2 19l-4 15M-6 34a3 3 0 1 0 1 0M2 19l3 12M5 31v5h3')}`,
  feather: `${line('of-dark', 1.4, 'M0 0V12')}<path class="of-quill" d="M0 10C8 18 9 34 1 52C-8 38-8 20 0 10z"/>${line('of-bar', 2.6, 'M-5 22L6 19M-6 30L7 27M-5 38L6 35')}${line('of-dark', 1, 'M0 12Q1 32 1 50')}`,
  tooth: `${line('of-dark', 1.6, 'M0 0V9')}<path class="of-bone" d="M-4 8h8q2 9-3 20Q-6 18-4 8z"/><path class="of-gold-f" d="M-5 7H5v4H-5z"/>`,
  cup: `${line('of-metal', 1.8, 'M0-1q-4 4 0 8 4-4 0-8')}<g transform="translate(0 6) rotate(14)">${line('of-cup-h', 3, 'M0 3Q10-1 9 9T-1 15')}<path class="of-cup" d="M-21-2H-1V19q0 3-3 3H-18q-3 0-3-3z"/><path class="of-rim" d="M-22-4H0v3.500H-22z"/>${line('of-shine', 1.8, 'M-17 4V16')}</g>`,
  tag: `${line('of-metal', 1.3, 'M0 0V6')}<path class="of-gold-f" d="M-6 6H6V24L0 29-6 24z"/>${line('of-dark', 1.2, 'M-3 12H3M-3 16H3M-3 20H3')}`,
  lamp: `${line('of-metal', 1.4, 'M0 0V3M-7 14Q-7 3 0 3T7 14')}<path class="of-metal-f" d="M-7 12H7l-2-5H-5zM-8 28H8v6H-8z"/><path class="of-glass" d="M-6 12H6l1 16H-7z"/><path class="of-flame" d="M0 17q4 6 0 10-4-4 0-10z"/>`
};
export const hang = (what, x, y, swing = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${swing}) scale(${k})">${hung[what]}</g>`;

/** A sewn-on patch. */
export const patch = (x, y, turn, cls, art, k = 1) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})"><rect class="${cls}" x="-11" y="-11" width="22" height="22" rx="3"/><rect class="of-stitch" x="-9" y="-9" width="18" height="18" rx="2"/>${art}</g>`;
export const POT = '<path class="of-pale" d="M-4 4Q-7-3 0-4T4 4zM4 0l4-3-1 5-3 1zM-5-2q-4 0-2 4l2 0zM-1-6h2v2h-2z"/>';
export const SUN = '<circle class="of-gold-f" r="3.500"/><path class="of-gold" stroke-width="1.500" d="M0-7v1.500M0 5.500V7M-7 0h1.500M5.500 0H7M-5-5l1 1M4 4l1 1M-5 5l1-1M4-4l1-1"/>';

/** The flowers on a bandana. */
export const blooms = (list) => list.map(([x, y, k = 1]) => `<path class="of-bloom" stroke-width="${n1(1.3 * k)}" d="${[0, 45, 90, 135].map((a) => { const [c, s] = [Math.cos((a * Math.PI) / 180) * 3.6 * k, Math.sin((a * Math.PI) / 180) * 3.6 * k]; return `M${n1(x - c)} ${n1(y - s)}L${n1(x + c)} ${n1(y + s)}`; }).join('')}"/>`).join('');
