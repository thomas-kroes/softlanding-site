// The four washing-up steps at the Love Kitchen: four campers side by side at
// the long table, each at one step. What they use comes from the kitchen
// team's own notes: spray bottles, plastic bins that catch the water, a
// wooden rack with a baking sheet under it, and funnels for the grey water
// jugs. The bottles and the rack are drawn from shops' photos of real ones.

import { DEFS, backdrop, teahouse, grain, n1, HORIZON } from '../camp-scene.js';
import { tube } from '../guide-drawings.js';
import { stepLanterns } from './step-lanterns.js';

const STEPS = [122, 250, 378, 506];
const TABLE = 312;
const RIM = 258;

// A plate held on its edge, its face turned to the right and a little up.
function plate(x, y, on = '') {
  return `<g transform="translate(${x} ${y}) rotate(-13)"><ellipse class="wu-plate-b" cx="-3.4" cy=".6" rx="18" ry="31"/><ellipse class="wu-plate" rx="18" ry="31"/><ellipse class="wu-ring" rx="15.4" ry="27.6"/><ellipse class="wu-well" cx="-.8" rx="11" ry="20.5"/><path class="wu-well-s" d="M-5.6-17.6A11 20.5 0 0 0-5.6 18.4A14 24 0 0 1-5.6-17.6z"/>${on}</g>`;
}

// A quart spray bottle. 0,0 is the tip of the nozzle, which points left. The
// tape on it says what is inside.
function bottle(c, word) {
  return `<path class="wu-bottle" d="M17 17h11q1 9 5 14 5 4 5 10v26q0 4-4 4H11q-4 0-4-4V41q0-6 5-10 4-5 5-14z"/><path class="wu-fill" d="M7 42q15 3 31 0v25q0 4-4 4H11q-4 0-4-4z"/>
<path class="wu-tape" d="M7 46h31v15H7z"/><text class="wu-word" x="22.5" y="56.4">${word}</text><path class="bk-hi" stroke-width="1.5" d="M34.5 41v3.5M34.5 63v3"/>
<path class="wu-c-${c}" d="M16 10.5h13v7H16z"/><path class="bk-lo" stroke-width=".9" d="M19 12v4.4M22.5 12v4.4M26 12v4.4"/>
<path class="wu-c-${c}" d="M7 4.5l6 1.5q-1 8-5 13-1 5 0 7l-4.5-1q-1.5-5 1-9 3-5 2.5-11.5z"/><path class="wu-head" d="M5-4h17q6 0 11 4.5-1.5 3-4 4v6H16V6.5L5 4z"/><path class="wu-c-${c}" d="M0-3l6-1.5v9L0 3z"/><path class="bk-hi" stroke-width="1.2" d="M9-2.2h12"/>`;
}

// What comes out of it: a cone of mist and drops, onto the plate.
const spray = (w) => `<path class="wu-mist" d="M-1 0L${-w} -15Q${-w + 5} 4 ${-w + 7} 21z"/><path class="wu-drop" stroke-dasharray=".1 5" d="M-3-.5L${-w + 1}-12M-3 0L${-w + 2}-3M-3 .5L${-w + 4} 7M-3 1L${-w + 6} 17"/>`;

// Water running off the bottom of a plate, down into the bin.
const drips = (x, y) => `<path class="wu-drop" d="M${x} ${y}v3M${x + 1} ${y + 9}v3.5M${x - 5} ${y + 5}v2"/>`;

const HEAD = 'M-15.5-5C-16-23 16-23 15.5-5 15.5 8 8 19 0 19S-15.5 8-15.5-5z';
const LOOKS = {
  scarf: {
    back: '<path class="wu-hair" d="M-17-6C-21 8-20 22-24 38-20 45-10 40-7 30H7C10 40 20 45 24 38 20 22 21 8 17-6z"/>',
    front: '<path class="s-red" d="M-17.5-3C-19-27 19-27 17.5-3 8-11-8-11-17.5-3z"/><path class="fold" d="M-11-13Q0-19 11-13M-15-7Q0-15 15-7"/><path class="s-red" d="M15-8q9-5 12-1-4 3-10 3 7 3 8 9-7-1-11-8z"/>'
  },
  bun: {
    back: '<circle class="wu-hair" cy="-24" r="9"/><path class="fold" d="M-6-25q6-5 12 0"/>',
    front: '<path class="wu-hair" d="M-16.5 0C-20-26 20-26 16.5 0 14-9 8-13 0-14-8-13-14-9-16.5 0z"/><path class="s-gold" d="M-9-21q9-4 18 0l-1 4q-8-3-16 0z"/><path class="wu-ear" d="M-16.5 8v3M16.5 8v3"/>'
  },
  hat: {
    back: '',
    front: '<path class="wu-beard" d="M-15.7-1C-17.5 10-13 21-7 26 -3 30 3 30 7 26 13 21 17.5 10 15.7-1 13.5 5 11 8.5 7 9 3 7-3 7-7 9-11 8.5-13.5 5-15.7-1z"/><path class="wu-hair" d="M-9 13Q-6 8 0 9.5 6 8 9 13 4 14.5 0 12-4 14.5-9 13z"/><path class="wu-line" d="M-3 16.5q3 2 6 0"/><path class="wu-straw" d="M-15-9Q-14-29-7-30q7 3 14 0 7 1 8 21z"/><path class="s-red" d="M-15.3-16q15.3 5 30.6 0l.7 7h-32z"/><path class="wu-straw" d="M-34-10Q-18-13-15-11 0-6 15-11 18-13 34-10 20-1 0-1T-34-10z"/><path class="wu-straw-s" d="M-34-10Q-18-1 0-1T34-10Q18-4.5 0-4.5T-34-10z"/>'
  },
  curls: {
    back: `<g class="wu-hair">${Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (0.86 + (i * 1.28) / 12); return `<circle cx="${n1(20 * Math.cos(a))}" cy="${n1(-3 + 19 * Math.sin(a))}" r="8.5"/>`; }).join('')}</g>`,
    front: '<path class="wu-hair" d="M-17-1C-22-28 22-28 17-1 14-9 8-12 0-12S-14-9-17-1z"/><path class="s-pink" d="M-18-8Q0-22 18-8l-.5 5Q0-16-17.5-3z"/>'
  }
};

const head = (look, y, tilt) => `<g transform="translate(0 ${y}) rotate(${tilt})">${LOOKS[look].back}<path class="wu-skin-f wu-dim" d="M-7 12h14v18q-7 6-14 0z"/><circle class="wu-skin-f" cx="-15.8" cy="1.5" r="3.6"/><circle class="wu-skin-f" cx="15.8" cy="1.5" r="3.6"/><path class="wu-skin-f" d="${HEAD}"/><path class="wu-line" d="M-10 1.5q3.2 3 6.5 0M3.5 1.5q3.2 3 6.5 0M-.5 3q-2 4 1 5${look === 'hat' ? '' : 'M-4.5 11.8q4.5 3.6 9 0'}"/>${LOOKS[look].front}</g>`;

// One camper behind the table, from the front. The body stands behind the
// table; the arms, the plate and the tool come over it, so they are a layer of
// their own, with each thing held between palm and fingers.
function camper({ x, tone, shirt, look, tilt = -5, apron, gloves, plateOn, tool }) {
  const hand = gloves ? 'wu-glove' : 'wu-skin';
  const arm = (d) => tube(hand, 12.5, d);
  // The hand on the left holds the plate: fingers behind it, thumb in front.
  const hold = `${arm('M-49 203Q-50 216-41 226')}<circle class="${hand}-f" cx="-40" cy="227" r="8.5"/>`;
  const thumb = `<path class="${hand}" stroke-width="6.5" d="M-42 224L-31 219"/><path class="bk-hi" stroke-width="1.2" d="M-41 222L-33 218.5"/>`;
  const sleeve = (s) => `<g${s < 0 ? ' transform="scale(-1 1)"' : ''}><path class="wu-cloth-f" d="M14 142L20 143Q41 146 48 165 56 185 59.5 203L40 207.5Q37 190 25 176z"/><path class="wu-shade" d="M27 164Q37 184 46.5 206L40 207.5Q37 190 25 176z"/><path class="bk-hi" stroke-width="1.7" d="M37 153Q43.5 159 47 172"/><path class="wu-cuff" d="M41 203.5L58 199.5"/></g>`;
  const layer = (inner) => `<g class="wu-${tone} wu-${shirt}" transform="translate(${x} 0)">${inner}</g>`;
  return { body: layer(`<path class="wu-legs" d="M-29 300h58l1 130H3L0 340-3 430h-27z"/>
<path class="wu-cloth-f" d="M-37 164Q-36 146-19 143L-9 140.5Q0 148 9 140.5L19 143Q36 146 37 164L31 322H-31z"/><path class="wu-shade" d="M13 141.5L19 143Q36 146 37 164L31 322H10Q24 230 13 141.5z"/>
${apron ? `<path class="wu-strap" d="M-15 176L-10 142M15 176L10 142"/><path class="wu-${apron}" d="M-19 174Q0 179 19 174L28 210V322H-28V210z"/><path class="fold" d="M-24 216Q-14 200-17 178M24 216Q14 200 17 178"/>` : ''}
${head(look, 112, tilt)}`),
    work: layer(`${hold}${sleeve(-1)}${plate(-23, 207, plateOn)}${thumb}${arm(tool.arm)}${sleeve(1)}${tool.hold(hand)}`) };
}

// A hand round the neck of a bottle, one finger on the trigger.
const spraying = (c, word) => ({ arm: 'M50 203Q50 209 40 209', hold: (hand) => `<g transform="translate(10 188)">${spray(27)}<circle class="${hand}-f" cx="28" cy="21" r="9"/>${bottle(c, word)}<path class="${hand}" stroke-width="6" d="M30 14Q18 13 9 13.5M31 21L17 21M31 27.5L17 27.5"/><path class="wu-joint" d="M30 17.5H17M30 24.3H17"/><path class="bk-hi" stroke-width="1.1" d="M24 11.8L10 12"/></g>` });

const FOOD = '<path class="wu-sauce" d="M-9-6Q-9-20-1-20 7-17 5-8 9-4 4 0-6 3-9-6zM-5 14q6-4 9 0-1 5-6 4z"/><path class="wu-herb" d="M-4-12q3-3 5 0-2 3-5 0zM6 8q3-2 4 1-3 2-4-1z"/>';
const SHINE = '<path class="wu-shine" d="M5-20Q12-8 11 6M1-23l1 1"/>';

const wiping = { arm: 'M49 203Q44 217 22 217', hold: (hand) => `<path class="wu-paper" d="M-24 203q4-9 14-9 6-5 13 1 9-2 11 6 6 5 2 12-1 8-10 9-6 7-14 1-9 2-12-6-7-6-4-14z"/><path class="wu-sauce" d="M-21 206q3-5 8-4-1 6-7 9-2-2-1-5z"/><path class="wu-crease" d="M-9 197q2 7-3 12M4 197q-3 8 2 13M-10 221q3-5 9-5"/><path class="${hand}" stroke-width="6.5" d="M18 210L-1 206M20 216L-3 214M19 222L0 222"/><path class="wu-joint" d="M17 213L2 210.5M17 219.3H2"/><circle class="${hand}-f" cx="20" cy="216" r="9"/>` };

const bubble = (x, y, r) => `<circle class="wu-suds" cx="${x}" cy="${y}" r="${r}"/><path class="wu-suds-l" d="M${n1(x - r * 0.55)} ${n1(y - r * 0.1)}a${n1(r * 0.6)} ${n1(r * 0.6)} 0 0 1 ${n1(r * 0.5)} ${n1(-r * 0.5)}"/>`;
const scrubbing = { arm: 'M49 203Q44 215 20 212', hold: (hand) => `${bubble(-31, 189, 5)}${bubble(-19, 184, 4)}${bubble(-28, 226, 5.5)}${bubble(-15, 230, 6)}
<path class="wu-scour" d="M-20 194l9-3 9 28-9 3z"/><path class="wu-sponge" d="M-11 191l9-3q3-1 4 2l8 23q1 3-2 4l-10 2z"/><path class="wu-joint" d="M-3 195h0M1 206h0M3 212h0M-1 200h0"/>
<circle class="${hand}-f" cx="18" cy="212" r="9"/><path class="${hand}" stroke-width="6.5" d="M17 206L1 200M18 213L4 208M18 219L7 215.5"/><path class="wu-joint" d="M16 209.7L5 205.5M17 216L8 212.5"/>
${bubble(-22, 219, 4.5)}${bubble(-13, 186, 5)}${bubble(-9, 225, 5)}${bubble(-24, 198, 3)}${bubble(-19, 240, 3.5)}${bubble(-31, 171, 2.5)}` };

// The plastic bins that catch the water, one each for soap, bleach water and
// clean water, under the camper at that step. The back of a rim is drawn
// before the plates and the front after them, so everything drips inside.
const BINS = STEPS.slice(1).map((x) => [x - 60, x + 60]);
const binBack = ([BL, BR]) => `<path class="wu-bin-in" d="M${BL + 3} ${RIM}q2-7 12-7H${BR - 15}q10 0 12 7z"/><path class="wu-lip" stroke-width="3" d="M${BL + 3} ${RIM}q2-7 12-7H${BR - 15}q10 0 12 7"/>`;
function binFront([l, r]) {
  let ribs = '';
  for (let x = l + 26; x < r - 20; x += 22.5) ribs += `M${n1(x)} ${RIM + 13}L${n1(x + (x < (l + r) / 2 ? 2 : -2))} ${TABLE - 7}`;
  return `<path class="wu-shadow" d="M${l + 14} ${TABLE + 1}H${r - 14}l22-3-26-4z"/><path class="wu-bin" d="M${l + 5} ${RIM}H${r - 5}L${r - 15} ${TABLE - 5}q-1 5-6 5H${l + 21}q-5 0-6-5z"/><path class="wu-level" d="M${l + 9.5} ${RIM + 24}q12-2 25 0t25 0t25 0t26 0L${r - 15} ${TABLE - 5}q-1 5-6 5H${l + 21}q-5 0-6-5z"/>
<path class="wu-rib" d="${ribs}"/><path class="bk-lo" stroke-width="5" d="M${l + 9} ${RIM + 8}H${r - 9}"/><path class="wu-bin-lip" d="M${l} ${RIM - 2}q0-2 2-2H${r - 2}q2 0 2 2v6q0 3-3 3H${l + 3}q-3 0-3-3z"/><path class="bk-hi" stroke-width="1.6" d="M${l + 4} ${RIM - 1.5}H${r - 4}"/>`;
}

// The soap bottle stands on the table, in front of the bin.
const soap = (x) => `<g transform="translate(${x} 244.5)"><path class="wu-shadow" d="M4 69q22-5 52-1.5-20 5.5-50 4.5z"/>${bottle('gold', 'SOAP')}</g>`;

// The rack, seen from its end: two crossed frames, with the plates standing in
// the top of the X. Rails run back from the round ends on each frame.
function rack(cx, base) {
  const leg = (s, dx, dy) => `M${cx - s * 34 + dx} ${base + dy}L${cx + s * 42 + dx} ${base - 80.5 + dy}`;
  const rail = (s, t) => { const x = cx - s * 34 + s * 76 * t; const y = base - 78 * t; return `M${n1(x)} ${n1(y)}l13-8`; };
  const rails = [-1, 1].map((s) => [0.06, 0.3, 0.62, 0.74, 0.86, 0.97].map((t) => rail(s, t)).join('')).join('');
  const dish = (dx, dy, r) => `<circle class="wu-plate-b" cx="${cx + 4 + dx + 1.5}" cy="${base - 80.5 + dy}" r="${r}"/><circle class="wu-plate" cx="${cx + 4 + dx}" cy="${base - 80.5 + dy}" r="${r}"/><circle class="wu-ring" cx="${cx + 4 + dx}" cy="${base - 80.5 + dy}" r="${r - 3}"/><circle class="wu-well" cx="${cx + 4 + dx}" cy="${base - 80.5 + dy}" r="${n1(r * 0.64)}"/><path class="wu-shine" d="M${cx + 4 + dx - r * 0.45} ${n1(base - 80.5 + dy - r * 0.66)}a${n1(r * 0.8)} ${n1(r * 0.8)} 0 0 1 ${n1(r * 0.6)} ${n1(-r * 0.14)}"/>`;
  return `<path class="wu-shadow" d="M${cx - 60} ${base + 8}h128l10-5H${cx - 40}z"/>
<path class="wu-tray-in" d="M${cx - 57} ${base + 1}l9-12h114l-7 12z"/>
${tube('wu-wood-2', 5.5, leg(1, 13, -8))}${tube('wu-wood-2', 5.5, leg(-1, 13, -8))}<path class="wu-rail" d="${rails}"/>
${dish(9, -5, 29)}${dish(4.5, -2.5, 29)}${dish(0, 0, 29)}
${tube('wu-wood', 6, leg(1, 0, 0), -0.7, -0.7)}${tube('wu-wood', 6, leg(-1, 0, 0), -0.7, -0.7)}<circle class="wu-peg" cx="${cx + 4}" cy="${base - 39}" r="2.2"/><path class="wu-tray" d="M${cx - 60} ${base}h122l-4 7q-1 2-4 2h-106q-3 0-4-2z"/><path class="bk-hi" stroke-width="1.4" d="M${cx - 58} ${base + .5}h118"/>
<path class="wu-drop" d="M${cx + 4} ${base - 30}v3M${cx + 5} ${base - 17}v3"/>`;
}

// A paper towel roll on its stand.
const roll = (x, y) => `<path class="wu-shadow" d="M${x - 20} ${y}q22-6 52-1-20 5-52 1z"/><ellipse class="wu-stand" cx="${x}" cy="${y - 2}" rx="18" ry="3.5"/><path class="wu-paper" d="M${x - 14} ${y - 50}v45q14 5 28 0v-45z"/><path class="wu-paper-s" d="M${x + 4} ${y - 48}v45.5q6-.5 10-2.5v-45z"/><path class="wu-paper" d="M${x - 14} ${y - 49}h-5q-2 14 0 25-1 10 1 18h4z"/><path class="wu-crease" d="M${x - 14} ${y - 47}v42M${x - 14} ${y - 27}q14 5 28 0"/><ellipse class="wu-paper" cx="${x}" cy="${y - 50}" rx="14" ry="4"/><ellipse class="wu-core" cx="${x}" cy="${y - 50}" rx="4.5" ry="1.5"/><path class="wu-wood" stroke-width="3" d="M${x} ${y - 50}v-8"/>`;

// A gallon jug with a screw cap, part full of grey water.
function gallon(x, base, level, top) {
  const y = base - 50;
  const side = 'M-6 8Q-17 12-17 23V46q0 4 4 4H13q4 0 4-4V23Q17 12 6 8z';
  return `<g transform="translate(${x} ${y})"><path class="wu-jug" d="${side}"/>${level ? `<path class="wu-grey" d="M-17 ${level}q8.5 2 17 0t17 0V46q0 4-4 4H-13q-4 0-4-4z"/>` : ''}<path class="wu-jug-h" d="M8 14Q17 17 14 31"/><path class="jg-l" stroke-width="1.4" d="M-13 22v20"/><path class="wu-jug" d="M-5 3H5v6H-5z"/>${top === 'funnel' ? '<path class="wu-funnel" d="M-15-13H15L4 1V6H-4V1z"/><ellipse class="wu-funnel-in" cy="-13" rx="15" ry="3"/><path class="bk-hi" stroke-width="1" d="M-12.5-10L-4 0"/>' : '<path class="jg-cap" d="M-6-1H6v6H-6z"/>'}</g>`;
}

function table() {
  const legs = [84, 664].map((x) => `<path class="wd" d="M${x - 8} 322h16v110h-16z"/><path class="wd-s" d="M${x + 3} 322h5v110h-5z"/>`).join('');
  return { top: `<path class="wu-top" d="M20 303H730V318H20z"/><path class="wu-grain" d="M20 307.5H730M60 311.5H430M480 311H730"/>`,
    under: `<path class="wu-under" d="M20 324H730V440H20z"/>`,
    front: `<path class="wd" d="M20 316H730v12H20z"/><path class="wd-s" d="M20 324H730v4H20z"/><path class="bk-hi" stroke-width="1.4" d="M20 316.5H730"/>${legs}<path class="bolt" d="M84 322h0M664 322h0"/>`,
    shelf: `<path class="wu-top" d="M92 396H656v6H92z"/><path class="wd" d="M92 401H656v9H92z"/><path class="wd-s" d="M92 407H656v3H92z"/>` };
}

export const washingUp = {
  box: '56 14 636 402',
  alt: 'Drawing: four campers wash up side by side at the Love Kitchen, under lanterns numbered 1 to 4. The first wipes food off a plate with a paper towel. The others each work over a plastic bin that catches the water: the second scrubs a plate with a soapy sponge, the third sprays one with bleach water and the fourth with clean water. Clean plates dry in a wooden rack on a baking sheet, and jugs for the grey water stand under the table.',
  draw: () => {
    const t = table();
    const [a, b, c, d] = STEPS;
    const campers = [
      camper({ x: a, tone: 't1', shirt: 'olive', look: 'scarf', apron: 'sand', plateOn: FOOD, tool: wiping }),
      camper({ x: b, tone: 't2', shirt: 'cream', look: 'bun', apron: 'panel', gloves: true, tool: scrubbing }),
      camper({ x: c, tone: 't3', shirt: 'pink', look: 'hat', tilt: -4, gloves: true, plateOn: SHINE, tool: spraying('red', 'BLEACH') }),
      camper({ x: d, tone: 't4', shirt: 'red', look: 'curls', apron: 'sand', plateOn: SHINE, tool: spraying('blue', 'WATER') })
    ];
    return `${DEFS}<g transform="translate(-250 -10)">${backdrop(false)}</g>
<g transform="translate(116 104) scale(.44)">${teahouse()}</g>
${grain('gr-d', 8, 200, [40, HORIZON + 50, 700, 420], (u, v) => 0.3 + v * 0.6)}
${stepLanterns(STEPS, 10, 20, 730, 12)}
${campers.map((p) => p.body).join('')}
${t.under}${t.shelf}${gallon(190, 398, 31)}${gallon(234, 398, 24)}${gallon(330, 398, 34, 'funnel')}${gallon(520, 398, 0)}${gallon(564, 398, 0)}
${t.top}${roll(84, 311)}${BINS.map(binBack).join('')}
${campers.map((p) => p.work).join('')}
${drips(c - 17, 240)}${drips(d - 17, 240)}${drips(b - 14, 246)}
${BINS.map(binFront).join('')}${soap(262)}${rack(626, 308)}${t.front}`;
  }
};
