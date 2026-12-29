// A string of numbered paper lanterns, for drawings that show steps: one
// hangs over each step, with the number it has in the list on the page.
//
// `xs` is where each step stands, left to right; `y` is how high the string
// is tied at both ends, `x0` and `x1`.

import { n1 } from '../camp-scene.js';

const PAPER = ['gold', 'red', 'olive', 'pink', 'blue'];

export function stepLanterns(xs, y = 34, x0 = 40, x1 = 710, sag = 22) {
  const mid = (x0 + x1) / 2;
  const at = (x) => y + sag * (1 - ((x - mid) / ((x1 - x0) / 2)) ** 2);
  const lanterns = xs.map((x, i) => {
    const cy = at(x) + 34;
    const ribs = [-0.68, -0.36, 0.36, 0.68].map((t) => { const w = 22 * Math.sqrt(1 - t * t); return `M${n1(x - w)} ${n1(cy + 19 * t)}q${n1(w)} ${t < 0 ? -3 : 3} ${n1(w * 2)} 0`; }).join('');
    return `<g class="sl-${PAPER[i % PAPER.length]}"><circle class="gd-night" cx="${x}" cy="${n1(cy)}" r="52" fill="url(#cs-glow)"/><path class="sl-cord" d="M${x} ${n1(at(x))}V${n1(cy - 20)}"/>
<ellipse class="sl-paper" cx="${x}" cy="${n1(cy)}" rx="22" ry="19"/><path class="sl-shade" d="M${x + 9} ${n1(cy - 17.4)}A22 19 0 0 1 ${x + 9} ${n1(cy + 17.4)}A30 26 0 0 0 ${x + 9} ${n1(cy - 17.4)}z"/><path class="sl-rib" d="${ribs}"/>
<circle class="sl-disc" cx="${x}" cy="${n1(cy)}" r="12.5"/><text class="sl-num" x="${x}" y="${n1(cy + 6.2)}">${i + 1}</text>
<path class="sl-cap" d="M${x - 7} ${n1(cy - 21)}h14v4h-14zM${x - 7} ${n1(cy + 17)}h14v4h-14z"/></g>`;
  }).join('');
  const line = `M${x0} ${y}Q${mid} ${y + sag * 2} ${x1} ${y}`;
  return `<path class="sl-cord" d="${line}"/>${lanterns}`;
}
