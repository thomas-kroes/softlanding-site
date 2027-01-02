// Arriving at camp, seen from the street in front of the Teahouse: a car
// parked out front, someone on their way in to check in, and the Camp Mayor
// with the clipboard. Three bubbles say what to do, in order.
//
// There is no map and no car park in it on purpose: the layout changes, and
// the Mayor gives everyone their parking spot when they check in.
//
// One metre is about 59 units beside the tent; the Mayor stands nearer. The
// eyes of everyone standing are on the horizon.

import { DEFS, HORIZON, backdrop, teahouse, grain, n1 } from '../camp-scene.js';
import { arc, tube } from '../guide-drawings.js';
import { mayor } from './mayor.js';

const put = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
const line = (cls, w, d) => `<path class="${cls}" stroke-width="${w}" d="${d}"/>`;
const fill = (cls, d) => `<path class="${cls}" d="${d}"/>`;

// A wheel, 22.5 to the tread: five double spokes, a cap and dust.
function wheel(x) {
  const y = -22.5;
  const spokes = Array.from({ length: 5 }, (_, i) => `<path class="ar-steel-f" transform="rotate(${i * 72} ${x} ${y})" d="M${x - 3.4} ${y - 3}L${x - 4.6} ${y - 14}h3l1 9h1.200l1-9h3L${x + 3.4} ${y - 3}z"/>`).join('');
  return `<circle class="ar-black" cx="${x}" cy="${y}" r="22.5"/><circle class="ar-dust-l" stroke-width="3" cx="${x}" cy="${y}" r="20"/><circle class="ar-black" cx="${x}" cy="${y}" r="15.8"/>${spokes}<circle class="ar-steel" stroke-width="2" cx="${x}" cy="${y}" r="14.6"/><circle class="ar-steel-f" cx="${x}" cy="${y}" r="4.4"/><circle class="ar-black" cx="${x}" cy="${y}" r="1.8"/>${line('ar-hi', 1.4, arc(x, y, 21.6, 200, 300))}`;
}

// A long-roofed car in profile, nose to the right, loaded for the desert.
// Length, height, wheelbase and wheels are in the proportions of a real one.
export function car() {
  const BODY = 'M8-24C5-34 5-48 9-60L14-66C20-80 27-94 37-101C60-107 130-108 168-104C186-96 206-80 224-67C250-65 276-61 296-53C304-49 308-42 309-32L309-20C308-17 304-16 300-16H22C14-16 9-18 8-24z';
  const GLASS = 'M27-68C31-80 36-90 43-95C70-100 130-101 163-98C178-90 194-79 207-68z';
  const cast = `<g class="ar-cast" transform="skewX(24) scale(1 -.27)"><path d="${BODY}"/><path d="M48-104H160V-132H60zM50-22a22 22 0 1 0 46 0zM226-22a22 22 0 1 0 46 0z"/></g>`;
  const arch = (x) => fill('ar-arch', `M${x - 27}-15V-22A27 27 0 0 1 ${x + 27}-22V-15z`);
  const handle = (x) => `${line('ar-trim', 3, `M${x}-58h11`)}${line('ar-steel', 1.3, `M${x}-58.800h11`)}`;
  // On the roof: rails and bars, then a crate, two bags and a rolled-up rug.
  const spiral = Array.from({ length: 28 }, (_, i) => { const a = (i * 40 * Math.PI) / 180; const r = 1 + i * 0.36; return `${n1(154 + r * Math.cos(a))} ${n1(-124 + r * Math.sin(a))}`; }).join('L');
  const roof = `${line('ar-steel', 2.6, 'M46-108H164')}${line('ar-trim', 3, 'M52-103v-5M106-106v-5M158-105v-4')}${fill('ar-black', 'M58-113h10v5H58zM140-113h10v5h-10z')}
<path class="wd" d="M50-137h38v24H50z"/><path class="wd-s" d="M50-130h38v2H50zM50-121h38v2H50zM50-137h4v24h-4zM84-137h4v24h-4z"/>
<path class="s-red" d="M90-121q0-11 10-12h26q10 1 10 12 0 8-7 8H97q-7 0-7-8z"/>${fill('ar-lo', 'M90-121q0 8 7 8h32q7 0 7-8-23 6-46 0z')}${line('ar-strap', 1.8, 'M106-133q7-7 14 0')}
<path class="s-olive" d="M56-141q0-8 8-9h17q7 1 7 9v4H56z"/>${line('fold', 1.2, 'M64-149v11M80-149v11')}
<circle class="s-pink" cx="154" cy="-124" r="11.5"/><path class="s-pink" d="M154-135.500h-10q-8 11 0 23h10z"/>${line('ar-hi', 1.3, `M${spiral}`)}
${line('ar-strap', 2, 'M60-108V-149M78-108V-149M99-108V-132M127-108V-132M150-108V-135')}`;
  return `${cast}${fill('gd-contact', 'M46 0q27-7 58 0-28 7-58 0zM222 0q27-7 58 0-28 7-58 0z')}${fill('ar-lo', 'M24-16H300L292-4H34z')}
${roof}
${fill('ar-car', BODY)}${fill('ar-car-lo', 'M8-40C60-34 240-34 309-37V-20C308-17 304-16 300-16H22C14-16 9-18 8-24z')}${fill('ar-car-hi', 'M224-67C250-65 276-61 296-53 270-57 240-60 208-61L12-63 14-66C80-66 160-66 224-67z')}
${arch(76)}${arch(248)}${fill('ar-black', 'M103-22H221V-14H103zM9-28H48V-17H22C14-17 9-19 9-24zM275-28H309V-20C308-17 304-16 300-16H276z')}
${fill('ar-glass', GLASS)}${fill('ar-shine', 'M58-97L74-98.5 56-68H40zM124-100L148-99 136-68H108z')}
${line('ar-car-l', 4.6, 'M66-99L62-68M121-100V-68')}${line('ar-hi', 1.8, 'M38-102C60-107.5 130-108.5 168-104.5')}${line('ar-hi', 1.4, 'M226-67C250-65 276-61 295-53.5')}
${line('ar-seam', 1.4, 'M62-67C60-52 64-40 73-49M121-67V-24M207-66C213-52 212-36 214-24M103-25H221')}${handle(104)}${handle(166)}
${fill('ar-car-lo', 'M194-74h11q3 0 3 3v6h-15q-2-5 1-9z')}
${fill('ar-lamp', 'M288-54C299-51 305-46 307-40L292-43C288-46 286-50 288-54z')}${fill('ar-amber', 'M281-47h6v4h-6z')}${fill('s-red', 'M10-62l7-2-2 18-9 1z')}
${fill('ar-dust', 'M9-31C40-35 48-40 50-28L46-17H22C14-17 9-19 9-24zM103-30C140-34 190-33 221-29V-16H103zM275-28C286-36 300-34 309-33V-20C308-17 304-16 300-16H276z')}${line('ar-dust-l', 1.6, 'M128-44q18-5 34 0M136-38q14-3 30 0M232-59q14 2 26 5')}
${wheel(76)}${wheel(248)}`;
}

// Someone walking in to check in, from behind: hat, pack with a rolled mat,
// 172 units tall for 1.75 m.
const newcomer = () => `<g class="ar-cast" transform="skewX(24) scale(1 -.27) scale(1 -1)"><path d="M-22 78L-16 0H-4L0 60 8 6H20L22 78 32 100 28 140 14 148 30 160 10 174H-10L-30 160-14 148-30 138-34 96z"/></g><ellipse class="gd-contact" cx="-9" cy="0" rx="14" ry="3"/><ellipse class="gd-contact" cx="13" cy="-5" rx="13" ry="3"/>
${line('ar-leg', 11, 'M9-72L12-22')}${line('ar-sock', 10, 'M12-26v7')}<path class="my-boot" d="M5-22h14l2 14q0 3-3 3H7q-3 0-3-3z"/><path class="my-boot-s" d="M4-8h17v4H4z"/>
${line('ar-leg', 12, 'M-9-72L-10-18')}${line('ar-sock', 11, 'M-10-22v8')}<path class="my-boot" d="M-18-18h15l2 15q0 3-3 3h-13q-3 0-3-3z"/><path class="my-boot-s" d="M-20-4H-1v4h-19z"/>
<path class="ar-shorts" d="M-20-92H20L21-48H4L0-74-3-44H-21z"/>
${line('ar-sl', 11, 'M-20-132L-27-108')}${line('ar-leg', 7.5, 'M-27-108L-25-84')}${line('ar-sl', 11, 'M20-132L27-110')}${line('ar-leg', 7.5, 'M27-110L30-88')}<circle class="ar-skin" cx="-25" cy="-81" r="4.5"/><circle class="ar-skin" cx="30.5" cy="-85" r="4.5"/>
<path class="s-pink" d="M-20-138Q0-148 20-138L21-88Q0-82-21-88z"/><path class="ar-skin" d="M-5-152H5V-140H-5z"/><circle class="ar-skin" cx="0" cy="-156" r="11"/><path class="my-hair" d="M-11-160H11C12-150 8-144 0-144S-12-150-11-160z"/>
<path class="ar-hat" d="M-24-160q24 8 48 0-6 7-24 7t-24-7z"/><path class="ar-hat" d="M-12-160q0-14 8-14 4 2 8 0 8 0 8 14-12 4-24 0z"/><path class="ar-hat-b" d="M-12-163q12 4 24 0v3.500q-12 4-24 0z"/>
<path class="ar-pack" d="M-16-136q0-7 7-7H9q7 0 7 7l2 38q0 6-6 6h-24q-6 0-6-6z"/><path class="ar-pack-2" d="M-13-116h26l1 18q0 3-3 3h-22q-3 0-3-3zM-16-136q0-7 7-7H9q7 0 7 7v7q-16 5-32 0z"/>${line('ar-steel', 1.6, 'M-7-134v12M7-134v12')}
${tube('ar-mat', 10, 'M-19-86H19')}${line('ar-strap', 1.8, 'M-10-92v11M10-92v11')}${line('ar-hi', 1.6, 'M-22-159q-1-1 1 0M17-137Q21-120 19-96')}`;

// A numbered speech bubble with two lines, its tail ending at (tx, ty).
function bubble(x, y, w, n, rows, [bx, tx, ty]) {
  const h = 68;
  const edge = ty > y ? y + h - 1 : y + 1;
  const shape = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22"/><path d="M${bx - 11} ${edge}Q${bx - 4} ${n1((edge + ty) / 2)} ${tx} ${ty}Q${bx + 9} ${n1((edge + ty) / 2)} ${bx + 13} ${edge}z"/>`;
  return `<g class="ar-bub-s" transform="translate(2 4)">${shape}</g><g class="ar-bub">${shape}</g><circle class="ar-num-b" cx="${x + 25}" cy="${y + 34}" r="15"/><text class="ar-num" x="${x + 25}" y="${y + 41}">${n}</text>${rows.map((t, i) => `<text class="ar-t" x="${x + 49}" y="${y + 29 + i * 25}">${t}</text>`).join('')}`;
}

const draw = () => `${DEFS}
<g transform="translate(-110 ${290 - HORIZON * 1.25}) scale(1.25)">${backdrop(false)}</g>
${line('ar-tracks', 7, 'M-20 482C60 478 60 448 10 432M-20 498C110 492 130 446 82 430').replace('<path', '<path stroke-dasharray="3 3"')}
<g transform="translate(206 6) scale(1.12)">${teahouse()}</g>
${grain('gr-d', 9, 260, [-20, 420, 710, 500], (u, v) => 0.4 + v * 0.5)}
${put(-46, 424, 0.92, car())}${put(278, 430, 0.68, newcomer())}
${mayor(628, 480, 0.5)}
${bubble(-6, 196, 214, 1, ['Park out front,', 'off the street'], [70, 62, 292])}
${bubble(452, 20, 208, 2, ['Check in at', 'the Teahouse'], [486, 432, 150])}
${bubble(436, 144, 268, 3, ['I’ll show you where', 'to park and set up'], [588, 606, 270])}`;

export const arriving = {
  box: '-20 0 730 500',
  alt: 'Drawing: arriving at camp, in three steps. One: a dusty car, its roof loaded with bags, is parked out front, off the street. Two: someone with a backpack walks up to the glowing Teahouse to check in. Three: the Camp Mayor, in a top hat and a long red coat, holds a clipboard and says: I’ll show you where to park and set up.',
  draw
};
