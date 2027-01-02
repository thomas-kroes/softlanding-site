// In line at the gate, for "Getting there and back": a pickup packed the way
// camp packs, from a photo of a camper's own: a tarp over the load with orange
// straps, a bike on top, totes and a water jug on a rack behind. Cars wait
// ahead, all the way to the horizon, so everyone gets out for tea.

import { DEFS, backdrop, grain, n1, HORIZON } from '../camp-scene.js';
import { bike, jug } from '../guide-drawings.js';
import { car } from './arriving.js';
import { CAST_DEFS, cup, figure } from './cast.js';
import { line } from './outfit.js';

const fill = (cls, d) => `<path class="${cls}" d="${d}"/>`;

const wheel = (x) => `<circle class="gt-tyre" cx="${x}" cy="-34" r="34"/><circle class="gt-tread" cx="${x}" cy="-34" r="31.500"/><circle class="gt-rim" cx="${x}" cy="-34" r="21"/><path class="gt-spoke" d="${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `M${n1(x + 6 * Math.cos(a))} ${n1(-34 + 6 * Math.sin(a))}L${n1(x + 18 * Math.cos(a))} ${n1(-34 + 18 * Math.sin(a))}`; }).join('')}"/><circle class="gt-tyre" cx="${x}" cy="-34" r="5"/>${line('gt-dust-l', 2, `M${x - 26} -19a30 30 0 0 0 20 13`)}`;

const tote = (x, y, w, h) => `${fill('gt-tote', `M${x} ${y}h${w}l-4 ${h}h${8 - w}z`)}${line('gt-rib', 2, [0.25, 0.5, 0.75].map((t) => `M${n1(x + w * t)} ${y + 12}v${h - 18}`).join(''))}${fill('gt-lid', `M${x - 4} ${y - 5}h${w + 8}v8h${-w - 8}z`)}`;

// Side on, facing right; 0 is the ground, x 0 the back of the bed.
const BODY = 'M4-96H206L214-160Q216-168 226-168H292Q300-168 306-162L340-108Q392-106 412-98 424-92 424-78V-44Q424-34 414-34H390A40 40 0 0 0 310-34H156A40 40 0 0 0 76-34H10Q2-34 2-42z';
function truck() {
  const load = 'M10-94C6-132 22-150 52-158 92-172 150-174 182-164 204-156 210-130 208-94z';
  return `<g class="gt-cast" transform="skewX(28) scale(1 -.24)">${fill('', `${BODY}M-70-40H0V-150H-70zM10-94V-160H206V-94z`)}</g>
<ellipse class="gd-contact" cx="116" cy="0" rx="42" ry="6"/><ellipse class="gd-contact" cx="350" cy="0" rx="42" ry="6"/>
<g transform="translate(6 -266) scale(.34)">${bike()}</g>
${fill('gt-tarp', load)}${fill('gt-tarp-lo', 'M10-94C8-112 12-126 20-136 40-120 60-128 74-108 92-124 118-112 130-126 150-108 178-124 207-116L208-94z')}${line('gt-fold', 1.800, 'M40-154C50-138 46-126 58-114M96-168C90-150 104-140 98-122M140-171C150-154 140-144 152-126M182-164C176-150 188-140 184-126M66-150q12 8 18 2M120-152q10 8 16 0')}${line('gt-fold-l', 1.600, 'M34-150C42-140 40-130 48-122M104-168C98-152 112-142 106-126M150-170C160-154 150-146 160-130')}
${line('gt-strap', 5, 'M62-160Q68-128 64-95M158-172Q166-134 160-95')}${line('gt-strap', 3.500, 'M62-160L82-190M158-172L142-196')}
${line('gt-steel', 5, 'M-76-36H14M-76-36V-46')}${tote(-72, -84, 64, 46)}${tote(-68, -134, 58, 44)}<g transform="translate(-66 -186) scale(.52)">${jug()}</g>${line('gt-strap', 4.500, 'M-56-140V-38M-22-138V-38')}${fill('gt-strap-f', 'M-62-58l6-5 6 5-6 5zM-28-58l6-5 6 5-6 5z')}
${fill('gt-under', 'M16-40H414V-24H30z')}${fill('gt-body', BODY)}${fill('gt-body-lo', 'M2-62H424V-44Q424-34 414-34H390A40 40 0 0 0 310-34H156A40 40 0 0 0 76-34H10Q2-34 2-42z')}
${fill('gt-glass', 'M222-108L227-152Q228-158 234-158H254V-108zM262-108V-158H288Q294-158 298-153L326-108z')}
<clipPath id="gt-win"><path d="M262-108V-158H288Q294-158 298-153L326-108z"/></clipPath><g clip-path="url(#gt-win)">${figure('pinkcap', { at: [284, -128], k: 0.5, turn: -0.6, tilt: -3, arms: [] })}</g>
<clipPath id="gt-win2"><path d="M222-108L227-152Q228-158 234-158H254V-108z"/></clipPath><g clip-path="url(#gt-win2)">${figure('bob', { at: [240, -122], k: 0.46, turn: -0.4, tilt: -4, arms: [], mouth: 'grin' })}</g>
${line('gt-hi', 2, 'M6-94H204M228-166H292M342-106Q392-104 410-96')}${line('gt-seam', 1.500, 'M208-94V-38M258-108V-40M334-104Q330-60 312-40M258-46H212')}${line('gt-black', 5, 'M218-92h14M268-92h14')}${fill('gt-black-f', 'M322-116h14q4 0 4 4v14q0 4-4 4h-10q-4 0-4-4zM196-30H314V-22H200z')}
${fill('gt-lamp', 'M408-94Q422-90 423-78H404z')}${fill('s-red', 'M2-90h7v24H2z')}${fill('gt-black-f', 'M392-50H428V-34H392zM-2-46H14V-34H-2z')}
${fill('gt-dusty', 'M10-34Q30-54 74-46 78-40 76-34zM158-34Q200-56 308-46 310-40 310-34z')}
${wheel(116)}${wheel(350)}`;
}

function draw() {
  const ahead = [[650, 268, 0.4], [504, 252, 0.2], [466, 247, 0.13]];
  return `${DEFS}${CAST_DEFS}<g transform="translate(-250 -10)">${backdrop(false)}</g>
<path class="gt-haze" d="M380 240Q520 214 760 226V262Q560 268 380 252z"/>
${[...ahead].reverse().map(([x, y, k]) => `<g transform="translate(${n1(x - 160 * k)} ${y}) scale(${k})">${car()}</g>`).join('')}
${line('gt-track', 9, 'M20 402C240 396 470 372 640 268').replace('<path', '<path stroke-dasharray="3 5"')}${grain('gr-d', 8, 260, [40, HORIZON + 50, 700, 420], (u, v) => 0.3 + v * 0.6)}
<g transform="translate(136 376) scale(.9)">${truck()}</g>
<ellipse class="gd-contact" cx="570" cy="403" rx="44" ry="6"/>${figure('honey', { at: [570, 180], k: 0.84, pose: 'stand', turn: -0.7, tilt: -4, arms: [[[-54, 100], [-22, 96]], [[56, 104], [48, 146]]], held: [cup] })}`;
}

export const gettingThere = {
  box: '56 14 636 402',
  alt: 'Drawing: a dusty pickup waits in the line at the gate, cars ahead of it to the horizon. Its bed is packed high under a tarp with orange straps, a pink bike rides on top, and totes and a full water jug are strapped to a rack at the back. Two campers wait in the cab, one in a faded pink cap and a jungle shirt, and one with a short black fringe and goggles. A camper with very long hair and orange beads stands beside it with a bowl of tea.',
  draw
};
