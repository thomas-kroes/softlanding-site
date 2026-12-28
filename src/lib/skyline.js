// Camp on the horizon, along the top of the footer: the big Palenque Norte
// tent on its two poles with the sign hung between them, and the round
// one-pole Teahouse beside it with its ensō board, under one string of
// lanterns. It is drawn 2400 units wide around those two, so a wide screen
// shows more of camp and a phone shows the tents.
//
// Inline SVG, coloured by classes in site.css ("the skyline").

import { raw } from './html.js';

const GROUND = 150;
const EAVE = 100;
const PEAK = 34;
const n = (v) => String(Math.round(v * 10) / 10);
const row = (from, to, count) => Array.from({ length: count + 1 }, (_, i) => from + ((to - from) * i) / count);

// Canvas hangs in a curve from the top of a pole to the eave.
const hang = (px, x) => `${n(px + (x - px) * 0.3)} ${n(PEAK + (EAVE - PEAK) * 0.7)}`;
const gore = (px, a, b) => `M${n(px)} ${PEAK}Q${hang(px, a)} ${n(a)} ${EAVE}H${n(b)}Q${hang(px, b)} ${n(px)} ${PEAK}Z`;
// Every other panel of a roof is a shade darker.
const striped = (panels) => ['fs-roof', 'fs-roof-2'].map((c, k) => `<path class="${c}" d="${panels.filter((_, i) => i % 2 === k).join('')}"/>`).join('');

// Seen from the side, the panels of a round roof get narrower towards the edge.
const around = (cx, r, count) => row(-90, 90, count).map((deg) => cx + r * Math.sin((deg * Math.PI) / 180));
const pairs = (xs) => xs.slice(1).map((x, i) => [xs[i], x]);

const pole = (x, c) => `<path class="fs-pole" d="M${x} ${PEAK + 4}V14"/><path class="${c}" d="M${x} 14q9 -3 13 2 6 3 12 -1 -3 7 -12 7 -8 -2 -13 1Z"/>`;

// Walls, the scalloped edge in the colours of the silks, and guy ropes.
function skirt(l, r) {
  const scallops = pairs(row(l - 2, r + 2, Math.round((r - l) / 10)));
  return `<path class="fs-rope" d="M${l} ${EAVE}L${l - 17} ${GROUND}M${r} ${EAVE}L${r + 17} ${GROUND}"/>
<path class="fs-wall" d="M${l + 5} ${EAVE}H${r - 5}V${GROUND}H${l + 5}Z"/>
<path class="fs-seam" d="${row(l + 5, r - 5, Math.round((r - l) / 19)).slice(1, -1).map((x) => `M${n(x)} ${EAVE}V${GROUND}`).join('')}"/>`
  + `|${['fs-red', 'fs-amber', 'fs-pink', 'fs-olive'].map((c, k) => `<path class="${c}" d="${scallops.filter((_, i) => i % 4 === k).map(([a, b]) => `M${n(a)} ${EAVE - 1}H${n(b)}V${EAVE + 3}Q${n((a + b) / 2)} ${EAVE + 11} ${n(a)} ${EAVE + 3}Z`).join('')}"/>`).join('')}`;
}

function bigTent(x) {
  const [l, r, p1, p2] = [x, x + 270, x + 80, x + 190];
  const [walls, edge] = skirt(l, r).split('|');
  const ridge = (t) => PEAK + 4 * 20 * t * (1 - t);
  const left = around(p1, 80, 10).slice(0, 6);
  const right = around(p2, 80, 10).slice(5);
  const middle = pairs(row(0, 1, 6)).map(([a, b]) => {
    const top = row(a, b, 4).map((t) => `${n(p1 + t * 110)} ${n(ridge(t))}`);
    return `M${top.join('L')}V${EAVE}H${n(p1 + a * 110)}Z`;
  });
  const mid = (p1 + p2) / 2;
  const heads = [-30, -20, -9, 6, 17, 28].map((d, i) => `M${mid + d - 4} ${GROUND}v-5a4 4 0 0 1 8 0v5Z M${mid + d - 2.6} ${GROUND - 11 - (i % 2)}a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z`).join('');
  return `<ellipse class="fs-halo" cx="${mid}" cy="126" rx="190" ry="60" fill="url(#fs-glow)"/>${walls}
<path class="fs-in" d="M${mid - 44} ${GROUND}V${EAVE}H${mid + 44}V${GROUND}Z"/>
<path class="fs-flap" d="M${mid - 44} ${EAVE}H${mid - 26}Q${mid - 32} 128 ${mid - 44} 134ZM${mid + 44} ${EAVE}H${mid + 26}Q${mid + 32} 128 ${mid + 44} 134Z"/>
<path class="fs-folk" d="M${mid - 3} ${GROUND - 14}l1 -15q2 -3 4 0l1 15ZM${mid - 3} ${GROUND - 34}a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z${heads}"/>
${striped([...pairs(left).map(([a, b]) => gore(p1, a, b)), ...middle, ...pairs(right).map(([a, b]) => gore(p2, a, b))])}
${edge}${pole(p1, 'fs-red')}${pole(p2, 'fs-amber')}
<path class="fs-rope" d="M${p1 + 2} ${PEAK + 4}L${mid - 44} 65M${p2 - 2} ${PEAK + 4}L${mid + 44} 65"/>
<rect class="fs-sign" x="${mid - 51}" y="64" width="102" height="27" rx="2"/><text class="fs-name" x="${mid}" y="81.5" text-anchor="middle">palenque norte</text>`;
}

function teahouse(cx) {
  const R = 84;
  const [walls, edge] = skirt(cx - R, cx + R).split('|');
  // Two people on cushions, a low table and the pot between them.
  const sitter = (x, s) => `<g transform="translate(${x} ${GROUND}) scale(${s} 1)"><path class="fs-folk" d="M-9 0q-1 -5 4 -6 -1 -10 5 -11 5 1 5 6l6 4 -1 2 -6 -1 0 2 6 1q2 2 1 3Z"/><circle class="fs-folk" cx="0.5" cy="-20.5" r="3.5"/></g>`;
  return `<ellipse class="fs-halo" cx="${cx}" cy="126" rx="140" ry="60" fill="url(#fs-glow)"/>${walls}
<path class="fs-in" d="M${cx - 40} ${GROUND}V${EAVE}H${cx + 40}V${GROUND}Z"/>
<path class="fs-flap" d="M${cx - 40} ${EAVE}H${cx - 22}Q${cx - 28} 128 ${cx - 40} 134ZM${cx + 40} ${EAVE}H${cx + 22}Q${cx + 28} 128 ${cx + 40} 134Z"/>
${sitter(cx - 21, 1)}${sitter(cx + 21, -1)}
<path class="fs-folk" d="M${cx - 9} ${GROUND - 6}h18v2h-2v4h-2v-4h-10v4h-2v-4h-2Z"/><path class="fs-red" d="M${cx - 4} ${GROUND - 6}q-2 -7 4 -7t4 7ZM${cx + 3} ${GROUND - 9}l4 -3 1 1 -4 5Z"/>
<path class="fs-steam" d="M${cx + 7} ${GROUND - 15}q-3 -4 0 -7t0 -7"/>
${striped(pairs(around(cx, R, 10)).map(([a, b]) => gore(cx, a, b)))}
${edge}${pole(cx, 'fs-pink')}`;
}

// The ensō board, on its timber posts between the tents.
const enso = (x) => `<path class="fs-post" d="M${x} 92V${GROUND}M${x + 33} 92V${GROUND}"/><rect class="fs-board" x="${x - 1}" y="97" width="35" height="29" rx="1.5"/><path class="fs-enso" d="M${x + 20} 103.5a8.3 8.3 0 1 0 4.5 4.5"/>`;

// Lanterns along a sagging wire, from one point to another.
function lanterns([x1, y1], [x2, y2], sag, count) {
  const at = (t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + 4 * sag * t * (1 - t)];
  const bulbs = row(0, 1, count + 1).slice(1, -1).map((t) => at(t));
  return `<path class="fs-wire" d="M${x1} ${y1}Q${n((x1 + x2) / 2)} ${n((y1 + y2) / 2 + 2 * sag)} ${x2} ${y2}"/>${bulbs.map(([x, y]) => `<circle class="fs-halo" cx="${n(x)}" cy="${n(y + 5)}" r="11" fill="url(#fs-glow)"/><circle class="fs-bulb" cx="${n(x)}" cy="${n(y + 5)}" r="3"/>`).join('')}`;
}

// The rest of camp, further off: small tents, trailers and a shade.
function neighbours() {
  const tent = (x, w, h) => `M${x} ${GROUND}L${x + w / 2} ${GROUND - h}L${x + w} ${GROUND}Z`;
  const van = (x, w) => `M${x} ${GROUND - 4}V${GROUND - 30}q0 -4 4 -4H${x + w - 10}q5 0 7 6l3 12v12ZM${x + 8} ${GROUND - 4}a5 5 0 1 0 10 0ZM${x + w - 20} ${GROUND - 4}a5 5 0 1 0 10 0Z`;
  const shade = (x) => `M${x} ${GROUND}v-26h-5l9 -8h62l9 8h-5v26h-3v-26h-64v26Z`;
  const lit = (x, w, h) => `M${x + w / 2 - w * 0.13} ${GROUND}L${x + w / 2} ${GROUND - h * 0.62}L${x + w / 2 + w * 0.13} ${GROUND}Z`;
  const T = [[70, 58, 36], [122, 44, 26], [430, 64, 40], [690, 50, 30], [838, 62, 38], [1590, 56, 34], [1640, 42, 25], [1880, 66, 40], [2140, 50, 30], [2290, 60, 36]];
  return `<path class="fs-far" d="${T.map((t) => tent(...t)).join('')}${van(230, 92)}${van(560, 84)}${van(1722, 92)}${van(2010, 84)}${shade(330)}${shade(1936)}${shade(748)}"/>
<path class="fs-lit" d="${T.filter((_, i) => i % 2 === 0).map((t) => lit(...t)).join('')}M246 124h16v9h-16ZM272 124h16v9h-16ZM576 124h14v9h-14ZM1738 124h16v9h-16ZM1764 124h16v9h-16ZM2026 124h14v9h-14Z"/>`;
}

export const skyline = () => raw(`<svg class="ftr-camp" viewBox="26 0 2374 150" width="2374" height="150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><radialGradient id="fs-glow"><stop offset="0" class="fs-g1"/><stop offset="1" class="fs-g0"/></radialGradient></defs>
<path class="fs-hill-1" d="M0 150V104L90 92 170 98 290 74 350 84 430 70 540 90 640 82 760 62 830 74 920 66 1040 88 1180 78 1290 90 1420 68 1500 78 1600 60 1690 76 1800 70 1930 90 2050 76 2160 86 2270 68 2400 88V150Z"/>
<path class="fs-hill-2" d="M0 150V122L140 112 260 119 400 104 520 116 660 108 800 120 960 106 1100 118 1300 110 1480 121 1620 106 1780 117 1920 108 2080 120 2240 110 2400 119V150Z"/>
${neighbours()}
${lanterns([932, 62], [1057, 24], 20, 5)}${lanterns([1167, 24], [1366, 24], 20, 7)}${lanterns([1366, 24], [1494, 62], 20, 5)}
<path class="fs-post" d="M932 58V150M1494 58V150"/>
${bigTent(977)}${teahouse(1366)}${enso(1255)}
</svg>`);
