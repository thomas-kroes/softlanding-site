// "camp-jobs": the four places to work, on the Shifts and Camp jobs pages. The
// Teahouse on the left, Palenque Norte with a talk on, the Love Kitchen on the
// right, and the Camp Mayor in front of it all with a hat, a staff and a
// clipboard. The tent, the kitchen's canopy and the painted boards on timber
// posts follow our photos (build, tent-silks, pn-screen, signage); the stove,
// its gas bottle, the top hat and the coat follow product photos.

import { DEFS, HORIZON, backdrop, teahouse, grain, n1 } from '../camp-scene.js';
import { arc, flower, tube } from '../guide-drawings.js';

const FEET = 566; // where the Mayor stands
const SIZE = 0.6; // and how big

const put = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
const glow = (x, y, r) => `<circle class="gd-night" cx="${x}" cy="${y}" r="${r}" fill="url(#cs-glow)"/>`;
const line = (cls, w, d) => `<path class="${cls}" stroke-width="${w}" d="${d}"/>`;
const contact = (x, y, rx, ry = 4) => `<ellipse class="gd-contact" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;

// Palenque Norte: a pole tent with three peaks, one side tied open for a talk.
function palenqueNorte() {
  const [eave, base] = [286, 394];
  const [l, r] = [322, 654];
  const [ol, or] = [430, 640];
  const roof = `M${l} ${eave}C356 262 382 226 396 190C418 216 460 202 488 166C516 202 558 216 580 190C594 226 620 262 ${r} ${eave}z`;
  const seam = (px, py, x) => `M${px} ${py}Q${n1(px + (x - px) * 0.35)} ${n1(py + 58)} ${x} ${eave}`;
  const silks = ['s-olive', 's-pink', 's-gold', 's-red'];
  const mid = (ol + or) / 2;
  const swags = [-1, 1].map((s) => silks.map((c, i) => {
    const x = mid + s * (100 - i * 3);
    const y = 288 + (3 - i) * 5;
    return `<path class="${c}" d="M${mid} ${y - 6}Q${mid + s * 52} ${y + 17} ${x} ${y - 8}v8Q${mid + s * 52} ${y + 27} ${mid} ${y + 3}z"/>`;
  }).join('')).join('');
  // The screen hangs from the tent's frame and has a black fringe, as ours does.
  const petals = Array.from({ length: 14 }, (_, i) => `<path class="jb-petal-${i % 2}" transform="rotate(${n1(i * 25.7)} 516 312)" d="M516 312q-9-22 0-40 9 18 0 40z"/>`).join('');
  const screen = `<path class="cord" d="M446 290v18M524 290v18"/><path class="jb-black" d="M441 306h88v5h-88z"/><g clip-path="url(#jb-screen)"><path class="jb-film" d="M444 310h82v46h-82z"/>${petals}<circle class="jb-moon" cx="516" cy="312" r="8"/></g>
<text class="jb-pn" x="449" y="337">palenque</text><text class="jb-pn" x="476" y="349">norte</text><path class="jb-black" d="M444 355h82v6l-4-2-4 2-4-2-4 2-4-2-4 2-4-2-4 2-4-2-4 2-4-2-4 2-4-2-4 2-4-2-4 2-4-2-4 2-4-2-4 2-2-1z"/>`;
  const mc = put(575, 390, 0.86, `<path class="jb-jean" d="M-11-46l-3 42h9l5-30 5 30h9l-3-42z"/><path class="jb-black" d="M-15-5h10v5h-15q0-4 5-5zM5-5h9q5 1 5 5H5z"/>
<path class="s-gold" d="M-13-76q13-6 26 0l1 33q-14 4-28 0z"/>${line('jb-sleeve', 7, 'M-10-71l-12 13')}${line('jb-skin-l', 5, 'M-22-58l-13-7')}<path class="jb-skin" d="M-38-70l3 1 1 7-4 0z"/>
<path class="jb-skin" d="M-4-84h8v9q-4 3-8 0z"/><ellipse class="jb-skin" cx="0" cy="-88" rx="7.6" ry="9"/>${line('jb-face', 1.6, 'M-4.5-89h0M1.5-89h0')}<path class="jb-hair" d="M-8-88c-2-12 5-14 10-12 7 1 8 8 5 16l-3-3c0-4-1-5-3-6-3 1-6 1-9 5z"/>
${line('jb-sleeve', 7, 'M10-71l8 14')}${line('jb-skin-l', 5, 'M18-57L6-71')}${line('jb-mic', 3.4, 'M7-69L1.5-78')}<circle class="jb-mesh" cx="0" cy="-80" r="3.2"/>`);
  const speaker = `${line('jb-tripod', 2.2, 'M614 340v48M614 374l-10 14M614 374l10 14')}<path class="jb-black" d="M605 312h18l2 30h-22z"/><circle class="jb-cone" cx="614" cy="331" r="7"/><circle class="jb-black" cx="614" cy="331" r="2.6"/><circle class="jb-cone" cx="614" cy="318" r="3"/>`;
  // The audience, sitting on the ground with their backs to us.
  const back = (x, y, k, cls, hair) => put(x, y, k, `<path class="rim" transform="translate(0 -1.2)" d="M-20 0c-1-8 4-11 8-12-1-12 2-18 12-19 10 1 13 7 12 19 4 1 9 4 8 12z"/><path class="${cls}" d="M-20 0c-1-8 4-11 8-12-1-12 2-18 12-19 10 1 13 7 12 19 4 1 9 4 8 12z"/><path class="${cls}" d="M-3-36h6v8h-6z"/>${hair}`);
  const bob = '<path class="rim" d="M-8-33c-2-18 18-18 16 0z"/><path class="p1" d="M-7.4-31c-3-18 17.8-18 14.8 0-4 2-10.8 2-14.8 0z"/>';
  const bun = '<circle class="rim" cx="0" cy="-41" r="8"/><circle class="p1" cx="0" cy="-40" r="7.7"/><circle class="p1" cx="0" cy="-49" r="4"/>';
  const cap = '<circle class="p1" cx="0" cy="-40" r="7.5"/><path class="s-red" d="M-8-40c-1-12 17-12 16 0q-8 3-16 0z"/>';
  const folds = [338, 356, 376, 394, 412].map((x) => `M${x} ${eave + 4}V${base - 3}`).join('');
  return `<path class="spill" fill="url(#jb-wash-out)" d="M${ol} ${base}H${or}L${or + 30} ${base + 58}H${ol - 40}z"/>
<path class="guy" d="M${l} ${eave}L292 392M488 166v-10"/>
<path class="in" d="M${ol - 6} ${eave - 4}H${or + 8}V${base}H${ol - 6}z"/><rect x="${ol - 6}" y="${eave - 4}" width="${or - ol + 14}" height="${base - eave + 4}" fill="url(#jb-wash)"/>
<path class="jb-floor" d="M${ol - 6} 378H${or + 8}V${base}H${ol - 6}z"/>
<path class="pole" d="M533.5 286h4v96h-4z"/>${screen}${swags}${speaker}${mc}
<path class="jb-tent-b" d="M${l} ${eave}H${ol + 6}Q${ol + 8} 330 ${ol - 6} 352T${ol - 10} ${base}H${l + 4}z"/><path class="jb-tent-c" d="M${r} ${eave}H${or - 8}Q${or - 8} 326 ${or + 2} 350T${or + 6} ${base}H${r - 2}z"/><path class="fold-d" d="${folds}"/>
<path class="tie" d="M${ol - 7} 351l9 3M${or + 2} 351l-6 2"/>
<path class="jb-tent" d="${roof}"/><path class="jb-tent-sh" d="M396 190C418 216 460 202 488 166 478 214 452 252 440 ${eave}H372Q392 236 396 190zM580 190C594 226 620 262 ${r} ${eave}H592Q590 236 580 190z"/>
<path class="fold-d" d="${[[396, 190, 346], [396, 190, 372], [396, 190, 410], [488, 166, 440], [488, 166, 472], [488, 166, 506], [488, 166, 538], [580, 190, 566], [580, 190, 592], [580, 190, 624]].map((a) => seam(...a)).join('')}"/>
<path class="jb-hem" d="M${l} ${eave}H${r}v7H${l}z"/><path class="bulbs gd-night" stroke-dasharray=".1 13" d="M${l + 6} ${eave + 4}H${r - 4}"/>
${line('jb-pole-l', 3, 'M488 168V140M396 192v-10M580 192v-10')}<path class="s-gold" d="M489 141c10-5 15 4 25 0 5-2 8-1 11-1-5 3-6 5-11 8-10 4-16-4-25 0z"/>
${back(452, 402, 0.9, 'p2', bun)}${back(486, 405, 0.92, 'p1', cap)}${back(520, 402, 0.88, 'p3', bob)}${back(608, 404, 0.9, 'p2', bob)}`;
}

// The Love Kitchen: an open canopy on poles, like the one in the build photo,
// with a camp stove on legs, fed by a hose from the gas bottle beside it.
function kitchen() {
  const base = 432;
  const [l, r, eave] = [656, 892, 304];
  let scallops = `M${l - 12} ${eave}H${r + 12}v8`;
  const n = 13;
  const w = (r - l + 24) / n;
  for (let i = 0; i < n; i++) scallops += `q${n1(-w / 2)} 11 ${n1(-w)} 0`;
  const pole = (x, y0, y1, k = 5) => tube('jb-alu', k, `M${x} ${y0}V${y1}`);
  const cooler = (x, y, lid, body) => `${contact(x + 19, y, 23)}<path class="${body}" d="M${x} ${y - 19}h38l-2 19H${x + 2}z"/><path class="${lid}" d="M${x - 1.5} ${y - 26}q0-2 2-2h37q2 0 2 2v7h-41z"/>${line('jb-cool-l', 1.6, `M${x + 13} ${y - 13}h12`)}<path class="jb-black" d="M${x + 16} ${y - 21}h6v4h-6z"/>`;
  const stove = `${contact(742, base + 1, 36)}
${line('jb-iron', 3, `M719 384L714 ${base}M765 384L770 ${base}M722 384L719 ${base - 6}M762 384L765 ${base - 6}`)}
<path class="jb-iron-f" d="M715 361h54v18h-54zM713 377h58v6h-58z"/><path class="jb-iron-f" d="M720 383h15v7h-15zM749 383h15v7h-15z"/>${line('jb-flame', 2.4, 'M722 376h12M750 376h12')}
${line('jb-steel-l', 1.6, 'M735 386h14')}<path class="s-red" d="M737 384h3v4h-3zM744 384h3v4h-3z"/>
<path class="jb-pot" d="M719 356h21v18q0 3-3 3h-15q-3 0-3-3z"/><path class="jb-pot-s" d="M734 357h6v17q0 3-3 3h-3z"/><path class="jb-stew" d="M719 356q10.5-3.5 21 0-10.5 3.5-21 0z"/>${line('jb-steel-l', 2, 'M718 361h-4M741 361h4')}
<path class="jb-iron-f" d="M746 372h22l-2 5h-18z"/><path class="s-gold" d="M749 372q3-4 6 0zM757 372q3-4 6 0z"/>`;
  // The hose leaves the valve on the bottle and meets the pipe between the burners.
  const gas = `${contact(696, base + 1, 14)}<path class="jb-gas" d="M685 411q0-9 11-9t11 9v15q0 4-3 4h-16q-3 0-3-4z"/><path class="jb-gas-s" d="M702 403.500q5 2 5 7.500v15q0 4-3 4h-4q3-13 2-26.500z"/><path class="jb-gas-s" d="M687 429h18v3h-18z"/>${line('jb-gas-l', 2.2, 'M689 403v-7h14v7')}<path class="jb-brass" d="M694 396h4v7h-4z"/><path class="s-red" d="M692 393h8v3h-8z"/>
${line('jb-black-l', 2.2, 'M698 399.500C712 397 706 414 722 412S741 402 742 387')}`;
  const chef = put(800, base, 1.07, `${contact(0, 0, 20)}<path class="jb-jean" d="M-10-48L-9-5h9l3-32 3 32h9l-1-43z"/><path class="jb-black" d="M-12-5H0v5h-17q0-4 5-5zM5-5h10v5H0q0-4 5-5z"/>
${line('jb-stripe', 8, 'M7-72L-6-55')}${line('jb-skin-2l', 5, 'M-6-55L-24-61')}
<path class="jb-stripe-f" d="M-9-78q11-5 21 1l3 33q-12 4-26 0z"/><path class="jb-apron" d="M-10-70l8-7 3 14 9 4 2 35q-13 4-23 0z"/>${line('jb-apron-l', 2, 'M-2-77L1-80M10-59h5')}${line('jb-fold-l', 1.4, 'M-7-42h9v8h-9z')}
<path class="jb-skin-2" d="M-3-86h9v10q-5 3-9 0z"/><path class="jb-skin-2" d="M-7.5-90c0-8 14-9 14 0 0 6-2 9-7 9.5-4 0-5.5-1-5.5-4l-2.5-1.500z"/><path class="s-pink" d="M-9-92c0-12 17-13 18-1l-1 3c-5-3-11-4-17-2z"/><path class="s-pink" d="M8-93q6-1 8 4-5 0-8-2zM8-91q4 3 3 8-4-2-4-7z"/>${line('jb-face', 1, 'M-4.5-88.500h1M-5.2-83.6q1.5 2.4 4.2 1.2')}
${line('jb-stripe', 8, 'M9-71L1-52')}${line('jb-skin-2l', 5, 'M1-52L-19-54')}`);
  const hands = `${line('jb-wood-l', 2.2, 'M774 367L728 357')}<circle class="jb-skin-2" cx="774.5" cy="367" r="3.2"/>${line('jb-steel-l', 1.8, 'M780 374L766 371')}<circle class="jb-skin-2" cx="779.5" cy="374" r="3.2"/>`;
  const jar = (x, c) => `<path class="${c}" d="M${x} 369h7v10h-7z"/><path class="jb-lid" d="M${x} 366.500h7v3h-7z"/>`;
  const table = `${contact(854, base - 2, 30, 3)}${line('jb-steel-l', 2.4, `M832 384L828 ${base - 3}M876 384L880 ${base - 3}M832 ${base - 3}L852 400L876 ${base - 3}`)}<path class="wd" d="M825 379h58v5h-58z"/><path class="wd-s" d="M825 382.500h58v2h-58z"/>
<path class="jb-bowl" d="M850 367h26q-1 12-9 12h-8q-8 0-9-12z"/><path class="s-red" d="M854 367q0-6 6-6t6 6z"/><path class="s-olive" d="M863 367q1-8 7-7 5 1 5 7z"/>${jar(828, 's-gold')}${jar(837, 's-red')}`;
  const rail = `${line('jb-steel-l', 2, `M${l} 330H${r}`)}<g>${line('jb-iron', 2.4, 'M675 331v13')}<circle class="jb-iron-f" cx="675" cy="353" r="10"/><circle class="jb-iron-i" cx="675" cy="353" r="7"/></g>
${line('jb-steel-l', 2, 'M696 331v17')}<path class="jb-steel-f" d="M690 348h12q0 7-6 7t-6-7z"/>${line('jb-steel-l', 2, 'M848 331v14')}<path class="jb-steel-f" d="M843 345h10l-1 12h-8z"/>${line('jb-iron', 2.4, 'M871 331v10')}<circle class="jb-iron-f" cx="871" cy="349" r="9"/><circle class="jb-iron-i" cx="871" cy="349" r="6"/>`;
  return `<path class="spill gd-night" fill="url(#cs-spill2)" transform="translate(0 74)" d="M650 356H896L920 424H620z"/>
${pole(676, 300, base - 12, 3.4)}${pole(872, 300, base - 12, 3.4)}
${rail}${table}${glow(774, 330, 92)}${cooler(661, base - 1, 'jb-lid', 'jb-cool')}${cooler(838, base + 3, 'jb-lid', 's-red')}
${chef}${gas}${stove}${hands}<path class="steam" d="M726 350c-6-8 6-12 0-22M734 350c-4-7 5-10 0-18"/>
${contact(l, base + 2, 9, 2.5)}${contact(r, base + 2, 9, 2.5)}${pole(l, 308, base)}${pole(r, 308, base)}<path class="jb-alu-f" d="M${l - 7} ${base - 1}h14v3h-14zM${r - 7} ${base - 1}h14v3h-14z"/>
<path class="guy" d="M${l - 10} 306L632 430M${r + 10} 306L918 430"/>
<path class="jb-tent" d="M${l - 12} ${eave}Q672 288 692 252H856Q876 288 ${r + 12} ${eave}z"/><path class="jb-tent-sh" d="M856 252Q876 288 ${r + 12} ${eave}H834Q846 280 856 252z"/><path class="fold-d" d="M733 253Q726 284 716 ${eave}M774 253V${eave}M815 253Q822 284 834 ${eave}"/>
<path class="jb-tent-b" d="${scallops}z"/><path class="bulbs gd-night" stroke-dasharray=".1 13.7" d="M${l - 8} ${eave + 2}H${r + 9}"/>
<path class="cord" d="M774 312v14"/><circle cx="774" cy="330" r="15" fill="url(#cs-glow)"/><circle class="lamp" cx="774" cy="330" r="4.5"/>`;
}

// A painted board tied between two timber posts, as at the front of camp.
function board(x, y, w, h, foot, cls, inner) {
  const post = (px) => `<path class="wd" d="M${px} ${y - 14}h9V${foot}h-9z"/><path class="wd-s" d="M${px + 6} ${y - 14}h3V${foot}h-3z"/>`;
  const tie = (px) => line('jb-rope', 1.8, `M${px} ${y + 10}h10M${px} ${y + 13}h10M${px} ${y + h - 12}h10M${px} ${y + h - 9}h10`);
  const [a, b] = [x - 5, x + w - 4];
  const cast = `<g class="jb-cast" transform="translate(0 ${foot}) skewX(24) scale(1 -.27) translate(0 -${foot})"><path d="M${a} ${y - 14}h9V${foot}h-9zM${b} ${y - 14}h9V${foot}h-9zM${x} ${y}h${w}v${h}H${x}z"/></g>`;
  return `${cast}${contact(a + 5, foot, 11, 3)}${contact(b + 5, foot, 11, 3)}${post(a)}${post(b)}<path class="${cls}" d="M${x} ${y}h${w}v${h}H${x}z"/><path class="jb-board-e" d="M${x + 4} ${y + 4}h${w - 8}v${h - 8}h-${w - 8}z"/>${inner}${tie(a - 0.5)}${tie(b - 0.5)}`;
}

function boards() {
  return `${board(26, 474, 160, 62, 566, 'board', `<text class="jb-t" x="39" y="500">Full Circle</text><text class="jb-t" x="39" y="523">Teahouse</text><path class="jb-enso" d="${arc(168, 514, 10, -40, 268)}"/>`)}
${board(474, 474, 146, 62, 566, 'jb-blue', '<text class="jb-t-pn" x="485" y="501">palenque</text><text class="jb-t-pn" x="610" y="523" text-anchor="end">norte</text>')}
${board(718, 474, 160, 62, 566, 'jb-red', '<text class="jb-t" x="730" y="500">The Love</text><text class="jb-t" x="730" y="523">Kitchen</text><path class="jb-heart" transform="translate(6 1)" d="M843 527c-14-9-17-15-14-21 3-5 11-5 14 1 3-6 11-6 14-1 3 6 0 12-14 21z"/>')}`;
}

// The Camp Mayor, drawn 400 units tall from the ground to the top of the head.
function mayor() {
  const COAT_L = 'M-16-342C-34-338-54-333-60-318L-52-226C-58-180-68-130-74-92Q-48-82-20-86L-10-222L-12-336z';
  const COAT_R = 'M16-342C34-338 54-333 60-318L52-226C58-180 68-130 74-92Q48-82 20-86L10-222L12-336z';
  const LEGS = 'M-40-214L-43-26h30L-1-184 13-26h30L40-214z';
  const HAT = 'M-31-398L-37-466Q0-476 37-466L31-398z';
  const boot = (s) => `<g transform="scale(${s} 1)"><path class="jb-boot" d="M12-34h32l2 18c12 3 18 8 18 16H12z"/><path class="jb-boot-s" d="M11-4h54v5H11z"/>${line('jb-boot-l', 2, 'M24-28h14M25-21h15M27-14h16')}<path class="jb-dusty" d="M14-9q22-5 47 1l2 4H13z"/></g>`;
  // A long shadow toward us: the Mayor, flattened onto the ground.
  const cast = `<g class="jb-cast" transform="skewX(24) scale(1 -.27) scale(1 -1)"><path d="M-60 318L-74 92H-43V0H-10L0 80 10 0H43V92H74L60 318Q20 345 0 345T-60 318zM-20 340h40v60h32v8H37v62H-37v-62H-52v-8h32z"/><path d="M-104 0h8v440h-8zM-116 426h32v-46h-32zM-56 316L-84 236-100 290-90 296-76 262z"/></g>`;
  const staff = `${contact(-100, 0, 12, 4)}${tube('jb-staff', 7, 'M-100 0V-476', -0.9, -0.1)}${tube('jb-staff', 5, 'M-100-472C-100-496-128-498-130-474')}
${line('jb-gold-l', 3, 'M-104-440h8M-104-434h8')}${line('jb-gold-l', 2, 'M-130-474v8')}
${glow(-130, -440, 74)}<path class="jb-lamp-c" d="M-141-460l11-9 11 9z"/><path class="jb-glass" d="M-140-460h20l3 31h-26z"/><path class="jb-wick" d="M-130-452q8 9 4 17h-8q-4-8 4-17z"/>${line('jb-gold-l', 2.4, 'M-140-459l-3 30M-120-459l3 30M-130-459v5')}<path class="jb-lamp-c" d="M-145-430h30v6h-30z"/>
<path class="s-pink" d="M-99-424c14-4 18 8 34 4 8-2 11 0 15 2-9 1-12 5-20 6-13 1-18-8-29-5z"/><path class="s-gold" d="M-99-419c9 2 11 14 24 16 7 1 9 4 11 7-8-3-13-1-20-4-11-4-10-13-16-14z"/><path class="tie" d="M-104-424h8M-104-419h8"/>`;
  const list = [0, 1, 2, 3].map((i) => {
    const y = -24 + i * 13;
    return `${line('jb-ink', 1.6, `M-19 ${y}h8v8h-8zM-5 ${y + 4}h${[22, 17, 21, 14][i]}`)}${i < 3 ? line('jb-tick', 2.8, `M-18 ${y + 3}l4 4 7-10`) : ''}`;
  }).join('');
  const clipboard = `<g transform="translate(34 -240) rotate(7)"><path class="jb-lo" d="M-26-36h58v80h-58z"/><path class="wd" d="M-29-39h58q2 0 2 2v77q0 2-2 2h-58q-2 0-2-2v-77q0-2 2-2z"/><path class="jb-paper" d="M-25-31h50v68h-50z"/><path class="jb-paper-s" d="M25 25v12H13z"/>${list}<path class="jb-steel-f" d="M-13-42h26v10h-26z"/><path class="jb-steel-f" d="M-6-48h12v7h-12z"/><circle class="jb-hole" cx="0" cy="-44.5" r="2"/>${line('jb-hi', 1.4, 'M-11-39.500h22')}</g>`;
  const hair = `<path class="jb-hair" d="M-24-393c-10 6-8 18-10 26-4 8 0 16 6 18 2 8 10 8 13 3l-2-46zM24-393c10 6 8 18 10 26 4 8 0 16-6 18-2 8-10 8-13 3l2-46z"/>`;
  const face = `<path class="jb-skin-s" d="M-11-356h22v24q-11 9-22 0z"/><path class="jb-skin" d="M-20-396h40v22c0 18-10 29-20 29s-20-11-20-29z"/><path class="jb-skin-s" d="M20-396v22c0 18-10 29-20 29 8-6 12-16 12-30v-21z"/>
${line('jb-gold-l', 2, 'M-3-379q3-3 6 0M-18-381h-3M18-381h3')}<circle class="jb-lens" cx="-10" cy="-379" r="7.5"/><circle class="jb-lens" cx="10" cy="-379" r="7.5"/>${line('jb-lens-h', 2, 'M-14-381l4-4M6-381l4-4')}
${line('jb-nose', 2, 'M0-374q-3 7 2 7')}<path class="jb-smile" d="M-9-362q9 3 18 0-2 9-9 9t-9-9z"/>`;
  const hat = `<path class="jb-hat" d="${HAT}"/><path class="jb-hat-s" d="M14-472Q28-470 37-466L31-398H14z"/><path class="jb-hat-t" d="M-37-466Q0-476 37-466 0-458-37-466z"/><path class="s-pink" d="M-32.5-416Q0-409 32.5-416L31-398H-31z"/>
<path class="jb-hat" d="M-52-404C-50-394-28-396 0-396S50-394 52-404C56-400 54-390 44-388 24-385-24-385-44-388-54-390-56-400-52-404z"/>${line('jb-hat-h', 2, 'M-50-400C-44-392-26-394 0-394S44-392 50-400')}
<path class="jb-feather" d="M25-412C34-440 36-478 60-496 66-470 54-436 29-408z"/>${line('jb-feather-l', 1.6, 'M27-410Q42-446 58-490M36-434l12-6M42-450l12-6M37-444l1-14M44-460l1-14')}
<g transform="translate(22 -409)">${flower(0, 0, 14, 0, 6)}</g>`;
  const goggles = `${line('jb-strap-l', 6, 'M-34.5-440Q0-432 34.5-440')}<circle class="jb-brass" cx="-12" cy="-436" r="11"/><circle class="jb-brass" cx="12" cy="-436" r="11"/><circle class="jb-gog" cx="-12" cy="-436" r="7.5"/><circle class="jb-gog" cx="12" cy="-436" r="7.5"/>${line('jb-lens-h', 2.2, 'M-16-438l5-5M8-438l5-5')}`;
  return put(360, FEET, SIZE, `${cast}${contact(-32, 1, 40, 6)}${contact(36, 1, 38, 6)}
<path class="jb-coat-in" d="M-58-226L-70-96Q0-104 70-96L58-226z"/><path class="jb-trouser" d="${LEGS}"/><path class="jb-trouser-s" d="M-1-184L-13-26H-22L-12-196zM40-214L43-26H33L26-204z"/>${boot(-1)}${boot(1)}
<path class="jb-vest" d="M-24-336h48l8 122-16 16-16-10-16 10-16-16z"/><path class="jb-shirt" d="M-20-342h40L6-300h-12z"/>${line('jb-vest-l', 1.6, 'M0-300v92M-16-228h-12M16-228h12')}<path class="jb-button" d="M5-288h0M5-268h0M5-248h0M5-228h0"/>
${hair}${face}<path class="jb-scarf" d="M-21-346Q0-334 21-346L25-332Q12-316 0-302-12-316-25-332z"/><path class="jb-scarf-s" d="M-21-340Q0-324 21-340L23-334Q0-314-23-334zM0-302L-6-309 0-322 5-309z"/>
<path class="jb-coat" d="${COAT_L}"/><path class="jb-coat" d="${COAT_R}"/><path class="jb-coat-s" d="M60-318L52-226C58-180 68-130 74-92L52-87Q48-160 40-224L46-300zM-52-226L-46-222Q-52-150-60-87L-74-92C-68-130-58-180-52-226zM-12-336L-10-222-20-86-28-86-20-222z"/>
<path class="jb-lapel" d="M-14-342L-38-318-30-308-36-300-11-240-12-330zM14-342L38-318 30-308 36-300 11-240 12-330z"/>${line('jb-hi', 2.4, 'M-20-340C-36-337-52-332-58-320M-54-222C-60-178-68-130-72-98')}${line('jb-gold-l', 3, 'M-72-97Q-48-87-21-91M21-91Q48-87 72-97')}<path class="jb-button" d="M-20-226h0M-22-206h0M20-226h0M22-206h0"/>
<path class="jb-sash" d="M-52-329L-33-338 46-226 38-196z"/><path id="jb-sash-line" class="jb-none" d="M-45.5-325L28-216"/><text class="jb-mayor"><textPath href="#jb-sash-line" startOffset="3">MAYOR</textPath></text>
${tube('jb-sleeve-r', 25, 'M50-312Q66-276 74-242')}${tube('jb-sleeve-r', 23, 'M74-242L52-212')}
${clipboard}
<path class="jb-skin" d="M12-205q-1-9 4-9t5 8q1-8 6-7t4 8q2-7 6-6t4 8q2-6 6-4t2 8l-3 10q-16 6-32 1z"/>${line('jb-nose', 1.4, 'M21-206v6M31-205v6M41-203v6')}
${hat}${goggles}
${staff}
${tube('jb-sleeve-r', 25, 'M-50-312Q-66-274-80-244')}${tube('jb-sleeve-r', 22, 'M-80-244L-95-274')}${line('jb-gold-l', 4, 'M-105-272L-86-281')}
<path class="jb-skin" d="M-111-303q0-5 6-5h12q6 1 6 8l-2 16q-10 6-19 3-4-8-3-22z"/>${line('jb-nose', 1.4, 'M-110-301h14M-110-295h14M-109-289h13')}`);
}

const draw = () => `${DEFS}<defs><clipPath id="jb-screen"><path d="M444 310h82v46h-82z"/></clipPath>
<linearGradient id="jb-wash" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="jb-g1"/><stop offset=".5" class="jb-g2"/><stop offset="1" class="jb-g3"/></linearGradient>
<linearGradient id="jb-wash-out" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="jb-g4"/><stop offset="1" class="jb-g5"/></linearGradient></defs>
<g transform="translate(-90 -35) scale(1.3)">${backdrop(false)}</g>
${palenqueNorte()}<g transform="translate(-12 62)">${teahouse()}</g>${kitchen()}
${grain('gr-d', 12, 320, [0, HORIZON + 206, 912, 600], (u, v) => 0.3 + v * 0.6)}${boards()}${mayor()}`;

export const campJobs = {
  box: '-4 66 916 530',
  alt: 'Drawing: the four places to work in camp. On the left, people drink tea in the glowing Teahouse. In the middle, someone with a microphone introduces a talk at Palenque Norte, to people sitting on the ground. On the right, a cook stirs a pot in the Love Kitchen. In front stands the smiling Camp Mayor, in a top hat and a long red coat, with a lantern on a staff and a clipboard.',
  draw
};
