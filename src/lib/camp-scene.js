// The drawings on the donate page: one stretch of camp from night to morning,
// cut into three pictures that join up side by side on wide screens, and the
// string of lanterns that counts what has come in. Everything is inline SVG,
// coloured by classes in site.css ("camp scene"), so there is nothing to load.

import { html, raw } from './html.js';

const TILE = 480;
const HEIGHT = 500;

// Sky, stars, hills and ground run across all three pictures.
const STARS = [[40, 60, 2], [96, 28, 1.5], [150, 88, 1.5], [330, 40, 2], [392, 96, 1.5], [440, 34, 1.5], [70, 150, 1.5], [520, 70, 2], [588, 38, 1.5], [664, 92, 1.5], [748, 44, 2], [842, 84, 1.5], [906, 36, 1.5]];
const backdrop = (id) => `<defs><linearGradient id="${id}-sky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="260"><stop offset="0" class="sk-1"/><stop offset=".36" class="sk-2"/><stop offset=".66" class="sk-3"/><stop offset="1" class="sk-4"/></linearGradient><linearGradient id="${id}-dust" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0"><stop offset="0" class="du-1"/><stop offset=".5" class="du-2"/><stop offset="1" class="du-3"/></linearGradient><radialGradient id="${id}-glow"><stop offset="0" class="glow-in"/><stop offset="1" class="glow-out"/></radialGradient></defs>
<rect width="1440" height="${HEIGHT}" fill="url(#${id}-sky)"/>
${STARS.map(([x, y, r]) => `<circle class="c-cream" cx="${x}" cy="${y}" r="${r}"/>`).join('')}
<circle class="c-sun" cx="1262" cy="212" r="74"/><path class="l-sun" d="M1262 112V84M1333 141l20-20M1191 141l-20-20M1362 212h28M1162 212h-28"/>
<path class="hill-far" d="M0 352V312l70-24 60 14 90-40 84 34 74-20 96 32 80-38 98 26 92-36 110 40 84-22 96 30 92-42 100 34 84-26 130 38v38z"/>
<path class="hill-near" d="M0 366v-26l120-16 130 18 150-24 170 22 160-18 170 20 190-24 160 22 190-14v40z"/>
<rect y="358" width="1440" height="142" fill="url(#${id}-dust)"/>
<path class="crack" d="M30 452l60-10 34 16 70-8M250 476l46-14 60 10M520 462l52-12 40 14 64-6M830 474l50-14 48 10M1010 460l66-12 38 16M1230 474l54-14 70 12"/>`;

// The lights hang from the tent to the shower to the pole by the solar panels.
const BULBS = [[462, 224], [502, 243], [544, 248], [586, 240], [626, 218], [842, 205], [884, 226], [926, 232], [966, 222]];
const lights = (id) => `<path class="wire" d="M424 196Q540 290 652 184M798 176Q900 262 996 196"/>${BULBS.map(([x, y], i) => `<g${i % 3 === 0 ? ` class="f${(i / 3) + 1}"` : ''}><circle cx="${x}" cy="${y}" r="20" fill="url(#${id}-glow)"/><circle class="c-gold" cx="${x}" cy="${y}" r="6"/></g>`).join('')}`;

const paper = (x, y, r, c, id) => `<path class="wire" d="M${x} ${y - r - 22}v22"/><circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="url(#${id}-glow)"/><ellipse class="${c}" cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.86}"/><path class="rib" d="M${x - r * 0.9} ${y - r * 0.32}h${r * 1.8}M${x - r * 0.9} ${y + r * 0.32}h${r * 1.8}"/>`;

const TEAHOUSE = (id) => {
  const eave = [40, 88, 136, 184, 232, 280, 328, 376, 424];
  const silk = ['c-red', 'c-gold', 'c-pink', 'c-olive', 'c-red', 'c-gold', 'c-pink', 'c-olive'];
  const cup = (x, y) => `<path class="c-cream" d="M${x - 8} ${y}h16l-2 8a4 4 0 0 1-4 3h-4a4 4 0 0 1-4-3z"/>`;
  return `<path class="rope" d="M40 196L6 398M424 196l32 202"/>
<path class="c-inside" d="M58 196h348v212H58z"/><ellipse cx="232" cy="330" rx="190" ry="120" fill="url(#${id}-glow)"/>
<path class="c-wood" d="M228 90h8v300h-8zM54 196h8v212h-8zM402 196h8v212h-8z"/>
${silk.map((c, i) => `<path class="${c}" d="M232 66L${eave[i]} 196q24 20 48 0z"/>`).join('')}
<path class="flag" d="M232 66V34l34 10-34 11"/>
${paper(118, 262, 17, 'c-gold', id)}${paper(346, 262, 17, 'c-gold', id)}${paper(290, 246, 12, 'c-pink', id)}${paper(174, 246, 12, 'c-red', id)}
<ellipse class="c-red" cx="232" cy="410" rx="186" ry="30"/><ellipse class="rug-line" cx="232" cy="410" rx="164" ry="22"/><ellipse class="rug-line rug-2" cx="232" cy="410" rx="138" ry="15"/>
<g class="c-olive"><circle cx="116" cy="322" r="17"/><path d="M80 404c0-42 12-62 36-62s38 22 40 46l22 4-2 10-34 2z"/></g>
<g class="c-pink"><circle cx="350" cy="322" r="17"/><path d="M386 404c0-42-12-62-36-62s-38 22-40 46l-22 4 2 10 34 2z"/></g>
<path class="c-wood" d="M168 382h130v10H168zM180 392h8v18h-8zM278 392h8v18h-8z"/>
<path class="c-cream" d="M216 382c-10-6-12-26 2-32h28c14 6 12 26 2 32zM224 348a8 6 0 0 1 16 0zM250 362l16-10 3 4-16 16z"/><path class="handle" d="M214 356c-14-2-14 20 0 20"/>
${cup(188, 371)}${cup(284, 371)}
<path class="steam" d="M270 340c-8-10 8-16 0-28M282 338c-6-8 6-14 0-22"/>`;
};

const SHOWER = () => {
  const slats = (x, w, from, to) => { let s = ''; for (let y = from; y < to; y += 17) s += `M${x} ${y}h${w}v14h-${w}z`; return s; };
  return `<path class="gust" d="M500 300h72a16 16 0 1 0-16-16M486 322h112a14 14 0 1 1-14 14M520 344h46"/>
<path class="rope" d="M650 186L584 402M800 186l66 216"/>
<path class="c-inside" d="M656 190h138v212H656z"/>
<path class="c-wood" d="M646 178h12v232h-12zM792 178h12v232h-12z"/><path class="brace" d="M652 236l30-46M798 236l-30-46"/>
<path class="c-olive" d="M630 184l190-20v18l-190 20z"/>
<path class="pipe" d="M778 200v14h-24"/><path class="c-cream" d="M736 212h26l5 10h-36z"/>
<path class="drops" d="M738 230v8M748 234v9M758 230v8M734 246v8M744 251v8M754 247v8"/>
<circle class="c-skin" cx="712" cy="262" r="19"/><path class="c-ink" d="M693 262c-3-26 40-30 39-4-10-4-20-9-26-12-3 7-8 12-13 16z"/><circle class="c-ink" cx="708" cy="234" r="8"/><path class="smile" d="M707 268q6 5 11 0"/>
<path class="c-skin" d="M690 300c2-14 12-18 22-18s22 4 24 18z"/>
<path class="c-wood2" d="${slats(662, 126, 292, 390)}"/><path class="c-wood" d="M640 402h170v12H640z"/>
<path class="c-pink" d="M744 286h30v62h-30z"/><path class="stripe" d="M744 326h30M744 336h30"/>
<path class="c-gold" d="M836 380h15v22h16c8 0 9 11 7 14h-38zM868 384h15v20h16c8 0 9 9 7 12h-38z"/>
<path class="c-cream" d="M596 372h34a4 4 0 0 1 4 4v36a4 4 0 0 1-4 4h-34a4 4 0 0 1-4-4v-36a4 4 0 0 1 4-4zM602 362h12v10h-12z"/><path class="water" d="M592 390h42v22a4 4 0 0 1-4 4h-34a4 4 0 0 1-4-4z"/>`;
};

const SOLAR = () => {
  const panel = (x) => `<path class="stand" d="M${x + 40} 372l-14 44M${x + 104} 330l18 86"/><path class="c-panel" d="M${x} 388l44-92h100l-44 92z"/><path class="cells" d="M${x + 25} 388l44-92M${x + 50} 388l44-92M${x + 75} 388l44-92M${x + 15} 357h100M${x + 30} 326h100"/><path class="shine" d="M${x + 58} 304h22l-36 76H${x + 22}z"/>`;
  return `<path class="c-wood" d="M991 186h10v230h-10z"/>
${panel(1046)}${panel(1166)}${panel(1286)}
<path class="cable" d="M1070 392c-6 34-20 34-34 26"/>
<rect class="c-ink" x="968" y="372" width="66" height="48" rx="8"/><path class="c-gold" d="M1005 378l-15 20h10l-4 16 16-21h-11z"/><path class="cable" d="M996 372v-60"/>`;
};

const SCENES = {
  teahouse: [0, TEAHOUSE, 'Drawing: two people sit on a rug in the Teahouse at night, tea steaming between them under coloured silks and paper lanterns.'],
  shower: [1, SHOWER, 'Drawing: someone smiles under a warm-lit wooden shower that stands firm while the wind blows, with boots outside and a jug of water beside it.'],
  solar: [2, SOLAR, 'Drawing: the sun rises over solar panels that feed the string of lights running through camp.']
};

// A smaller `height` gives a flatter picture, cropped mostly at the top.
export function campScene(name, height = HEIGHT) {
  const [n, draw, alt] = SCENES[name];
  const id = `cs-${name}`;
  const top = Math.max(0, HEIGHT - height - 50);
  return html`<svg class="scene" viewBox="${n * TILE} ${top} ${TILE} ${height}" role="img" aria-label="${alt}">${raw(backdrop(id) + lights(id) + draw(id))}</svg>`;
}

// One lantern for every $1,000, seven to a string. `lit` are glowing, the next
// one flickers, and `marks` puts an amount under a lantern.
const SEVEN = 7;
const COLOURS = ['c-gold', 'c-red', 'c-olive', 'c-pink'];
export function lanternStrings({ count, lit, marks }) {
  const strings = [];
  for (let from = 0; from < count; from += SEVEN) {
    const n = Math.min(SEVEN, count - from);
    const width = n * 88;
    const at = (i) => {
      const t = (i + 0.5) / n;
      return [Math.round(width * t), Math.round(12 + 4 * 34 * t * (1 - t))];
    };
    const one = (i) => {
      const [x, y] = at(i);
      const k = from + i;
      const state = k < lit ? 'is-lit' : k === lit ? 'is-next' : 'is-out';
      const mark = marks[k + 1];
      return `<g class="ln ${state} ${COLOURS[k % COLOURS.length]}"><path class="wire" d="M${x} ${y}v14"/><circle class="halo" cx="${x}" cy="${y + 40}" r="44" fill="url(#ln-glow-${from})"/><path class="cap" d="M${x - 9} ${y + 14}h18v5h-18zM${x - 9} ${y + 62}h18v5h-18z"/><ellipse class="body" cx="${x}" cy="${y + 40}" rx="28" ry="23"/><path class="rib" d="M${x - 26} ${y + 32}h52M${x - 28} ${y + 40}h56M${x - 26} ${y + 48}h52"/>${mark ? `<text class="mark" x="${x}" y="${y + 92}" text-anchor="middle">${mark}</text>` : ''}</g>`;
    };
    strings.push(`<svg viewBox="0 0 ${width} 150" aria-hidden="true" focusable="false"><defs><radialGradient id="ln-glow-${from}"><stop offset="0" class="glow-in"/><stop offset="1" class="glow-out"/></radialGradient></defs><path class="wire" d="M0 12Q${width / 2} 80 ${width} 12"/>${Array.from({ length: n }, (_, i) => one(i)).join('')}</svg>`);
  }
  return raw(strings.join(''));
}
