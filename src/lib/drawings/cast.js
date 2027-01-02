// The camp's cast: campers seen from the front, to put in any drawing. Most are
// drawn after people in camp, as characters and not portraits (a hat, a coat, a
// pair of glasses); the last four campers are made up. Never name them, here or in a
// drawing. The two robots belong to the trash fence (lost.js) and nowhere else.
//
// figure('khaki', { at: [x, y], k, pose, turn, tilt, arms }) draws one of them.
// 0,0 is the middle of the face; the shoulders are at 58, the hips at 138.
// The patterns they wear are in CAST_DEFS, which a drawing puts in once.

import { n1 } from '../camp-scene.js';
import { braid, blooms, hang, line, patch, POT, SUN } from './outfit.js';

const p = (cls, d, more = '') => `<path class="${cls}" d="${d}"${more}/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
const both = (t) => `${t}<g transform="scale(-1 1)">${t}</g>`;

const petals = (x, y, r, cls, mid) => `${[0, 72, 144, 216, 288].map((a) => dot(cls, n1(x + r * Math.sin((a * Math.PI) / 180)), n1(y - r * Math.cos((a * Math.PI) / 180)), n1(r * 0.68))).join('')}${dot(mid, x, y, n1(r * 0.55))}`;
const heart = (x, y, k) => `<path class="ct-red" transform="translate(${x} ${y}) scale(${k})" d="M0 5C-7 0-5-5-2.500-5-1-5 0-3.500 0-2.500 0-3.500 1-5 2.500-5 5-5 7 0 0 5z"/>`;
const pattern = (id, w, h, inner) => `<pattern id="ct-${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${inner}</pattern>`;

// The shapes a face can have.
const SHAPES = {
  oval: 'M-20-9C-21-31 21-31 20-9C20 5 18 14 11.500 21.500C5 27.500-5 27.500-11.500 21.500C-18 14-20 5-20-9z',
  broad: 'M-21.500-9C-22-31 22-31 21.500-9C22.800 6 21.500 16 15 23C7.500 28.500-7.500 28.500-15 23C-21.500 16-22.800 6-21.500-9z',
  long: 'M-19-9C-20-31 20-31 19-9C19.200 7 17.500 17 11 24C5 29.500-5 29.500-11 24C-17.500 17-19.200 7-19-9z',
  soft: 'M-19-9C-20-31 20-31 19-9C19 3 16.500 12 9.500 20C4 25.500-4 25.500-9.500 20C-16.500 12-19 3-19-9z'
};

export const CAST_DEFS = `<defs>${Object.entries(SHAPES).map(([n, d]) => `<clipPath id="ct-face-${n}"><path d="${d}"/></clipPath>`).join('')}

${pattern('leopard', 22, 20, `<rect class="ct-tan" width="22" height="20"/><path class="ct-spot" d="M3 4q3-3 6 0M3 6q1 3 4 2M14 13q3-3 6 1M14 15q1 4 5 2M13 3q2-2 4 0M4 15q2-2 4 1M10 10h0M20 7h0M1 11h0M11 18h0"/>`)}
${pattern('sequin', 13, 12, '<rect class="ct-violet" width="13" height="12"/><path class="ct-sq1" d="M2 2h2M8 5h2M4 9h1"/><path class="ct-sq2" d="M6 1h1M1 6h2M10 10h2"/><path class="ct-sq3" d="M11 2h0M6 7h0M1 11h0"/>')}
${pattern('hearts', 40, 38, `<rect class="ct-cream" width="40" height="38"/>${heart(8, 8, 1)}${petals(28, 12, 4.6, 'ct-pink', 'ct-gold')}${petals(10, 28, 4.6, 'ct-violet-l', 'ct-gold')}${heart(29, 30, 0.8)}${heart(20, 20, 0.45)}`)}
${pattern('mandala', 26, 26, '<rect class="ct-blue" width="26" height="26"/><circle class="ct-lace" cx="13" cy="13" r="9"/><circle class="ct-lace" cx="13" cy="13" r="5"/><path class="ct-lace" d="M13 2v6M13 18v6M2 13h6M18 13h6M5 5l4 4M17 17l4 4M21 5l-4 4M9 17l-4 4"/><circle class="ct-gold" cx="13" cy="13" r="1.800"/><circle class="ct-lace" r="4"/><circle class="ct-lace" cx="26" r="4"/><circle class="ct-lace" cy="26" r="4"/><circle class="ct-lace" cx="26" cy="26" r="4"/>')}
${pattern('camo', 34, 30, '<rect class="ct-camo" width="34" height="30"/><path class="ct-camo-1" d="M2 4q8-4 13 1 2 5-5 6-9 0-8-7zM20 17q9-3 12 3-2 6-9 4-6-2-3-7z"/><path class="ct-camo-2" d="M19 4q7-2 9 3-3 4-8 2-4-2-1-5zM5 18q6-2 9 3 0 5-6 4-6-2-3-7z"/>')}
${pattern('swirl', 30, 30, '<rect class="ct-ink-f" width="30" height="30"/><path class="ct-swirl" d="M15 15a3 3 0 0 1 4 2 5.500 5.500 0 0 1-9 2 8 8 0 0 1 4-12 10 10 0 0 1 12 8M0 2a6 6 0 0 1 5-4M30 29a6 6 0 0 1-7 0"/><path class="ct-swirl-2" d="M3 22q3 5 8 6M22 4q5 2 6 6"/>')}
${pattern('jungle', 34, 32, '<rect class="ct-jungle" width="34" height="32"/><path class="ct-leaf-1" d="M4 16Q6 4 16 2 14 13 4 16zM18 28Q20 16 31 15 29 26 18 28z"/><path class="ct-leaf-2" d="M20 10Q24 2 33 4 29 11 20 10zM2 28Q5 20 13 21 11 28 2 28z"/><path class="ct-red" d="M12 16q5-4 7 0-3 4-7 0z"/><path class="ct-gold" d="M26 11q3 0 3 3-3 1-3-3zM5 7q3 0 3 3-3 0-3-3z"/><path class="ct-leaf-l" d="M5 15L14 4M19 27L29 17"/>')}
${pattern('crochet', 12, 10, '<rect class="ct-cream" width="12" height="10"/><path class="ct-knit-1" d="M0 5q3-5 6 0t6 0M0 10q3-5 6 0t6 0M6 0v2"/>')}
${pattern('daisy', 26, 24, `<rect class="ct-teal" width="26" height="24"/>${petals(7, 7, 3.2, 'ct-cream', 'ct-gold')}${petals(20, 18, 3.2, 'ct-cream', 'ct-gold')}<path class="ct-leaf-l" d="M17 4q3 1 4 4M3 17q3 1 4 4"/>`)}
${pattern('stars', 24, 22, '<rect class="ct-pink" width="24" height="22"/><path class="ct-gold" d="M6 2l1.300 2.700 3 .4-2.200 2 .6 3L6 8.700 3.300 10.100l.6-3-2.200-2 3-.4zM18 12l1.300 2.700 3 .4-2.200 2 .6 3-2.700-1.400-2.700 1.400.6-3-2.200-2 3-.4z"/><path class="ct-dots-w" d="M16 4h0M5 16h0M21 7h0"/>')}
</defs>`;

/* ------------------------------------------------------------------ faces */

// Open eyes, with the lid a little lower when they smile. `lash` adds lashes.
function eyes(iris, { lash = false, smile = false } = {}) {
  if (lash) smile = false;
  const one = `${p('ct-white', smile ? 'M3.800-.6Q8.500-5.600 13.400-1.200 9 1 3.800-.6z' : 'M3.800-.8Q8.500-6.800 13.400-1.400 9 2.400 3.800-.8z')}${dot(`ct-eye-${iris}`, 8.7, -2, 2.700)}${dot('ct-dark', 8.7, -2, 1.300)}${line('ct-lash', lash ? 1.8 : 1.5, smile ? 'M3.400-.6Q8.500-6.200 13.800-1.400' : 'M3.400-.8Q8.500-7.400 13.800-1.600')}${lash ? line('ct-lash', 1.2, 'M13.200-1.800l2.400-1.300M12-3.400l1.800-1.700') : ''}`;
  const art = `${both(one)}<path class="ct-glint" stroke-width="1.300" d="M9.500-3h0M-8-3h0"/>`;
  return lash ? `<g transform="translate(0 .4) scale(1.1 1.18)">${art}</g>` : art;
}
const lips = { grin: p('ct-lip', 'M-9 10.900Q-3.500 9.600 0 10.800 3.500 9.600 9 10.900 7.500 21 0 21.600-7.500 21-9 10.900z'), smile: p('ct-lip', 'M-7 13Q-3 10.800 0 12.200 3 10.800 7 13 4 18.600 0 18.600-4 18.600-7 13z') };
const mouths = {
  grin: `${p('ct-mouth', 'M-8.500 11.300Q0 13.800 8.500 11.300 7 20 0 20.300T-8.500 11.300z')}${p('ct-white', 'M-7.800 12Q0 14.400 7.800 12 7 16.600 0 17.400T-7.800 12z')}`,
  smile: `${line('ct-line', 1.5, 'M-7 13Q0 17.200 7 13')}${line('ct-line ct-soft', 0.9, 'M-2.500 19.500Q0 20.500 2.500 19.500')}`,
  tale: `${p('ct-mouth', 'M-6 12Q0 9.500 6 12 7 22 0 22.500-7 22-6 12z')}${p('ct-white', 'M-5 12.400Q0 10.800 5 12.400L4.500 14.500H-4.500z')}`
};
const nose = (w = 3.2) => `${line('ct-line ct-soft', w < 3.1 ? 1.1 : 1.3, `M-${w} 6.200Q-${n1(w * 0.5)} 8.600 0 8.400T${w} 6.200`)}${line('ct-nose', 1.8, 'M1.200-2Q2.600 2 3 4.500')}`;
const brows = (w = 2.2, y = 0, arch = 3.4) => both(line('ct-brow', w, `M4.500 ${n1(-9.400 + y)}Q9.500 ${n1(-9 - arch * 0.8 + y)} 14.200 ${n1(-7.400 + y)}`));
const blush = both('<circle class="ct-blush" cx="13" cy="7.500" r="4.600"/>');
const tash = p('ct-hair', 'M0 7.800C4 6.300 9 8 11.500 13.600 8 12.800 4 11.600 0 11.400-4 11.600-8 12.800-11.500 13.600-9 8-4 6.300 0 7.800z');
const beard = (top = 3) => p('ct-hair', `M-21 ${top - 4}C-21.800 8-20.500 16-14 23.500-7 30.500 7 30.500 14 23.500 20.500 16 21.800 8 21 ${top - 4} 19.500 ${top + 3} 17.500 ${top + 6} 12.500 9.500 7 6.800-7 6.800-12.500 9.500-17.500 ${top + 6}-19.500 ${top + 3}-21 ${top - 4}z`);
const stubble = (cls = 'ct-stub') => p(cls, 'M-20 2C-20 12-17 19-11 24-5 29 5 29 11 24 17 19 20 12 20 2 17 9 12 9.500 8 8H-8C-12 9.500-17 9-20 2z');
const glassBig = `${both('<path class="ct-lens" d="M1.500-9.500Q10-12.500 19.500-9 20 5 13.500 8 4 8.500 2 2z"/><path class="ct-frame" stroke-width="2.500" d="M1.500-9.500Q10-12.500 19.500-9 20 5 13.500 8 4 8.500 2 2z"/>')}${line('ct-frame', 2.2, 'M-1.800-5Q0-6.500 1.800-5')}${line('ct-glint', 1.2, 'M5-7.500l4-.8M-15-7.500l4-.8')}`;
const glassBox = both('<rect class="ct-lens" x="2.300" y="-7.500" width="14.500" height="10.500" rx="3"/><rect class="ct-wire" x="2.300" y="-7.500" width="14.500" height="10.500" rx="3"/>') + line('ct-wire', 1.7, 'M-2.300-4.500Q0-6 2.300-4.500M16.800-4.500l4-1M-16.800-4.500l-4-1');
const shades = `${p('ct-shades', 'M-18.500-7H18.500L17 1Q16 3 13.500 3H6Q3.500 3 2.500 0L1.500-3H-1.500L-2.500 0Q-3.500 3-6 3H-13.500Q-16 3-17 1z')}${line('ct-shades-l', 2, 'M-21-6H21')}${line('ct-glint', 1.4, 'M-14-4l4 4M6-4l4 4')}`;
const headlamp = (y) => `<rect class="ct-dark" x="-9" y="${y - 6}" width="18" height="12" rx="5"/><ellipse class="ct-lamp" cx="0" cy="${y}" rx="6" ry="4.200"/>${line('ct-glint', 1.2, `M-3 ${y - 1.5}q2-1.500 4-1`)}`;
const cap = (cls, lo) => `${p(cls, 'M-22-9C-25-41 25-41 22-9 12-15-12-15-22-9z')}${line('ct-edge', 1.1, 'M0-33.500V-14M-12-31Q-16-22-15-12M12-31Q16-22 15-12')}${p(lo, 'M-20-12Q0-22 20-12 27-6 25-2.500 14-10.500 0-10.500T-25-2.500Q-27-6-20-12z')}<circle class="${lo}" cy="-33.500" r="2"/>`;
const curl = (list) => list.map(([x, y, r]) => `<circle class="ct-hair" cx="${x}" cy="${y}" r="${r}"/>`).join('');
const curlLines = (list) => line('ct-hair-l', 1.3, list.map(([x, y, r]) => `M${n1(x - r * 0.5)} ${n1(y + r * 0.2)}a${n1(r * 0.55)} ${n1(r * 0.55)} 0 1 1 ${n1(r * 0.9)} ${n1(r * 0.2)}`).join(''));
const beads = (n, drop, cls, r = 2.2, x0 = 12, y0 = 42) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1); return dot(cls, n1(-x0 + 2 * x0 * t), n1(y0 + drop * 4 * t * (1 - t)), r); }).join('');

// A fur collar: one long pelt down each side, its edge all points.
const fur = (() => {
  const spine = [[-9, 38, 8], [-17, 40, 11], [-24, 47, 13], [-27, 57, 13], [-27, 67, 13], [-25, 77, 12], [-23, 87, 10], [-20, 95, 6]];
  const edge = (s) => spine.map(([x, y, w], i) => { const [a, b] = [spine[Math.max(0, i - 1)], spine[Math.min(spine.length - 1, i + 1)]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const [nx, ny] = [((b[1] - a[1]) / l) * s, (-(b[0] - a[0]) / l) * s]; const [dx, dy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return [[x + nx * w * 0.62, y + ny * w * 0.62], [x + nx * w * 1.05 + dx * 5, y + ny * w * 1.05 + dy * 5]]; });
  const pts = [...edge(-1).flat(), [-17, 102], ...edge(1).reverse().flatMap(([a, b]) => [b, a])];
  return both(`${p('ct-fur', `M${pts.map((q) => q.map(n1).join(' ')).join('L')}z`)}${line('ct-fur-l', 1.4, 'M-15 37l-4 6M-23 43l0 7M-28 53l3 6M-22 55l2 6M-28 64l3 6M-22 67l2 6M-26 75l3 6M-21 80l1 6')}`);
})();

/* -------------------------------------------------------------------- cast */

// hair: the colours (ct-h-… in drawings.css). behind: behind the body. back:
// behind the head. jaw: a beard, which stays put when the face turns. face: on
// the skin, turning with it. top: hair or hat. wear: over the shirt.
// `fem` gives a slimmer body with a waist.
const scoop = (y = 66, x = 21) => p('ct-skin-f', `M-${x} 42Q-${x - 2} ${y} 0 ${y}T${x} 42L11 34H-11z`);
const hoops = (r = 5) => both(`<circle class="of-gold" stroke-width="1.700" cx="20.500" cy="${7 + r}" r="${r}"/>`);

const CAST = {
  braids: {
    hair: 'black', skin: 'tan', shape: 'oval', cloth: ['ct-army'], sleeve: 'none', legs: 'ct-army', shoe: 'ct-dark', mouth: 'grin',
    jaw: () => stubble(),
    face: () => `${p('ct-stub ct-stub-2', 'M-10 11Q-6 7.500 0 9 6 7.500 10 11 5 9.800 0 10.300-5 9.800-10 11zM-5 22Q0 20.800 5 22 4 27 0 27.300-4 27-5 22z')}${brows(3, 0.4, 3.8)}${eyes('brown', { smile: true })}${nose(3.8)}`,
    top: () => `${p('ct-band', 'M-22.500-8C-26-39 26-39 22.500-8 10-16-10-16-22.500-8z')}${line('ct-band-l', 1.6, 'M-20-14Q0-24 20-14M-16-22Q0-31 16-22')}${[[-15, -15, 10], [-5, -19, -25], [6, -18, 20], [15, -14, -15], [-10, -26, 30], [3, -28, 0], [13, -23, 40]].map(([x, y, a]) => `<path class="ct-cream-l" stroke-width="1.100" transform="translate(${x} ${y}) rotate(${a})" d="M3-1.800C1.500-3.400-3-2-3 .6-3 3 1.200 3.400 2 1.200 2.400-.4 1.200-1 3-1.800zM-.8 .8h0"/>`).join('')}`,
    wear: () => `${p('ct-cream', 'M-13 36Q0 60 13 36L20 44Q12 74 0 82-12 74-20 44z')}${blooms([[-8, 54, 0.9], [7, 58, 0.9], [0, 70, 0.8]])}${beads(9, 15, 'of-wood', 2.4, 13, 44)}
${line('of-stitch-l', 1, 'M-22 46Q-13 76 0 84 13 76 22 46M0 86V136')}${p('of-suit-2', 'M-37 78h22v9l-11 5-11-5zM15 78h22v9l-11 5-11-5z')}${patch(26, 104, 6, 's-red', SUN, 0.8)}${patch(-26, 106, -5, 'of-blue', POT, 0.8)}
${braid([[-23, 2], [-24, 32], [-21, 56], [-24, 88]], 9)}${braid([[23, 2], [24, 32], [21, 56], [25, 84]], 9)}${hang('bell', -23, 52, 6, 0.7)}${hang('bell', 23, 48, -6, 0.7)}${hang('feather', -40, 62, 8, 0.7)}${hang('tag', 40, 62, -6, 0.8)}${hang('ring', 34, 90, 0, 0.6)}`
  },
  porkpie: {
    hair: 'brown', shape: 'broad', cloth: ['ct-blue', 'mandala'], sleeve: 'short', legs: 'ct-cream', shoe: 'ct-dark', mouth: 'grin',
    jaw: () => `${beard(0)}${p('ct-beard-2', 'M-9 21.500Q-5 19.500 0 20.500 5 19.500 9 21.500 8 28 0 28.700-8 28-9 21.500z')}`,
    face: () => `${brows(2.6, 0.6, 2.4)}${eyes('green', { smile: true })}${nose(3.8)}`,
    top: () => `${p('ct-hair', 'M-22.500 0L-22-14H-18L-19.500-5zM22.500 0L22-14H18L19.500-5z')}${p('ct-felt', 'M-18-15Q-20-36-16-38 0-34 16-38 20-36 18-15z')}${p('ct-felt-lo', 'M-18.500-22Q0-16 18.500-22L18.500-13H-18.500z')}${p('ct-felt', 'M-28-15Q-14-19 0-18 14-19 28-15 25-8 0-9.500-25-8-28-15z')}${line('ct-edge', 1.2, 'M-26-14Q0-9 26-14')}${headlamp(-25)}`,
    wear: () => `${p('ct-skin-f', 'M-11 36L0 60 11 36z')}${p('ct-cream', 'M-11 38L0 62-7 68-20 44zM11 38L0 62 7 68 20 44z')}${line('ct-cord', 1.6, 'M-9 42Q-6 66 0 72 6 66 9 42')}${dot('of-wood', 0, 78, 6)}${line('ct-cream-l', 1.2, 'M0 76v3l-2 4M0 79l2 4M0 77l-2.500-2.500M0 77l2.500-2.500M0 74h0')}${line('ct-line ct-soft', 1.2, 'M0 86V136')}`
  },
  tiedye: {
    hair: 'grey', shape: 'broad', cloth: ['ct-ink-f'], sleeve: 'short', legs: 'ct-sand', shoe: 'ct-dark', mouth: 'grin',
    face: () => `${brows(2, 0.4, 2.6)}${eyes('blue', { smile: true })}${glassBox}${nose(3.8)}`,
    top: () => `${line('ct-cord', 1.3, 'M-20-6Q-19 22-3 33M20-6Q19 22 3 33')}${dot('of-wood', 0, 34, 2.6)}${p('ct-sand', 'M-19-14Q-19-38-8-38H8Q19-38 19-14z')}${p('ct-sand-lo', 'M-19.500-19Q0-25 19.500-19V-13H-19.500z')}${p('ct-sand', 'M-19-17Q0-23 19-17L32-5Q28-2 21-8 0-14-21-8-28-2-32-5z')}${line('ct-edge', 1, 'M-28-6Q-20-12-17-13 0-17 17-13 20-12 28-6')}${line('ct-line ct-soft', 1, 'M-10-33h0M10-33h0M0-37v13')}`,
    wear: () => `${[['ct-red', 0], ['ct-orange', 7], ['ct-gold', 13], ['ct-cream', 19]].map(([cls, dy]) => p(cls, `M-50 ${64 + dy}Q-34 ${74 + dy}-24 ${92 + dy}-12 ${118 + dy} 0 ${128 + dy} 12 ${118 + dy} 24 ${92 + dy} 34 ${74 + dy} 50 ${64 + dy}V150H-50z`)).join('')}${p('ct-violet-l', 'M-50 92Q-30 110-16 142H-50zM50 92Q30 110 16 142H50z')}${p('ct-pink', 'M-16 142Q0 152 16 142V150H-16z')}${p('ct-orange', 'M0 76Q-14 58-20 68-20 80-6 80-14 84-12 92-4 92 0 82 4 92 12 92 14 84 6 80 20 80 20 68 14 58 0 76z')}${line('ct-ink', 2, 'M0 70V92')}${line('ct-cord', 1.2, 'M-12 41Q-6 58 0 62 6 58 12 41')}`, clipWear: true
  },
  cook: {
    hair: 'greybrown', shape: 'broad', cloth: ['ct-cream'], sleeve: 'short', legs: 'ct-sand', shoe: 'ct-dark', mouth: 'grin',
    jaw: () => stubble('ct-stub-w'),
    face: () => `${nose(3.8)}${shades}`,
    top: () => `${p('ct-hair', 'M-22-2C-27-29-14-38 4-37 21-37 26-22 22-2 21-9 20-14 17-17 13-15 9-20 4-22 0-14-8-13-14-18-18-15-21-9-22-2z')}${line('ct-hair-l', 1.3, 'M-15-24Q-6-32 6-31M-6-20Q0-28 12-27M12-22Q17-24 19-18')}`,
    wear: () => `${line('ct-edge', 1.3, 'M-13 40Q0 53 13 40')}<g transform="translate(0 88)"><circle class="ct-ring" r="15"/>${p('ct-blue', 'M-12 5H12L8 12H-8z')}${p('s-red', 'M-1-11V3H-9z')}${p('ct-violet-l', 'M1-11V3H10z')}</g>`
  },
  leopard: {
    hair: 'ash', shape: 'broad', cloth: ['ct-tan', 'leopard'], sleeve: 'long', legs: 'ct-panel', shoe: 'ct-dark', mouth: 'grin',
    face: () => `${brows(2.2, 0.6, 2.4)}${eyes('blue', { smile: true })}${nose(3.6)}`,
    top: () => `${p('ct-hair', 'M-21.800-3C-24-16-22-24-17-29L-15-34-10-32-7-38-2-34 3-40 6-34 12-37 13-31 18-31 18-26C23-20 23.500-12 21.800-3 20.500-9 20-14 17-18 8-22-8-22-17-18-20-14-20.500-9-21.800-3z')}${line('ct-hair-l', 1.2, 'M-12-27l2-5M-4-28l2-6M4-28l2-6M11-26l2-5')}`,
    wear: () => `${p('ct-panel', 'M-13 37Q0 48 13 37L20 140H-20z')}${line('of-gold', 1.6, 'M-10 43Q-8 72 0 80 8 72 10 43')}${dot('of-gold-f', 0, 86, 7.5)}${line('ct-line', 1, 'M0 82.500a3.500 3.500 0 1 0 .1 0M0 86h0')}${fur}`
  },
  horns: {
    hair: 'violet', fem: true, shape: 'soft', cloth: ['ct-cream', 'hearts'], sleeve: 'long', legs: 'ct-red', shoe: 'ct-panel', mouth: 'smile',
    back: () => `${p('ct-hair', 'M-20-14C-25 2-25 14-22 24-17 26-14 20-14 12H14C14 20 17 26 22 24 25 14 25 2 20-14z')}<circle class="ct-hair" cx="-11" cy="-31" r="9"/><circle class="ct-hair" cx="11" cy="-31" r="9"/>${line('ct-hair-l', 1.2, 'M-16-33q4-5 9-2M6-35q5-3 9 2')}`,
    face: () => `${blush}${brows(1.8, 0, 3.6)}${eyes('blue', { lash: true })}${nose(2.8)}`,
    top: () => `${p('ct-hair', 'M-21 1C-26-39 26-39 21 1 20-5 18.500-9 16.500-12 9-9 2-10-3-14-7-10-12-8-16.500-9-18.500-6-20-4-21 1z')}${line('ct-hair-l', 1.3, 'M-3-15Q-8-24-4-31M4-12Q-1-22 2-32M10-11Q7-22 8-31M-10-10Q-15-20-11-28M16-13Q15-22 14-27')}${both(`${p('ct-plum', 'M3-29Q5-45 16-49 21-42 15-35 21-34 19-28 11-24 3-29z')}${line('ct-check', 1.1, 'M5-30Q9-39 15-44M6-29Q12-32 17-31')}`)}<circle class="ct-gold" cy="-29" r="3"/>${hoops(3.4)}`,
    wear: () => `${scoop(58, 18)}${line('ct-edge', 1.2, 'M-17 44Q-15 59 0 59T17 44')}${line('of-gold', 1.2, 'M-10 41Q0 54 10 41')}`
  },
  linen: {
    hair: 'brown', body: 0.93, shape: 'oval', cloth: ['ct-cream'], sleeve: 'long', legs: 'ct-ink-f', shoe: 'ct-boot', mouth: 'grin',
    face: () => `${p('ct-hair', 'M-5 22Q0 20.500 5 22 5 28.500 0 29-5 28.500-5 22z')}${p('ct-hair ct-thin', 'M0 8C4 7 8 8.500 9.500 11.500 5 10.400 0 10.600-5 10.400-9.500 11.500-8 8.500-4 7 0 8z')}${brows(2.9, 0.6, 2.6)}${eyes('brown', { smile: true })}${nose(3.4)}`,
    top: () => `${p('ct-hair', 'M-21.500-2C-25-24-18-36-3-36 15-38 25-26 21.500-2 20.500-9 20-13 18-16 15-23 8-25 0-24-8-26-14-22-18-16-20-13-20.500-9-21.500-2z')}${line('ct-hair-l', 1.2, 'M-14-26Q-4-33 8-31M-8-27Q4-31 16-25')}`,
    wear: () => `${p('ct-sand', 'M-13 35Q0 43 13 35L14 42Q0 50-14 42z')}${p('ct-sand', 'M-5 46h10v46l-5 5-5-5z')}${line('ct-dots', 2.4, 'M0 55h0M0 67h0M0 79h0')}${line('ct-edge', 1.2, 'M-24 60Q-22 90-28 130M24 60Q22 90 28 130')}`
  },
  khaki: {
    hair: 'darkbrown', fem: true, shape: 'soft', cloth: ['ct-khaki'], sleeve: 'rolled', legs: 'ct-panel', shoe: 'ct-sand-lo', mouth: 'grin',
    back: () => p('ct-hair', 'M10-22Q28-21 28-6 27 6 21 9 23 0 17-8z'),
    face: () => `${brows(1.8, -3, 2.6)}${eyes('brown', { smile: true })}${glassBig}${nose(3)}`,
    top: () => `${p('ct-hair', 'M-20.500-3C-25-32 22-40 21-3 19.500-12 17-17 12-21 6-13-7-9-17-10-19.500-8-20.500-6-20.500-3z')}${line('ct-hair-l', 1.3, 'M12-23Q2-14-14-13M9-28Q-4-20-17-17M15-24q4 6 5 12')}${both(dot('of-gold-f', 20.5, 8, 2.8))}`,
    wear: () => `${p('ct-skin-f', 'M-10 36Q0 44 10 36L0 60z')}${line('of-gold', 1.5, 'M-9 41Q0 56 9 41')}${dot('of-gold-f', 0, 49.500, 2.2)}${p('ct-khaki-l', 'M-11 34L0 60-7 68-20 46zM11 34L0 60 7 68 20 46z')}${line('ct-edge', 1.2, 'M0 62V138')}${p('ct-khaki-l', 'M-28 72h17v14l-8.500 4-8.500-4zM11 72h17v14l-8.500 4-8.500-4z')}${line('ct-edge', 1.1, 'M-28 76.500h17M11 76.500h17')}${line('ct-dots', 2.2, 'M0 74h0M0 92h0M0 110h0')}`
  },
  longhair: {
    hair: 'darkbrown', body: 0.94, shape: 'long', cloth: ['ct-ink-f'], sleeve: 'short', legs: 'ct-camo', legPat: 'camo', shoe: 'ct-boot', mouth: 'smile',
    jaw: () => `<g class="ct-faint">${stubble()}</g>`,
    back: () => `<ellipse class="ct-hair" cy="-16" rx="18" ry="14"/>${p('ct-hair', 'M-20-18C-30-6-25 6-30 16-28 22-33 28-29 34-22 37-15 32-12 22H12C15 32 22 37 29 34 33 28 28 22 30 16 25 6 30-6 20-18z')}${line('ct-hair-l', 1.2, 'M-25 2Q-22 12-27 20-24 26-27 32M25 2Q22 12 27 20 24 26 27 32')}`,
    face: () => `${tash}${brows(3, 1, 2.4)}${eyes('brown')}${nose(3.4)}`,
    top: () => `${p('ct-hair', 'M1-29C-3-35-14-35-20-25-27-12-22 2-25 16-19 12-18 2-18-6-14-10-6-18 1-29zM1-29C5-35 15-35 21-25 27-12 22 2 25 16 19 12 18 2 18-6 15-10 7-18 1-29z')}${line('ct-hair-l', 1.3, 'M-3-30Q-16-26-21-8M5-30Q17-26 21-8M-9-27Q-16-20-19-8M10-27Q16-20 19-8')}`,
    wear: () => `${line('ct-grey-s', 1.4, 'M-13 40Q0 53 13 40')}${line('ct-grey-s', 1.1, 'M-20 70Q-14 90-22 120M22 74Q16 96 24 124')}`
  },
  fleece: {
    hair: 'grey', skin: 'light', shape: 'long', cloth: ['ct-cream', 'fleece'], sleeve: 'long', legs: 'ct-panel', shoe: 'ct-boot', mouth: 'grin',
    face: () => `${blush}${brows(1.6, 0, 2.6)}${eyes('blue', { smile: true })}${glassBox}${nose(3.2)}`,
    top: () => { const flap = (x) => `<path class="ct-furhat" stroke-width="9" d="M${x}-10V12"/><path class="ct-furhat-l" stroke-width="2" stroke-dasharray="2.500 3" d="M${x - 2.5}-10V14M${x + 2}-12V13"/>`; return `${flap(-21)}${flap(21)}${p('ct-furhat-f', 'M-24-9C-28-46 28-46 24-9 12-16-12-16-24-9z')}${line('ct-furhat-l', 2.2, 'M-22-19Q0-29 22-19M-20-27Q0-37 20-27M-13-34Q0-39 13-34')}${line('ct-furhat-l', 1.300, 'M-22-12l-2 4M-16-15l-1 4M-9-16.500l-1 4M-2-17v4M5-17l1 4M12-16l1 4M19-13l2 4')}${headlamp(-27)}`; },
    wear: () => `${p('ct-plum', 'M-13 35L0 62 13 35 18 42 2 78H-2L-18 42z')}${p('ct-skin-f', 'M-10 35Q0 44 10 35L0 56z')}${line('ct-edge', 1.300, 'M0 76V138')}${p('ct-cream', 'M-13 34C-26 38-28 50-22 58L-6 72-15 46zM13 34C26 38 28 50 22 58L6 72 15 46z')}`
  },
  curls: {
    hair: 'honey', shape: 'broad', cloth: ['ct-ink-f', 'swirl'], sleeve: 'long', legs: 'ct-panel', shoe: 'ct-boot', mouth: 'grin',
    jaw: () => `<g class="ct-h-copper">${beard(1)}</g>`,
    back: () => curl([[-24, -4, 10], [-28, -14, 10], [24, -4, 10], [28, -14, 10], [-24, 6, 7], [24, 6, 7]]),
    face: () => `<g class="ct-h-copper">${p('ct-hair', 'M0 7.800C4 6.800 8 8.300 10 12 5 10.600 0 10.700-5 10.600-10 12-8 8.300-4 6.800 0 7.800z')}</g>${blush}${brows(2.2, 0.4, 3)}${eyes('blue')}${nose(3.6)}`,
    top: () => { const c = [[-21, -19, 9], [-15, -29, 10], [-4, -35, 10.5], [8, -35, 10.5], [18, -28, 10], [22, -18, 9], [-9, -24, 8], [3, -25, 8], [13, -22, 7]]; return curl(c) + curlLines(c); },
    wear: () => `${p('ct-skin-f', 'M-10 36Q0 44 10 36L0 62z')}${p('ct-ink-f', 'M-11 34L0 62-7 70-21 46zM11 34L0 62 7 70 21 46z')}${line('ct-swirl', 1.2, 'M-11 36L0 62 11 36')}${beads(7, 11, 'ct-cream', 1.6, 9, 42)}${line('ct-edge', 1.2, 'M0 64V138')}`
  },
  green: {
    hair: 'black', shape: 'oval', cloth: ['ct-moss'], sleeve: 'short', legs: 'ct-teal', shoe: 'ct-boot', mouth: 'smile',
    jaw: () => `${p('ct-stub', 'M-20.500-4C-23-31 23-31 20.500-4 18-14 14-19 8-22Q0-25-8-22C-14-19-18-14-20.500-4z')}${beard(2)}`,
    face: () => `${p('ct-skin-f', 'M-6.500 12.600Q0 10.800 6.500 12.600 4.500 18 0 18T-6.500 12.600z')}${brows(2.6, -1.4, 2.2)}${eyes('brown')}${glassBox}${nose(3.6)}`,
    top: () => '',
    wear: () => `${line('ct-edge', 1.5, 'M-13 40Q0 53 13 40')}${line('ct-edge', 1.1, 'M-20 74Q-12 84-22 104M22 74Q16 92 22 110')}`
  },
  pinkcap: {
    hair: 'brown', skin: 'sun', shape: 'long', cloth: ['ct-jungle', 'jungle'], sleeve: 'short', legs: 'ct-cream', shoe: 'ct-dark', mouth: 'grin',
    back: () => p('ct-hair', 'M-20-8C-26 6-25 14-27 22-20 24-16 18-15 10H15C16 18 20 24 27 22 25 14 26 6 20-8z'),
    face: () => `${tash}${brows(2.6, 1.4, 2.2)}${eyes('green', { smile: true })}${nose(3.4)}`,
    top: () => cap('ct-pink', 'ct-pink-lo'),
    wear: () => `${p('ct-skin-f', 'M-10 36Q0 44 10 36L0 64z')}${p('ct-leaf-1', 'M-11 34L0 64-7 71-21 46zM11 34L0 64 7 71 21 46z')}${line('ct-edge', 1.2, 'M0 66V138M-11 36L0 64 11 36')}${line('ct-dots-w', 2.2, 'M2 78h0M2 96h0M2 114h0')}`
  },
  cap: {
    hair: 'brown', shape: 'oval', cloth: ['ct-ink-f'], sleeve: 'short', legs: 'ct-khaki', shoe: 'ct-dark', mouth: 'grin',
    face: () => `<g class="ct-faint-2">${p('ct-hair', 'M-6 21.500Q0 20 6 21.500 8 26 0 27.500-8 26-6 21.500zM-9.500 11.500Q-6 7.500 0 8.500 6 7.500 9.500 11.500 5 10.200 0 10.500-5 10.200-9.500 11.500z')}</g>${blush}${brows(2.8, 1.2, 2.4)}${eyes('blue', { smile: true })}${nose(3.6)}`,
    top: () => `${p('ct-hair', 'M-21-9L-20.500 2-17.500-4V-10zM21-9L20.500 2 17.500-4V-10z')}${cap('ct-cocoa', 'ct-cocoa-lo')}`,
    wear: () => `${line('ct-grey-s', 1.4, 'M-13 40Q0 53 13 40')}${line('ct-grey-s', 1.1, 'M-20 70Q-14 90-22 120M22 74Q16 96 24 124')}`
  },
  honey: {
    hair: 'honey', fem: true, shape: 'soft', cloth: ['ct-mist'], sleeve: 'none', legs: 'ct-olive', shoe: 'ct-boot', mouth: 'grin',
    behind: () => p('ct-hair', 'M-19-6C-26 20-28 44-27 70-18 76-8 72-6 60L10 40 20 46C26 30 24 10 19-6z'),
    back: () => p('ct-hair', 'M-19-14C-19-38 19-38 19-14 24 2 26 20 24 38 21 42 14 44 10 46L9 16H-9L-10 46H-24C-26 26-25 4-19-14z'),
    face: () => `${blush}${brows(1.9, 0, 3.4)}${eyes('blue', { lash: true })}${nose(2.7)}`,
    top: () => `${p('ct-hair', 'M3-31C-12-35-23-26-21-4-22 12-24 20-26 32-19 22-17 6-17-6-10-10-1-18 3-31zM3-31C15-34 23-24 21-4 22 12 23 20 24 30 18 22 17 6 17-7 11-12 6-20 3-31z')}${line('ct-hair-l', 1.3, 'M0-31Q-14-26-19-8M5-30Q16-25 19-8M-6-30Q-18-22-20-2')}${both(dot('of-gold-f', 19, 7, 1.700))}`,
    wear: () => `${scoop(68, 22)}${beads(13, 27, 'ct-orange', 2.5, 13, 42)}${dot('of-wood', 0, 70, 4)}${p('ct-hair', 'M-23 34C-28 52-26 74-29 96-22 102-13 98-12 86-9 66-12 50-14 34z')}${line('ct-hair-l', 1.3, 'M-20 40Q-22 66-24 92M-16 42Q-16 66-18 92')}`
  },
  bells: {
    hair: 'sandy', fem: true, shape: 'soft', cloth: ['ct-moss'], sleeve: 'none', legs: 'ct-cocoa', shoe: 'ct-boot', mouth: 'grin',
    back: () => `${p('ct-hair', 'M-18-16C-26-4-22 8-27 18-24 26-29 34-25 42-17 44-12 36-10 26H10C12 36 17 44 25 42 29 34 24 26 27 18 22 8 26-4 18-16z')}${line('ct-hair-l', 1.2, 'M-22 6Q-20 14-24 22-21 30-23 38M22 6Q20 14 24 22 21 30 23 38')}`,
    face: () => `${blush}${brows(2, 0, 3)}${eyes('blue', { lash: true })}${nose(3)}${line('of-gold', 1.1, 'M-2.400 8.600Q0 12 2.400 8.600M4 5.500a1.600 1.600 0 1 1-.6 2.400')}`,
    top: () => `${p('ct-hair', 'M-20 0C-25-39 25-39 20 0 18-9 15-15 10-19 4-22-4-22-10-19-15-15-18-9-20 0z')}${line('ct-hair-l', 1.3, 'M-8-20Q-6-24-3-26M0-21V-26M8-20Q6-24 3-26M-14-15Q-14-20-10-23M14-15Q14-20 10-23')}${both(`${line('of-metal', 1.1, 'M19.500 6V12')}${dot('of-gold-f', 19.5, 14.5, 3)}`)}`,
    wear: () => `${scoop(64, 19)}${line('ct-cord', 1.4, 'M-10 41Q0 62 10 41')}${hang('tooth', 0, 50, 0, 0.6)}${p('ct-tan', 'M-18 44L-38 50-36 84-28 140H-9Q-14 90-18 44zM18 44L38 50 36 84 28 140H9Q14 90 18 44z')}<g class="ct-fawn">${fur}</g>`
  },
  afro: {
    hair: 'black', skin: 'deep', fem: true, shape: 'soft', cloth: ['ct-gold'], sleeve: 'none', legs: 'ct-violet', shoe: 'ct-dark', mouth: 'grin',
    back: () => curl([[-23, -6, 11], [-28, -18, 12], [-20, -32, 13], [-4, -40, 14], [12, -38, 13], [25, -28, 13], [28, -14, 12], [23, -3, 10], [-20, 5, 8], [21, 6, 8]]),
    face: () => `${blush}${brows(2.1, 0, 3.8)}${eyes('brown', { lash: true })}${nose(3.4)}${line('ct-dots-w', 1.900, 'M-15 3h0M-12.500 5.500h0M-16 6.500h0M15 3h0M12.500 5.500h0M16 6.500h0')}`,
    top: () => { const c = [[-17, -18, 8], [-8, -25, 8.5], [3, -27, 8.5], [13, -22, 8], [19, -14, 6]]; return `${curl(c)}${curlLines([...c, [-24, -24, 10], [-6, -39, 10], [20, -32, 10]])}${p('ct-teal', 'M-21-13Q0-29 21-13L21-8Q0-23-21-8z')}${hoops(5.5)}`; },
    wear: () => `${scoop(66, 21)}${line('of-gold', 2, 'M-11 41Q0 52 11 41')}${beads(11, 24, 'ct-teal', 2.1, 13, 42)}${p('ct-orange', 'M-27 112Q0 122 27 112L28 120Q0 130-28 120z')}${line('ct-cream-l', 1.5, 'M-28 84l6 7 6-7 6 7 6-7 6 7 6-7 6 7 6-7 6 7 4-5')}`
  },
  bob: {
    hair: 'black', skin: 'light', fem: true, shape: 'soft', cloth: ['ct-pink', 'stars'], sleeve: 'long', legs: 'ct-ink-f', shoe: 'ct-boot', mouth: 'smile',
    back: () => p('ct-hair', 'M-20-16C-27 2-27 16-25 27-16 31-11 26-10 18H10C11 26 16 31 25 27 27 16 27 2 20-16z'),
    face: () => `${blush}${brows(1.7, 0.4, 2.2)}${eyes('brown', { lash: true })}${nose(2.5)}${line('of-gold', 2, 'M-14 4h0M-11.500 5.800h0M14 4h0M11.500 5.800h0')}`,
    top: () => `${p('ct-hair', 'M-21 16C-29-42 29-42 21 16 19 6 19-4 18-10H-18C-19-4-19 6-21 16z')}${line('ct-hair-l', 1.3, 'M-12-11V-22M-5-11V-25M3-11V-25M10-11V-22M-21 0Q-23-14-16-26')}${p('ct-cocoa', 'M-22.500-20Q0-33 22.500-20L22-26Q0-39-22-26z')}${both('<ellipse class="ct-gog" cx="9.500" cy="-29" rx="8.500" ry="6.500"/><ellipse class="ct-gog-l" cx="9.500" cy="-29" rx="5.800" ry="4.200"/>')}${line('ct-glint', 1.3, 'M6-31l3-1M-13-31l3-1')}`,
    wear: () => `${p('ct-ink-f', 'M-12 36Q0 46 12 36L16 46 9 140H-9L-16 46z')}${p('ct-skin-f', 'M-11 36Q0 56 11 36z')}${p('ct-plum', 'M-12 34L-21 44-15 64-9 50zM12 34L21 44 15 64 9 50z')}${line('of-metal', 1.3, 'M-10 64V138M10 64V138')}`
  },
  copper: {
    hair: 'copper', skin: 'light', fem: true, shape: 'soft', cloth: ['ct-cream', 'crochet'], sleeve: 'short', legs: 'ct-blue', shoe: 'ct-boot', mouth: 'grin',
    behind: () => p('ct-hair', 'M-19-6C-30 14-25 34-31 52-27 62-33 72-27 82-16 86-8 74-6 60H6C8 74 16 86 27 82 33 72 27 62 31 52 25 34 30 14 19-6z'),
    back: () => '<ellipse class="ct-hair" cy="-16" rx="18" ry="15"/>' + p('ct-hair', 'M-19-16C-29 0-24 14-29 28-26 40-28 46-24 54-16 54-10 40-9 24H9C10 40 16 54 24 54 28 46 26 40 29 28 24 14 29 0 19-16z'),
    face: () => `${blush}${brows(1.9, 0, 3.4)}${eyes('green', { lash: true })}${nose(2.7)}${line('ct-freckle', 1.2, 'M-12 4h0M-9.500 6h0M-14 6.500h0M-6.500 4.500h0M12 4h0M9.500 6h0M14 6.500h0M6.500 4.500h0')}`,
    top: () => `${p('ct-hair', 'M-2-30C-16-35-24-24-21-3-24 8-22 16-26 26-18 20-17 4-17-7-11-10-5-18-2-30zM-2-30C12-36 24-26 21-3 24 8 22 16 26 26 18 20 17 4 17-7 10-10 2-18-2-30z')}${line('ct-hair-l', 1.3, 'M-5-30Q-16-24-20-6M2-30Q15-25 20-6')}${[[-18, -20, 's-pink'], [-10, -28, 'ct-cream'], [0, -32, 's-gold'], [10, -28, 's-pink'], [18, -20, 'ct-cream']].map(([x, y, c]) => petals(x, y, 4, c, c === 's-gold' ? 'ct-red' : 'ct-gold')).join('')}${line('ct-leaf-l', 2, 'M-14.500-24.500l1 1M-5-30.500l1 1M5-30.500l1-1M14.500-24.500l-1 1')}`,
    wear: () => `${scoop(66, 23)}${line('of-gold', 1.2, 'M-10 41Q0 66 10 41')}${dot('ct-teal', 0, 54, 2.6)}${line('ct-edge', 1.3, 'M-22 46Q-20 67 0 67T22 46')}${line('ct-cream-l', 2.5, 'M-34 139l5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 4-5')}`
  },
  plait: {
    hair: 'black', skin: 'brown', fem: true, shape: 'soft', cloth: ['ct-teal', 'daisy'], sleeve: 'short', legs: 'ct-cream', shoe: 'ct-boot', mouth: 'smile',
    back: () => '<ellipse class="ct-hair" cy="-16" rx="18" ry="15"/>' + p('ct-hair', 'M-19-14C-24 2-22 14-18 20H-10V8H10V20H18C25 14 24 2 19-14z'),
    face: () => `${blush}${brows(2.3, 0, 3.6)}${eyes('brown', { lash: true })}${nose(2.8)}${dot('of-gold-f', 3.8, 6, 1.1)}`,
    top: () => `${p('ct-hair', 'M0-30C-14-36-24-25-20.500 2-19-4-18-8-17-10-10-12-3-20 0-30zM0-30C14-36 24-25 20.500 2 19-4 18-8 17-10 10-12 3-20 0-30z')}${line('ct-hair-l', 1.3, 'M-3-30Q-15-25-19-9M3-30Q15-25 19-9')}${both(`${p('of-gold-f', 'M17.500 7h4l2 7-4 4-4-4z')}${dot('ct-red', 19.5, 12.5, 1.3)}`)}`,
    wear: () => `${p('ct-skin-f', 'M-11 35Q0 46 11 35L14 42 0 66-14 42z')}${line('of-gold', 2, 'M-14 43L0 67 14 43')}${line('of-gold', 1.2, 'M-9 41Q0 54 9 41')}${braid([[18, 14], [23, 34], [20, 56], [22, 82], [18, 104]], 12)}`
  },
  robotSilver: { robot: 'silver', cloth: ['ct-violet', 'sequin'], sleeve: 'long', legs: 'ct-ink-f', shoe: 'ct-dark' },
  robotGold: { robot: 'gold', cloth: ['ct-violet', 'sequin'], sleeve: 'long', legs: 'ct-ink-f', shoe: 'ct-dark' }
};
export const WHO = Object.keys(CAST);

function helmet(kind) {
  const shell = 'M-24 12C-30-48 30-48 24 12Q21 31 0 32-21 31-24 12z';
  return kind === 'gold'
    ? `${p('ct-helm-g', shell)}${p('ct-visor', 'M-19-12Q0-22 19-12 21 8 16 18 0 26-16 18-21 8-19-12z')}${line('ct-glint', 2, 'M-13-8Q-4-13 6-12')}${line('ct-led', 2.6, 'M-10 4h0M-5 5h0M0 5.500h0M5 5h0M10 4h0')}${both(dot('ct-helm-g2', 24, 2, 5.5))}${line('ct-glint', 1.6, 'M-16-18Q-10-28 1-29')}`
    : `${p('ct-helm-s', shell)}${p('ct-visor', 'M-21-8Q0-17 21-8 22 2 20 8 0 13-20 8-22 2-21-8z')}${line('ct-glint', 2, 'M-15-4Q-6-8 4-8')}${line('ct-led-2', 2.4, 'M-12 3H12')}${line('ct-line ct-soft', 1.3, 'M-9 18Q0 21 9 18M-7 22Q0 25 7 22')}${both(dot('ct-helm-s2', 24, 3, 5))}${line('ct-glint', 1.6, 'M-16-18Q-10-28 1-29')}`;
}

/* ------------------------------------------------------------------ bodies */

const TORSO = 'M-13 36Q-16 42-28 45-44 48-46 66L-40 142H40L46 66Q44 48 28 45 16 42 13 36 0 46-13 36z';
const TORSO_F = 'M-11 36Q-14 42-24 45-36 48-38 62L-31 86Q-25 104-27 116-34 130-35 142H35Q34 130 27 116 25 104 31 86L38 62Q36 48 24 45 14 42 11 36 0 46-11 36z';
const curve = (pts) => (pts.length === 3 ? `M${pts[0].join(' ')}Q${pts[1].join(' ')} ${pts[2].join(' ')}` : `M${pts.map((q) => q.join(' ')).join('L')}`);
const mid = (a, b, t) => [n1(a[0] + (b[0] - a[0]) * t), n1(a[1] + (b[1] - a[1]) * t)];

// An arm from the shoulder over the elbow to the hand, in the sleeve they wear.
function arm(who, c, side, [elbow, hand], held = '') {
  const slim = c.fem ? 0.8 : 1;
  const s = [(c.fem ? 31 : 38) * side * (c.body || 1), 61];
  const joint = (d, cls, wide, pat, w = n1(wide * slim)) => `<path class="ct-limb-o" stroke-width="${Number(w) + 2}" d="${d}"/><path class="${cls}-s" stroke-width="${w}" d="${d}"/>${pat ? `<path class="ct-no" stroke="url(#ct-${pat})" stroke-width="${w}" d="${d}"/>` : ''}`;
  const full = curve([s, elbow, hand]).replace('Q', 'L').replace(/ (-?[\d.]+ -?[\d.]+)$/, 'L$1');
  const [cls, pat] = c.cloth;
  const wrist = mid(elbow, hand, 0.82);
  const sleeve = { none: '', short: joint(`M${s.join(' ')}L${mid(s, elbow, 0.62).join(' ')}`, cls, 23, pat), long: joint(`M${s.join(' ')}L${elbow.join(' ')}L${wrist.join(' ')}`, cls, 20, pat), rolled: `${joint(`M${s.join(' ')}L${elbow.join(' ')}L${mid(elbow, hand, 0.2).join(' ')}`, cls, 20)}<path class="ct-khaki-l-s" stroke-width="21" d="M${mid(elbow, hand, 0.12).join(' ')}L${mid(elbow, hand, 0.24).join(' ')}"/>` }[c.sleeve];
  const skin = c.robot ? 'ct-glove' : 'ct-skin';
  const bare = who === 'braids' ? line('of-ink-l', 1.6, `M${mid(s, elbow, 0.25).join(' ')}q4 6 0 10`) : '';
  return `${joint(full, skin, 13)}${bare}${sleeve}<circle class="${skin}-f" cx="${hand[0]}" cy="${hand[1]}" r="${c.fem ? 6.8 : 8}"/>${held === 'open' ? `<g transform="translate(${hand[0]} ${hand[1]}) scale(${side < 0 ? -1 : 1} 1)"><path class="${skin}-s" stroke-width="5.400" d="${OPEN}"/></g>` : held && `${held}<g transform="translate(${hand[0]} ${hand[1]}) scale(${side < 0 ? 1 : -1} 1)"><path class="ct-limb-o" stroke-width="6.500" d="${FINGERS}"/><path class="${skin}-s" stroke-width="5" d="${FINGERS}"/></g>`}`;
}

const LEGS = {
  // Cross-legged on the ground.
  floor: (c) => { const leg = (s) => `M${22 * s} 140Q${50 * s} 144 ${56 * s} 158Q${40 * s} 172 ${-10 * s} 168`; return { d: [leg(-1), leg(1)], w: 25, under: `${p(c.legs, 'M-30 138H30L44 168H-44z')}${p('ct-shade', 'M-30 138H30L44 168H-44z')}`, feet: both(`<ellipse class="${c.shoe}" cx="24" cy="174" rx="17" ry="7"/>`) }; },
  // In a chair, seen from the front: knees toward us, shins down.
  chair: (c) => { const leg = (s) => `M${20 * s} 138L${24 * s} 152L${25 * s} 196`; return { d: [leg(-1), leg(1)], w: 25, feet: both(`<path class="${c.shoe}" d="M12 196h26q3 12-1 15H13q-4-3-1-15z"/>`) }; },
  stand: (c) => { const leg = (s) => `M${(c.fem ? 15 : 19) * s} 146L${(c.fem ? 16 : 20) * s} 234`; const shoes = both(`<path class="${c.shoe}" d="M6 238q14-5 28 0l4 18q1 8-6 8H8q-6 0-6-8z"/>${p('ct-shade', 'M2 257h36q0 7-6 7H8q-6 0-6-7z')}${line('ct-glint', 1.2, 'M13 243h14M13 248h15')}`); return { d: [leg(-1), leg(1)], w: 31, under: p(c.legs, c.fem ? 'M-27 138H27L28 160H4L0 172-4 160H-28z' : 'M-34 138H34L35 160H4L0 172-4 160H-35z'), over: c.fem ? `<g transform="translate(0 40) scale(.85)">${shoes}</g>` : shoes }; },
  none: () => null
};
const ARMS = {
  floor: [[[-50, 104], [-24, 134]], [[50, 104], [24, 134]]],
  chair: [[[-54, 104], [-34, 136]], [[54, 104], [34, 136]]],
  stand: [[[-54, 104], [-50, 146]], [[54, 104], [50, 146]]],
  none: [[[-54, 104], [-50, 146]], [[54, 104], [50, 146]]]
};

/** What someone wears, for a drawing that adds its own sleeves: [class, pattern id]. */
export const clothOf = (who) => CAST[who].cloth;
export const skinOf = (who) => CAST[who].skin || 'fair';

/** A tea bowl held in a hand; 0,0 is the hand. */
export const cup = (x, y) => `<g transform="translate(${x} ${y})"><path class="ct-steam" d="M-3-20q-5-6 0-12t0-11M4-20q5-6 0-11"/><path class="ct-white" d="M-11-15H11Q11 0 4 3H-4Q-11 0-11-15z"/><path class="ct-bowl" d="M-10.500-9Q-8-5-5-9T0-9 5-9 10.500-9"/><ellipse class="ct-tea" cy="-15" rx="10" ry="2.600"/></g>`;
const OPEN = 'M-6-3L-15-13M-3-6L-7-20M1-7L2-22M5-5L10-19M6 0L15-7';
const FINGERS = 'M-7-7.500L6-9M-7.500-2.500L7-4M-6 2.500L6 1.500';

/**
 * One of the cast. `pose`: floor, chair, stand or none (only the upper body).
 * `turn` -1 to 1 turns the face to the left or right; `arms` moves [elbow,
 * hand] of the left and right arm; `held` puts things in each hand ('open' spreads its
 * fingers). With `arms: []` there are none, for a drawing that has its own.
 */
export function figure(who, { at: [x, y] = [0, 0], k = 1, pose = 'none', turn = 0, tilt = 0, arms = ARMS[pose], held = [], mouth, over = [true, true], flip = false } = {}) {
  const c = CAST[who];
  const torso = c.fem ? TORSO_F : TORSO;
  const neck = c.fem ? 8.5 : 11;
  const id = `ct-clip-${who}`;
  const legs = LEGS[pose](c);
  const [cls, pat] = c.cloth;
  const legW = legs && n1(legs.w * (c.fem ? 0.8 : 1)) * 1;
  const legsArt = legs ? `${legs.under || ''}${legs.feet || ''}${legs.d.map((d) => `<path class="ct-limb-o" stroke-width="${legW + 2}" d="${d}"/><path class="${c.legs}-s" stroke-width="${legW}" d="${d}"/>${c.legPat ? `<path class="ct-no" stroke="url(#ct-${c.legPat})" stroke-width="${legW}" d="${d}"/>` : ''}`).join('')}${legs.over || ''}` : '';
  const t = n1(turn * 5);
  const wear = c.robot ? `${p('ct-ink-f', 'M-14 36Q0 44 14 36L18 60 0 104-18 60z')}${p('ct-dark', 'M-14 36L-26 46-22 66-26 70 0 112 26 70 22 66 26 46 14 36 16 62 0 100-16 62z')}${line('ct-dots', 2.6, 'M0 120h0')}` : c.wear();
  const shape = SHAPES[c.shape];
  const skull = c.robot ? `<g transform="translate(${t} 0)">${helmet(c.robot)}</g>` : `${c.back ? c.back() : ''}${both(`<ellipse class="ct-skin-f" cx="${c.fem ? 19.5 : 21}" cy="1" rx="3.800" ry="5.500"/>`)}${p('ct-skin-f', shape)}<g${turn < 0 ? ' transform="scale(-1 1)"' : ''}>${`<path class="ct-shade" clip-path="url(#ct-face-${c.shape})" d="M-15-34C-17-6-16.500 8-11 17-7 22-3 26 2 31H-30V-34z"/>`}</g>${c.jaw ? c.jaw() : ''}<g transform="translate(${t} 0)">${c.face()}${c.fem && lips[mouth || c.mouth] ? lips[mouth || c.mouth] : ''}${c.fem && (mouth || c.mouth) === 'smile' ? line('ct-line', 1.1, 'M-7 13Q-3 14.600 0 14.300 3 14.600 7 13') : mouths[mouth || c.mouth]}</g>${c.top()}`;
  const a = arms.map((q, i) => arm(who, c, i ? 1 : -1, q, typeof held[i] === 'function' ? held[i](q[1][0], q[1][1]) : held[i] || ''));
  return `<g class="ct-sk-${c.skin || 'fair'} ct-h-${c.hair || 'black'}" transform="translate(${n1(x)} ${n1(y)}) scale(${flip ? -k : k} ${k})">
${over[0] ? '' : a[0] || ''}${over[1] ? '' : a[1] || ''}<g transform="scale(${c.body || 1} 1)">${legsArt}${c.behind ? `<g transform="translate(0 30) rotate(${n1(tilt * 0.4)}) scale(1.14) translate(0 -29)">${c.behind()}</g>` : ''}${p(cls, torso)}${pat ? `<path fill="url(#ct-${pat})" d="${torso}"/>` : ''}
${c.robot ? p('ct-ink-f', 'M-12 22H12V44H-12z') : `${p('ct-skin-f', `M-${neck} 18H${neck}V38Q${neck} 42 ${neck + 4} 44 0 54-${neck + 4} 44-${neck} 42-${neck} 38z`)}${p('ct-shade', `M-${neck} 24Q0 34 ${neck} 24V33Q0 41-${neck} 33z`)}`}${c.clipWear ? `<clipPath id="${id}"><path d="${torso}"/></clipPath><g clip-path="url(#${id})">${wear}</g>` : wear}
${p('ct-shade', c.fem ? 'M24 45Q36 48 38 62L31 86Q25 104 27 116 34 130 35 142H24Q24 128 19 116 20 80 24 45z' : 'M28 45Q44 48 46 66L40 142H26Q36 90 28 45z')}</g>
<g transform="translate(0 ${c.fem ? 33 : 30}) rotate(${tilt}) scale(1.14) translate(0 -29)">${skull}</g>${over[0] ? a[0] || '' : ''}${over[1] ? a[1] || '' : ''}</g>`;
}
