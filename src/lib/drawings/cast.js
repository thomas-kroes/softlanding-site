// The camp's cast: a dozen characters seen from the front, to put in any
// drawing. They are drawn after people in camp as characters, not portraits:
// a hat, a coat, a pair of glasses. Never name them, here or in a drawing.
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

export const CAST_DEFS = `<defs>
${pattern('leopard', 22, 20, `<rect class="ct-tan" width="22" height="20"/><path class="ct-spot" d="M3 4q3-3 6 0M3 6q1 3 4 2M14 13q3-3 6 1M14 15q1 4 5 2M13 3q2-2 4 0M4 15q2-2 4 1M10 10h0M20 7h0M1 11h0M11 18h0"/>`)}
${pattern('sequin', 13, 12, '<rect class="ct-violet" width="13" height="12"/><path class="ct-sq1" d="M2 2h2M8 5h2M4 9h1"/><path class="ct-sq2" d="M6 1h1M1 6h2M10 10h2"/><path class="ct-sq3" d="M11 2h0M6 7h0M1 11h0"/>')}
${pattern('hearts', 40, 38, `<rect class="ct-cream" width="40" height="38"/>${heart(8, 8, 1)}${petals(28, 12, 4.6, 'ct-pink', 'ct-gold')}${petals(10, 28, 4.6, 'ct-violet-l', 'ct-gold')}${heart(29, 30, 0.8)}${heart(20, 20, 0.45)}`)}
${pattern('mandala', 26, 26, '<rect class="ct-blue" width="26" height="26"/><circle class="ct-lace" cx="13" cy="13" r="9"/><circle class="ct-lace" cx="13" cy="13" r="5"/><path class="ct-lace" d="M13 2v6M13 18v6M2 13h6M18 13h6M5 5l4 4M17 17l4 4M21 5l-4 4M9 17l-4 4"/><circle class="ct-gold" cx="13" cy="13" r="1.800"/><circle class="ct-lace" r="4"/><circle class="ct-lace" cx="26" r="4"/><circle class="ct-lace" cy="26" r="4"/><circle class="ct-lace" cx="26" cy="26" r="4"/>')}
${pattern('camo', 34, 30, '<rect class="ct-camo" width="34" height="30"/><path class="ct-camo-1" d="M2 4q8-4 13 1 2 5-5 6-9 0-8-7zM20 17q9-3 12 3-2 6-9 4-6-2-3-7z"/><path class="ct-camo-2" d="M19 4q7-2 9 3-3 4-8 2-4-2-1-5zM5 18q6-2 9 3 0 5-6 4-6-2-3-7z"/>')}
${pattern('fleece', 14, 13, '<rect class="ct-fleece" width="14" height="13"/><path class="ct-curl" d="M2 4q2-3 4 0M9 3q2-3 4 0M5 10q2-3 4 0M11 9q2-3 3-1M0 9q1-2 2 0"/>')}
${pattern('check', 9, 9, '<rect class="ct-plum" width="9" height="9"/><path class="ct-check" d="M0 2h9M2 0v9M6 5l2 2"/>')}
</defs>`;

/* ------------------------------------------------------------------ faces */

const FACE = 'M-21-9C-22-31 22-31 21-9C21 5 19 15 12 23C6 29-6 29-12 23C-19 15-21 5-21-9z';
const eyes = {
  open: both(`${p('ct-white', 'M4-2Q8.500-6.500 13-2 8.500 1.500 4-2z')}${dot('ct-dark', 8.7, -2.3, 2.1)}${line('ct-line', 1.4, 'M3.500-2Q8.500-7.500 13.500-2.200')}`),
  smile: both(line('ct-line', 1.7, 'M4-1.500Q8.500-5.500 13-1.500')),
  none: ''
};
const crinkle = both(line('ct-line ct-soft', 0.9, 'M15-3l3-1.500M15-.5l3 .6M5 2.500q4 2 8-.5'));
const mouths = {
  grin: `${p('ct-mouth', 'M-9 11.500Q0 14.500 9 11.500 8 21 0 21.500T-9 11.500z')}${p('ct-white', 'M-8 12.500Q0 15.200 8 12.500 7.500 16.500 0 17.500T-8 12.500z')}${line('ct-line ct-soft', 1, 'M-11 10.500q1-1.500 2-1.500M11 10.500q-1-1.500-2-1.500')}`,
  smile: `${line('ct-line', 1.6, 'M-7.500 13.500Q0 19 7.500 13.500')}`,
  tale: `${p('ct-mouth', 'M-6 12Q0 9.500 6 12 7 22 0 23-7 22-6 12z')}${p('ct-white', 'M-5 12.400Q0 10.800 5 12.400L4.500 14.500H-4.500z')}`
};
const nose = (w) => line('ct-line ct-soft', 1.4, `M-1.500-1Q-${w + 1} 6-${w} 7.500 0 11 ${w} 7.500`);
const brows = (cls, w = 2.4, y = 0) => both(line(cls, w, `M4 ${-8.5 + y}Q9 ${-12 + y} 14 ${-8 + y}`));
const glassRound = `${both(`<circle class="ct-lens" cx="9.500" cy="-1.500" r="8.500"/><circle class="ct-frame" stroke-width="2.600" cx="9.500" cy="-1.500" r="8.500"/>`)}${line('ct-frame', 2.4, 'M-1.500-2.500Q0-4 1.500-2.500M18-3l3-1M-18-3l-3-1')}${line('ct-glint', 1.3, 'M5-5q2-2.500 5-2.500M-14-5q2-2.500 5-2.500')}`;
const glassThin = `${both('<rect class="ct-lens" x="2.500" y="-7" width="14" height="9.500" rx="3.500"/><rect class="ct-wire" x="2.500" y="-7" width="14" height="9.500" rx="3.500"/>')}${line('ct-wire', 1.3, 'M-2.500-4Q0-5.500 2.500-4M16.500-4l4.500-1M-16.500-4l-4.500-1')}`;
const shades = `${p('ct-shades', 'M-18.500-7.500H18.500L17 1Q16 3 13.500 3H6Q3.500 3 2.500 0L1.500-3H-1.500L-2.500 0Q-3.500 3-6 3H-13.500Q-16 3-17 1z')}${line('ct-shades-l', 2, 'M-21-6.500H21')}${line('ct-glint', 1.4, 'M-14-4l4 4M6-4l4 4')}`;
const headlamp = (y) => `<rect class="ct-dark" x="-9" y="${y - 6}" width="18" height="12" rx="5"/><ellipse class="ct-lamp" cx="0" cy="${y}" rx="6" ry="4.200"/>${line('ct-glint', 1.2, `M-3 ${y - 1.5}q2-1.500 4-1`)}`;

// A fur collar: one long pelt down each side, its edge all points.
const fur = (() => {
  const spine = [[-9, 38, 8], [-17, 40, 11], [-24, 47, 13], [-27, 57, 13], [-27, 67, 13], [-25, 77, 12], [-23, 87, 10], [-20, 95, 6]];
  const edge = (s) => spine.map(([x, y, w], i) => { const [a, b] = [spine[Math.max(0, i - 1)], spine[Math.min(spine.length - 1, i + 1)]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const [nx, ny] = [((b[1] - a[1]) / l) * s, (-(b[0] - a[0]) / l) * s]; const [dx, dy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return [[x + nx * w * 0.62, y + ny * w * 0.62], [x + nx * w * 1.05 + dx * 5, y + ny * w * 1.05 + dy * 5]]; });
  const pts = [...edge(-1).flat(), [-17, 102], ...edge(1).reverse().flatMap(([a, b]) => [b, a])];
  return both(`${p('ct-fur', `M${pts.map((q) => q.map(n1).join(' ')).join('L')}z`)}${line('ct-fur-l', 1.4, 'M-15 37l-4 6M-23 43l0 7M-28 53l3 6M-22 55l2 6M-28 64l3 6M-22 67l2 6M-26 75l3 6M-21 80l1 6')}`);
})();

/* -------------------------------------------------------------------- cast */

// back: behind the head. face: on the skin, turning with it. top: hair or hat.
// wear: over the shirt, hanging from the shoulders at y 45 and down.
const CAST = {
  braids: {
    skin: 'tan', wide: 1, cloth: ['ct-army'], sleeve: 'none', legs: 'ct-army', shoe: 'ct-dark',
    face: () => `${p('ct-stub', 'M-9 10Q0 6.500 9 10L8 12Q0 9-8 12zM-5 22.500Q0 20.500 5 22.500 4 29 0 29.500-4 29-5 22.500z')}${brows('ct-ink', 2.8)}${eyes.open}${crinkle}${nose(4)}`, mouth: 'grin',
    back: () => '',
    top: () => `${p('of-band', 'M-23-6C-27-39 27-39 23-6 10-15-10-15-23-6z')}${line('of-band-l', 1.6, 'M-21-12Q0-23 21-12M-17-21Q0-30 17-21')}${blooms([[-14, -14, 0.9], [-5, -20, 0.9], [6, -17, 0.9], [15, -13, 0.9], [-10, -26, 0.8], [3, -28, 0.8], [13, -23, 0.8]])}`,
    wear: () => `${p('ct-cream', 'M-13 36Q0 60 13 36L20 44Q12 74 0 82-12 74-20 44z')}${blooms([[-8, 54, 0.9], [7, 58, 0.9], [0, 70, 0.8]])}${Array.from({ length: 9 }, (_, i) => { const t = i / 8; return dot('of-wood', n1(-13 + 26 * t), n1(44 + 60 * t * (1 - t)), 2.4); }).join('')}
${line('of-stitch-l', 1, 'M-22 46Q-13 76 0 84 13 76 22 46M0 86V136')}${p('of-suit-2', 'M-37 78h22v9l-11 5-11-5zM15 78h22v9l-11 5-11-5z')}${patch(26, 104, 6, 's-red', SUN, 0.8)}${patch(-26, 106, -5, 'of-blue', POT, 0.8)}
${braid([[-23, 6], [-24, 32], [-21, 56], [-24, 88]], 9)}${braid([[23, 6], [24, 32], [21, 56], [25, 84]], 9)}${hang('bell', -23, 52, 6, 0.7)}${hang('bell', 23, 48, -6, 0.7)}${hang('feather', -40, 62, 8, 0.7)}${hang('tag', 40, 62, -6, 0.8)}${hang('ring', 34, 90, 0, 0.6)}`
  },
  porkpie: {
    skin: 'fair', wide: 1.06, cloth: ['ct-blue', 'mandala'], sleeve: 'short', legs: 'ct-cream', shoe: 'ct-dark',
    jaw: () => p('ct-beard-1', 'M-21-4C-22 8-19 18-12 25-6 30.500 6 30.500 12 25 19 18 22 8 21-4 19 2 17 7 12 9 6 6-6 6-12 9-17 7-19 2-21-4z'),
    face: () => `${p('ct-beard-2', 'M-10 22Q-6 18.500 0 20 6 18.500 10 22 6 29 0 29.500-6 29-10 22z')}${brows('ct-brown', 2.4)}${eyes.smile}${nose(4)}`, mouth: 'smile',
    top: () => `${p('ct-felt', 'M-18-15Q-20-38-15-40 0-36 15-40 20-38 18-15z')}${p('ct-felt-lo', 'M-18.500-22Q0-16 18.500-22L18.500-13H-18.500z')}${p('ct-felt', 'M-29-15Q-14-19 0-18 14-19 29-15 26-8 0-9.500-26-8-29-15z')}${line('ct-edge', 1.2, 'M-27-14Q0-9 27-14')}${headlamp(-27)}`,
    wear: () => `${p('ct-cream', 'M-11 38L0 56 11 38 17 43 0 72-17 43z')}${line('ct-cord', 1.6, 'M-11 42Q-6 66 0 72 6 66 11 42')}${dot('of-wood', 0, 78, 6)}${line('ct-cream-l', 1.2, 'M0 76v3l-2 4M0 79l2 4M0 77l-2.500-2.500M0 77l2.500-2.500M0 74h0')}${line('ct-line ct-soft', 1.2, 'M0 86V136')}`
  },
  tiedye: {
    skin: 'fair', wide: 1.02, cloth: ['ct-ink-f'], sleeve: 'short', legs: 'ct-sand', shoe: 'ct-dark',
    face: () => `${brows('ct-grey', 2.2)}${eyes.smile}${crinkle}${glassThin}${nose(4.5)}${line('ct-line ct-soft', 1, 'M-13 8Q-14 13-11 17M13 8Q14 13 11 17')}`, mouth: 'grin',
    top: () => `${line('ct-cord', 1.3, 'M-20-6Q-19 22-3 33M20-6Q19 22 3 33')}${dot('of-wood', 0, 34, 2.6)}${p('ct-sand', 'M-19-14Q-19-39-8-39H8Q19-39 19-14z')}${p('ct-sand-lo', 'M-19.500-18Q0-24 19.500-18V-12H-19.500z')}${p('ct-sand', 'M-19-16Q0-22 19-16L32-3Q28 0 21-6 0-13-21-6-28 0-32-3z')}${line('ct-edge', 1, 'M-28-4Q-20-10-17-11 0-16 17-11 20-10 28-4')}${line('ct-line ct-soft', 1, 'M-10-33h0M10-33h0M0-38v14')}`,
    wear: (c) => `${[['ct-red', 0], ['ct-orange', 7], ['ct-gold', 13], ['ct-cream', 19]].map(([cls, dy]) => p(cls, `M-50 ${64 + dy}Q-34 ${74 + dy}-24 ${92 + dy}-12 ${118 + dy} 0 ${128 + dy} 12 ${118 + dy} 24 ${92 + dy} 34 ${74 + dy} 50 ${64 + dy}V150H-50z`)).join('')}${p('ct-violet-l', 'M-50 92Q-30 110-16 142H-50zM50 92Q30 110 16 142H50z')}${p('ct-pink', 'M-16 142Q0 152 16 142V150H-16z')}${p('ct-orange', 'M0 76Q-14 58-20 68-20 80-6 80-14 84-12 92-4 92 0 82 4 92 12 92 14 84 6 80 20 80 20 68 14 58 0 76z')}${line('ct-ink', 2, 'M0 70V92')}${line('ct-cord', 1.2, 'M-12 41Q-6 58 0 62 6 58 12 41')}`, clipWear: true
  },
  cook: {
    skin: 'fair', wide: 1.08, cloth: ['ct-cream'], sleeve: 'short', legs: 'ct-sand', shoe: 'ct-dark',
    jaw: () => p('ct-stub-w', 'M-20 4C-19 15-14 23-7 27H7C14 23 19 15 20 4 17 10 12 10 8 9H-8C-12 10-17 10-20 4z'),
    face: () => `${nose(4.5)}${shades}${line('ct-line ct-soft', 1, 'M-13 8Q-14 13-11 17M13 8Q14 13 11 17')}`, mouth: 'grin',
    top: () => `${p('ct-grey', 'M-22-4C-27-30-14-40 4-38 22-38 26-22 22-4 21-11 19-16 15-19 4-14-10-16-15-22-19-16-21-11-22-4z')}${line('ct-grey-l', 1.3, 'M-13-24Q0-15 14-20M-8-31Q6-22 18-25M-16-19q-3 5-4 9')}`,
    wear: () => `${line('ct-edge', 1.3, 'M-13 40Q0 53 13 40')}<g transform="translate(0 88)"><circle class="ct-ring" r="15"/>${p('ct-blue', 'M-12 5H12L8 12H-8z')}${p('s-red', 'M-1-11V3H-9z')}${p('ct-violet-l', 'M1-11V3H10z')}</g>`
  },
  leopard: {
    skin: 'fair', wide: 1.03, cloth: ['ct-tan', 'leopard'], sleeve: 'long', legs: 'ct-panel', shoe: 'ct-dark',
    face: () => `${brows('ct-grey', 2.3)}${eyes.smile}${crinkle}${nose(4.2)}${line('ct-line ct-soft', 1, 'M-13 8Q-14 13-11 17M13 8Q14 13 11 17')}`, mouth: 'grin',
    top: () => `<g class="ct-grey">${[[-19, -14, 6], [-17, -23, 7], [-9, -30, 7.5], [1, -32, 8], [11, -29, 7.5], [18, -22, 7], [20, -13, 5.5], [-3, -25, 6], [7, -24, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${line('ct-grey-l', 1.2, 'M-17-24q3-4 6-1M-8-31q4-4 7 0M4-32q4-3 7 1M13-26q4-2 6 2')}`,
    wear: () => `${p('ct-panel', 'M-13 37Q0 48 13 37L20 140H-20z')}${line('of-gold', 1.6, 'M-10 43Q-8 72 0 80 8 72 10 43')}${dot('of-gold-f', 0, 86, 7.5)}${line('ct-line', 1, 'M0 82.500a3.500 3.500 0 1 0 .1 0M0 86h0')}${fur}`
  },
  horns: {
    skin: 'fair', body: 0.86, wide: 1.02, cloth: ['ct-cream', 'hearts'], sleeve: 'long', legs: 'ct-red', shoe: 'ct-panel',
    face: () => `${brows('ct-ink', 1.8, 1)}${eyes.open}${both(line('ct-line', 1.2, 'M12.500-4l3-2.500'))}${nose(3.4)}${both('<circle class="ct-blush" cx="13" cy="7" r="4.500"/>')}`, mouth: 'smile', lips: true,
    back: () => `${p('ct-violet', 'M-24-14C-28 10-27 26-24 38-14 40-10 30-10 20H10C10 30 14 40 24 38 27 26 28 10 24-14z')}${line('ct-violet-s', 1.6, 'M-21 0Q-22 20-20 34M21 0Q22 20 20 34')}`,
    top: () => `${p('ct-ink-f', 'M-24 4C-30-42 30-42 24 4 23-2 21-8 19-12 8-7-8-7-19-12-21-8-23-2-24 4z')}${line('ct-violet-s', 2, 'M-12-12Q-12-24-4-34M-4-10Q-3-22 2-34M5-10Q7-22 9-32M13-12Q16-22 14-29')}${both(`${p('s-red', 'M9-33Q10-46 20-50 19-38 19-28z')}${line('ct-line ct-soft', 1.1, 'M11-38l7 2M13-43l5 1')}`)}`,
    wear: () => `${line('ct-edge', 1.4, 'M-13 40Q0 52 13 40')}`
  },
  linen: {
    skin: 'fair', body: 0.92, wide: 0.96, cloth: ['ct-cream'], sleeve: 'long', legs: 'ct-ink-f', trim: true, shoe: 'ct-boot',
    face: () => `${p('ct-goat', 'M-8.500 11.500Q0 6.500 8.500 11.500L8 13Q0 9.800-8 13zM-5 22Q0 20 5 22 5 30 0 31-5 30-5 22z')}${brows('ct-brown', 2.4)}${eyes.open}${nose(3.8)}`, mouth: 'smile',
    top: () => `${p('ct-brown-f', 'M-22-5C-26-34-12-38 2-37 18-37 25-28 22-5 20-14 18-19 14-22 4-18-8-18-15-21-18-18-20-12-22-5z')}${line('ct-brown-l', 1.2, 'M-14-25Q-4-31 8-29M-6-22Q6-26 16-24')}`,
    wear: () => `${p('ct-sand', 'M-13 35Q0 43 13 35L14 42Q0 50-14 42z')}${p('ct-sand', 'M-5 46h10v46l-5 5-5-5z')}${p('ct-dark', 'M0 54h0M0 66h0M0 78h0')}${line('ct-dots', 2.4, 'M0 55h0M0 67h0M0 79h0')}${line('ct-edge', 1.2, 'M-24 60Q-22 90-28 130M24 60Q22 90 28 130')}`
  },
  khaki: {
    skin: 'fair', body: 0.84, wide: 0.95, cloth: ['ct-khaki'], sleeve: 'rolled', legs: 'ct-panel', shoe: 'ct-sand-lo',
    face: () => `${brows('ct-ink', 1.7, -2)}${eyes.smile}${glassRound}${nose(3.4)}${line('ct-line ct-soft', 1, 'M-12 9Q-13 14-10 18M12 9Q13 14 10 18')}`, mouth: 'grin',
    back: () => p('ct-ink-f', 'M12-20Q30-18 29 0 27 12 21 14 24 2 18-6z'),
    top: () => `${p('ct-ink-f', 'M-22-3C-27-35 24-40 23-4 21-13 18-18 13-22 6-13-8-8-19-10-21-8-22-6-22-3z')}${line('ct-grey-s', 1.3, 'M12-24Q2-14-16-12M9-29Q-4-20-19-17M16-24q4 6 5 12')}${both(dot('of-gold-f', 22, 9, 2.8))}`,
    wear: () => `${p('ct-skin-w', 'M-10 36Q0 44 10 36L0 60z')}${line('of-gold', 1.5, 'M-9 41Q0 56 9 41')}${dot('of-gold-f', 0, 49.500, 2.2)}${p('ct-khaki-l', 'M-12 34L0 60-8 68-22 46zM12 34L0 60 8 68 22 46z')}${line('ct-edge', 1.2, 'M0 62V138')}${p('ct-khaki-l', 'M-34 78h20v16l-10 4-10-4zM14 78h20v16l-10 4-10-4z')}${line('ct-edge', 1.1, 'M-34 83h20M14 83h20')}${line('ct-dots', 2.2, 'M0 74h0M0 92h0M0 110h0M-24 84h0M24 84h0')}`
  },
  longhair: {
    skin: 'fair', body: 0.9, wide: 0.95, cloth: ['ct-ink-f'], sleeve: 'short', legs: 'ct-camo', legPat: 'camo', shoe: 'ct-boot',
    jaw: () => p('ct-stub', 'M-19 5C-18 15-13 23-7 27H7C13 23 18 15 19 5 15 12 10 10 8 9H-8C-10 10-15 12-19 5z'),
    face: () => `${p('ct-goat', 'M-10 13Q-6 7 0 9 6 7 10 13 5 11.500 0 12.200-5 11.500-10 13z')}${brows('ct-ink', 2.6)}${eyes.open}${nose(3.8)}`, mouth: 'smile',
    back: () => `${p('ct-ink-f', 'M-22-16C-32 2-26 20-32 36-24 44-14 40-10 28H10C14 40 24 44 32 36 26 20 32 2 22-16z')}${line('ct-grey-s', 1.2, 'M-24 4Q-23 22-27 35M24 4Q23 22 27 35M-20 20Q-20 30-19 36M20 20Q20 30 19 36')}`,
    top: () => `${p('ct-ink-f', 'M0-36C-24-38-30-14-24 22-18 10-19-8-14-14-8-18-2-24 0-29 2-24 8-18 14-14 19-8 18 10 24 22 30-14 24-38 0-36z')}${line('ct-grey-s', 1.2, 'M-3-32Q-18-26-21-6M3-32Q18-26 21-6')}`,
    wear: () => `${line('ct-grey-s', 1.4, 'M-13 40Q0 53 13 40')}${line('ct-grey-s', 1.1, 'M-20 70Q-14 90-22 120M22 74Q16 96 24 124')}`
  },
  fleece: {
    skin: 'fair', wide: 1.02, cloth: ['ct-fleece', 'fleece'], sleeve: 'long', legs: 'ct-fleece', legPat: 'fleece', shoe: 'ct-fleece-lo',
    face: () => `${brows('ct-grey', 2.2)}${eyes.smile}${crinkle}${glassThin}${nose(4.5)}`, mouth: 'grin',
    back: () => p('ct-fleece-lo', 'M-30 34Q0 16 30 34L26 50H-26z'),
    top: () => `${p('ct-knit', 'M-23-10C-26-42 26-42 23-10L26 22Q20 27 17 20L16-10Q0-17-16-10L-17 20Q-20 27-26 22z')}${line('ct-knit-l', 2, 'M-20-22l5 4 5-4 5 4 5-4 5 4 5-4 5 4 5-4')}${line('ct-knit-l', 1.4, 'M-17-29q17-7 34 0M-22-1h4M-23 6h5M-23 13h5M18-1h4M18 6h5M18 13h5')}<circle class="ct-white" cy="-39" r="6.500"/>${line('ct-cord', 1.6, 'M-22 24Q-24 40-21 52M22 24Q24 40 21 52')}${headlamp(-15)}`,
    wear: () => `${line('ct-edge', 1.8, 'M0 42V138')}${line('ct-dots', 2.4, 'M0 52h0')}`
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
const curve = (pts) => (pts.length === 3 ? `M${pts[0].join(' ')}Q${pts[1].join(' ')} ${pts[2].join(' ')}` : `M${pts.map((q) => q.join(' ')).join('L')}`);
const mid = (a, b, t) => [n1(a[0] + (b[0] - a[0]) * t), n1(a[1] + (b[1] - a[1]) * t)];

// An arm from the shoulder over the elbow to the hand, in the sleeve they wear.
function arm(c, side, [elbow, hand], held = '') {
  const s = [38 * side * (c.body || 1), 62];
  const joint = (d, cls, w, pat) => `<path class="ct-limb-o" stroke-width="${w + 2}" d="${d}"/><path class="${cls}-s" stroke-width="${w}" d="${d}"/>${pat ? `<path class="ct-no" stroke="url(#ct-${pat})" stroke-width="${w}" d="${d}"/>` : ''}`;
  const full = curve([s, elbow, hand]).replace('Q', 'L').replace(/ (-?[\d.]+ -?[\d.]+)$/, 'L$1');
  const [cls, pat] = c.cloth;
  const wrist = mid(elbow, hand, 0.82);
  const sleeve = { none: '', short: joint(`M${s.join(' ')}L${mid(s, elbow, 0.62).join(' ')}`, cls, 23, pat), long: joint(`M${s.join(' ')}L${elbow.join(' ')}L${wrist.join(' ')}`, cls, 20, pat), rolled: `${joint(`M${s.join(' ')}L${elbow.join(' ')}L${mid(elbow, hand, 0.2).join(' ')}`, cls, 20)}<path class="ct-khaki-l-s" stroke-width="21" d="M${mid(elbow, hand, 0.12).join(' ')}L${mid(elbow, hand, 0.24).join(' ')}"/>` }[c.sleeve];
  const skin = c.robot ? 'ct-glove' : 'ct-skin';
  const bare = c.sleeve === 'none' ? line('of-ink-l', 1.6, `M${mid(s, elbow, 0.25).join(' ')}q4 6 0 10`) : '';
  return `${joint(full, skin, 13)}${bare}${sleeve}<circle class="${skin}-f" cx="${hand[0]}" cy="${hand[1]}" r="8"/>${held === 'open' ? `<g transform="translate(${hand[0]} ${hand[1]}) scale(${side < 0 ? -1 : 1} 1)"><path class="${skin}-s" stroke-width="5.400" d="${OPEN}"/></g>` : held && `${held}<g transform="translate(${hand[0]} ${hand[1]}) scale(${side < 0 ? 1 : -1} 1)"><path class="ct-limb-o" stroke-width="6.500" d="${FINGERS}"/><path class="${skin}-s" stroke-width="5" d="${FINGERS}"/></g>`}`;
}

const LEGS = {
  // Cross-legged on the ground.
  floor: (c) => { const leg = (s) => `M${22 * s} 140Q${50 * s} 144 ${56 * s} 158Q${40 * s} 172 ${-10 * s} 168`; return { d: [leg(-1), leg(1)], w: 25, under: `${p(c.legs, 'M-30 138H30L44 168H-44z')}${p('ct-shade', 'M-30 138H30L44 168H-44z')}`, feet: both(`<ellipse class="${c.shoe}" cx="24" cy="174" rx="17" ry="7"/>`) }; },
  // In a chair, seen from the front: knees toward us, shins down.
  chair: (c) => { const leg = (s) => `M${20 * s} 138L${24 * s} 152L${25 * s} 196`; return { d: [leg(-1), leg(1)], w: 25, feet: both(`<path class="${c.shoe}" d="M12 196h26q3 12-1 15H13q-4-3-1-15z"/>`) }; },
  stand: (c) => { const leg = (s) => `M${19 * s} 146L${20 * s} 234`; return { d: [leg(-1), leg(1)], w: 31, under: p(c.legs, 'M-34 138H34L35 160H4L0 172-4 160H-35z'), over: both(`<path class="${c.shoe}" d="M6 238q14-5 28 0l4 18q1 8-6 8H8q-6 0-6-8z"/>${p('ct-shade', 'M2 257h36q0 7-6 7H8q-6 0-6-7z')}${line('ct-glint', 1.2, 'M13 243h14M13 248h15')}`) }; },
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
  const id = `ct-clip-${who}`;
  const legs = LEGS[pose](c);
  const [cls, pat] = c.cloth;
  const legsArt = legs ? `${legs.under || ''}${legs.feet || ''}${legs.d.map((d) => `<path class="ct-limb-o" stroke-width="${legs.w + 2}" d="${d}"/><path class="${c.legs}-s" stroke-width="${legs.w}" d="${d}"/>${c.legPat ? `<path class="ct-no" stroke="url(#ct-${c.legPat})" stroke-width="${legs.w}" d="${d}"/>` : ''}`).join('')}${legs.over || ''}` : '';
  const t = n1(turn * 5);
  const wear = c.robot ? `${p('ct-ink-f', 'M-14 36Q0 44 14 36L18 60 0 104-18 60z')}${p('ct-dark', 'M-14 36L-26 46-22 66-26 70 0 112 26 70 22 66 26 46 14 36 16 62 0 100-16 62z')}${line('ct-dots', 2.6, 'M0 120h0')}` : c.wear();
  const skull = c.robot ? `<g transform="translate(${t} 0)">${helmet(c.robot)}</g>` : `<g transform="scale(${c.wide} 1)">${c.back ? c.back() : ''}</g><g transform="scale(${c.wide} 1)">${both('<ellipse class="ct-skin-f" cx="21" cy="1" rx="4.200" ry="6"/>')}${p('ct-skin-f', FACE)}${p('ct-shade', turn < 0 ? 'M21-9C21 5 19 15 12 23 8 27 3 28 0 28 12 22 15 6 14-20 19-18 21-14 21-9z' : 'M-21-9C-21 5-19 15-12 23-8 27-3 28 0 28-12 22-15 6-14-20-19-18-21-14-21-9z')}${c.jaw ? c.jaw() : ''}<g transform="translate(${t} 0)">${c.face()}${mouths[mouth || c.mouth]}</g>${c.top()}</g>`;
  const a = arms.map((q, i) => arm(c, i ? 1 : -1, q, typeof held[i] === 'function' ? held[i](q[1][0], q[1][1]) : held[i] || ''));
  return `<g class="ct-sk-${c.skin || 'fair'}" transform="translate(${n1(x)} ${n1(y)}) scale(${flip ? -k : k} ${k})">
${over[0] ? '' : a[0] || ''}${over[1] ? '' : a[1] || ''}<g transform="scale(${c.body || 1} 1)">${legsArt}${c.robot ? p('ct-ink-f', 'M-12 22H12V44H-12z') : `${p('ct-skin-f', 'M-11 18H11V40Q0 48-11 40z')}${p('ct-shade', 'M-11 24Q0 34 11 24V32Q0 40-11 32z')}`}
${p(cls, TORSO)}${pat ? `<path fill="url(#ct-${pat})" d="${TORSO}"/>` : ''}${c.clipWear ? `<clipPath id="${id}"><path d="${TORSO}"/></clipPath><g clip-path="url(#${id})">${wear}</g>` : wear}
${p('ct-shade', 'M28 45Q44 48 46 66L40 142H26Q36 90 28 45z')}</g>
<g transform="translate(0 30) rotate(${tilt}) scale(1.14) translate(0 -29)">${skull}</g>${over[0] ? a[0] || '' : ''}${over[1] ? a[1] || '' : ''}</g>`;
}
