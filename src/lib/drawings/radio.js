// Camp's emergency radio in use, for the steps in "Serving in the Teahouse":
// someone in the Teahouse holds it upright a hand's width from their mouth and
// presses the talk button with their thumb. The four notes carry the numbers
// of the steps on the page.
//
// The radio is a common handheld one, 1.1 units to the millimetre from makers'
// photos: 104 x 30 with the talk button on its left side, between the orange
// call key and a small key below, the aerial on top next to the volume knob,
// and a red light in front while you talk. We see its left side, because the
// speaker faces left. No brand and no channel, on purpose.

import { DEFS, n1 } from '../camp-scene.js';
import { tube } from '../guide-drawings.js';
import { FACE, ear, limb } from './meeting.js';
import { blooms, braid, hang, line } from './outfit.js';

const lit = (cls, d) => `<path class="mt-rim" transform="translate(-1.5 -1.2)" d="${d}"/><path class="${cls}" d="${d}"/>`;

// Inside the Teahouse, out of the wind: canvas wall, silks and lamps.
function inside() {
  const silk = (cls, a, b, sag, drop) => `<path class="${cls}" d="M20 ${a - 60}H730V${b}Q540 ${b + sag} 372 ${a - 10}Q200 ${a + sag} 20 ${a + drop}z"/><path class="fold" d="M20 ${a + drop - 12}Q200 ${a + sag - 12} 372 ${a - 20}Q540 ${b + sag - 12} 730 ${b - 12}M60 ${a + drop - 24}Q210 ${a + sag - 26} 372 ${a - 26}Q530 ${b + sag - 26} 700 ${b - 26}"/>`;
  const lamp = (x, y, k) => `<path class="cord" d="M${x} 0V${y}"/><circle cx="${x}" cy="${y + 14 * k}" r="${62 * k}" fill="url(#cs-glow)"/><g transform="translate(${x} ${y}) scale(${k})"><path class="tp-lamp" d="M-4 0h8l8 13-8 15h-8l-8-15z"/><path class="tp-lamp-l" d="M0 4v20M-7 13h14M-4 7l-2 6 3 9M4 7l2 6-3 9"/></g>`;
  return `<rect class="tp-wall" x="20" y="0" width="720" height="430"/><rect class="tp-day" x="20" y="0" width="720" height="430"/><rect x="20" y="0" width="720" height="430" fill="url(#rd-warm)"/>
<path class="tp-seam" d="M150 60V430M352 60V430M556 60V430"/>
${silk('s-red', 66, 78, 34, 18)}${silk('s-pink', 50, 58, 32, 14)}${silk('s-gold', 36, 40, 30, 8)}${silk('s-olive', 20, 22, 26, 2)}
${lamp(640, 60, 1)}${lamp(330, 34, 0.8)}`;
}

// The radio from its left side, its front to the right; 0,0 is the middle of
// the bottom.
function radio() {
  return `<path class="rd-ant" d="M-9.5-126L-7.5-262Q-5-270-2.5-262L-.5-126z"/>${line('rd-hi', 1.6, 'M-7.5-130L-6-258')}<path class="rd-black" d="M-12-134h14v14h-14z"/>${line('rd-groove', 1.2, 'M-12-130h14M-12-126h14')}
<path class="rd-black" d="M4-130h13l1.5 14h-16z"/>${line('rd-groove', 1.2, 'M7-129v12M10.5-129v12M14-129v12')}
<path class="rd-clip" d="M-19-104h-6q-3 1-3 5v66q0 4 3 4l2-2v-58h4z"/>
<path class="rd-body" d="M-15-120H17Q21-119 21-114V-84L18-78V-4Q18 0 14 0H-14Q-18 0-18-4V-112Q-18-119-15-120z"/>
<path class="rd-side" d="M-13-112H9q3 0 3 4V-52q0 3-3 3H-13z"/><path class="rd-pack" d="M-18-44H18V-4Q18 0 14 0H-14Q-18 0-18-4z"/>${line('rd-groove', 1.4, 'M-18-45H18M-12-34h22M-12-26h22M-12-18h22M-12-10h22')}
<path class="rd-screen" d="M18-113h3.5v26H18z"/>
<rect class="rd-call" x="-7" y="-109" width="15" height="10" rx="3"/>
<rect class="rd-key" x="-8" y="-95" width="17" height="30" rx="4"/>${line('rd-groove', 1.4, 'M-5-73h11M-5-69h11')}<rect class="rd-key" x="-7" y="-61" width="15" height="9" rx="3"/>
${line('rd-hi', 1.6, 'M-15-117H16M-16-112V-50')}<circle class="rd-led-g" cx="20" cy="-80" r="7"/><circle class="rd-led" cx="19.5" cy="-80" r="2.8"/>`;
}

const HAND = [386, 288];
// The left hand: the palm behind the radio, the fingers round its far side,
// the thumb across the near side on the talk button.
const behind = () => [[-66, 7], [-49, 7.5], [-32, 7.5], [-16, 7]].map(([y, r]) => lit('mt-skin-a', limb([[2, y - 3, r], [20, y - 1, r], [27, y + 3, r - 1.2]]))).join('');
const palm = 'M-8-84C-19-90-32-84-36-70C-41-50-41-26-36-6C-34 10-29 20-27 34L13 34C16 24 18 12 15 2C8-6-4-12-9-22C-13-40-13-62-8-84z';
const thumb = limb([[-20, 10, 15], [-14, -14, 13], [-6, -40, 10], [0, -58, 9], [2, -73, 7.6]]);

const FLIP = 'translate(668 66) scale(-2.08 2.08)';
function speaker() {
  const cap = 'M80 27C60 35 28 40-4 58C-12 46-13 28-4 12C8-6 34-12 54-7C70-3 79 10 80 27z';
  const back = `<g transform="${FLIP}"><path class="of-band-l" stroke-width="7" d="M-6 48C-16 54-20 68-14 80M-6 46C-20 46-28 56-30 68"/></g>`;
  // The braid on the far side: behind the face, then down in front of the chest.
  const far = braid([[528, 196], [522, 226], [518, 262], [522, 290]], 15);
  const farEnd = `${braid([[521, 291], [521, 304], [516, 334], [520, 366]], 14)}${hang('bell', 520, 296, 8, 1.3)}`;
  const face = `<g transform="${FLIP}"><path class="mt-rim" transform="translate(1 -.6)" d="${FACE}"/><path class="mt-skin-a" d="${FACE}"/>
<path class="mt-shade" d="M50 99C40 95 33 88 30 78C34 100 28 112 24 126H56C55 114 54 106 50 99z"/>
<path class="of-stubble" d="M3 48C12 40 24 38 36 36L34 62C28 74 22 78 15 77C7 70 3 60 3 48z"/><path class="of-stubble" d="M42 62C44 78 50 84 58 86C60 78 64 72 72 69L79 69C76 71 78 74 76 76C72 72 66 73 65 78C66 83 70 85 76 83C74 86 75 88 75.500 90C75 96 71 99 66 100C58 102 52 101 48 98C42 92 38 78 38 66z"/>
<path class="mt-cream-f" d="M61 50Q67 43 74 49Q68 55 61 50z"/><circle class="mt-hair-a" cx="70" cy="49" r="2.9"/>${line('mt-line', 1.9, 'M60 50Q66 42.5 74.5 48.5M61 45l-3-2')}${line('mt-line', 1.1, 'M61 54Q66 57 71 55M56 47l-3-1.500M56 50l-3.500 0')}${line('mt-hair-line', 3.8, 'M58 39.500C63 33.500 70 33.500 75.5 38')}
<path class="rd-mouth" d="M78.5 74.5C72 71.5 67 73 66 77.5C67 83 72 85 77 82.5z"/><path class="mt-cream-f" d="M78 74.8C74 73 70.5 73 68.5 74.5L77.5 76.8z"/>${line('mt-line', 1.5, 'M61 68C59 73 59.500 79 62.5 83')}
${ear('mt-skin-a')}</g>`;
  const bandana = `<g transform="${FLIP}"><path class="mt-rim" transform="translate(1 -.8)" d="${cap}"/><path class="of-band" d="${cap}"/><path class="mt-shade" d="M80 27C60 35 28 40-4 58C-8 52-10 46-11 40C16 24 50 18 79 19z"/>${line('mt-fold', 1.2, 'M-8 38C10 18 40 8 70 8M-9 26C8 8 34 0 56 0')}${blooms([[68, 4], [50, 4, 1.2], [30, 2], [14, 12, 1.2], [36, 17], [58, 19], [0, 28], [20, 30, 1.2], [44, 27], [72, 18], [2, 46]])}</g>`;
  const near = `${braid([[560, 146], [565, 180], [570, 218], [566, 252], [572, 292], [564, 334], [568, 378]], 21)}<path class="of-silver" d="M557 240l19 2-1 11-19-2z"/>${hang('bell', 575, 262, -8, 1.55)}`;
  // A sleeveless army overall: cut off at the shoulder, edges sewn round.
  const suit = 'M552 290C520 296 492 306 478 326C466 350 462 390 462 430H730V326C706 306 664 292 628 286z';
  const collar = 'M540 286C524 296 514 312 512 330C530 330 548 324 562 312C590 318 622 312 644 292C642 284 638 276 632 270C606 288 572 294 540 286z';
  const beads = Array.from({ length: 17 }, (_, i) => { const t = i / 16; const x = 536 + t * 92; const y = 300 + 74 * 4 * t * (1 - t) * (1 - 0.25 * t); return `<circle class="of-wood" cx="${n1(x)}" cy="${n1(y)}" r="5"/>`; }).join('');
  const body = `${lit('of-suit', suit)}<path class="of-shirt" d="M540 292C548 330 560 352 574 366C596 348 616 322 628 288z"/>${blooms([[562, 322, 1.6], [590, 330, 1.6], [574, 350, 1.4], [608, 306, 1.5]])}${beads}${line('of-dark', 2, 'M552 298C558 322 566 334 572 340C584 330 600 312 612 294')}
${lit('of-suit-2', collar)}${line('of-stitch-l', 1.6, 'M519 324C536 322 550 316 562 304C590 310 618 304 636 290')}
${line('mt-fold', 1.700, 'M574 366C572 390 572 410 574 430M690 330C696 360 698 396 694 430')}${line('of-stitch-l', 1.4, 'M567 372V430')}
<path class="of-suit-2" d="M478 350h70v14l-35 10-35-10z"/><path class="of-suit-lo" d="M480 372l33 9 33-9v58h-66z"/><circle class="of-gold-f" cx="513" cy="364" r="4"/>`;
  // His upper arm, bare, with ink on it, and the cut edge of the armhole.
  const upper = limb([[652, 338, 31], [646, 372, 33], [622, 440, 34]]);
  const shoulder = `${lit('mt-skin-a', upper)}<path class="of-ink" d="M632 366C646 352 664 356 676 372C672 380 664 380 658 378C664 390 662 402 654 414C652 402 646 396 640 392C642 400 638 408 632 412C632 396 624 384 632 366zM640 372a3 3 0 1 0 1 0z"/>${line('of-ink-l', 2, 'M646 366C656 366 662 370 668 374M640 382C648 384 652 390 654 398')}
<path class="of-suit" d="M604 344C612 312 634 296 660 296C684 298 704 318 708 350C690 334 668 330 650 332C632 332 616 336 604 344z"/><path class="of-fringe" stroke-width="2" d="M610 341l-4 9M620 337l-3 10M631 334l-2 10M643 332l0 10M655 332l1 10M667 333l3 10M679 337l4 9M690 342l5 8M700 347l6 7"/>${line('of-stitch-l', 2.4, 'M606 340C618 332 634 328 650 328C670 326 692 332 706 346')}`;
  const hanging = `${hang('ring', 646, 302, 4, 1.3)}${hang('feather', 672, 304, -5, 1.45)}${hang('tooth', 616, 318, 6, 1.35)}${hang('tag', 694, 318, -4, 1.3)}`;
  return `<g transform="translate(-18 0)">${back}${far}${face}${body}${farEnd}${shoulder}${hanging}${near}${bandana}</g>`;
}

function arm() {
  const [x, y] = HAND;
  // Bare from the wrist to the elbow, with beads and a strap round the wrist.
  const fore = limb([[x - 6, y + 30, 21], [x + 1, y + 62, 19.500], [x + 34, y + 104, 26], [x + 96, y + 160, 34]]);
  const round = (cls, w, k, sag = 5) => { const [cx, cy] = [x + 3 + k * 0.42, y + 66 + k]; return line(cls, w, `M${n1(cx - 19)} ${n1(cy + 7)}Q${n1(cx + 3)} ${n1(cy + sag)} ${n1(cx + 19)} ${n1(cy - 9)}`); };
  return `${lit('mt-skin-a', fore)}${round('of-bead-1', 13, 0)}${round('of-bead-2', 6, 0)}${round('of-bead-3', 2.4, 0)}${round('of-dark', 5, 14)}${round('of-dark', 3, 21)}`;
}

// Where the hand and the radio are; `t` puts a drawing there, upright.
const held = (t) => `<g transform="translate(${HAND[0]} ${HAND[1]}) rotate(-5)">${t}</g>`;

// A note with its step number, and a tail to the thing it is about.
function note(y, n, rows, tail) {
  const [x, w, h] = [70, 252, 19 + rows.length * 27];
  const shape = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="21"/>${tail ? `<path d="M${x + w - 4} ${tail[0] - 11}Q${n1((x + w + tail[1]) / 2)} ${n1(tail[0] - 2)} ${tail[1]} ${tail[2]}Q${n1((x + w + tail[1]) / 2)} ${n1(tail[0] + 10)} ${x + w - 4} ${tail[0] + 11}z"/>` : ''}`;
  return `<g class="ar-bub-s" transform="translate(2 4)">${shape}</g><g class="ar-bub">${shape}</g><circle class="ar-num-b" cx="${x + 25}" cy="${y + h / 2}" r="15"/><text class="ar-num" x="${x + 25}" y="${y + h / 2 + 7}">${n}</text>${rows.map((t, i) => `<text class="ar-t" x="${x + 49}" y="${y + 31 + i * 27}">${t}</text>`).join('')}`;
}

const draw = () => `${DEFS}<defs><radialGradient id="rd-warm" gradientUnits="userSpaceOnUse" cx="560" cy="170" r="420"><stop offset="0" class="rd-g1"/><stop offset="1" class="rd-g0"/></radialGradient></defs>
${inside()}${speaker()}
${note(195, 3, ['“BRC 911,', 'this is Camp', 'Soft Landing…”'])}
${line('rd-voice', 3, 'M470 208q-9 16 0 32M458 203q-12 21 0 42M446 198q-15 26 0 52')}
${held(behind())}${held(radio())}${held(lit('mt-skin-a', palm))}${arm()}${held(`<path class="mt-skin-a" d="${palm}"/>${lit('mt-skin-a', thumb)}<path class="rd-nail" d="M-2.5-75q4.5-7 9 0l-.5 7h-8z"/>${line('mt-line', 1.5, 'M-6-49q5 3 11 1M-8-44q5 2 10 0')}`)}
${note(36, 1, ['Listen first'])}${note(102, 2, ['Hold the button,', 'wait a second'], [138, 382, 200])}
${note(315, 4, ['Let go and wait'])}`;

export const radioCall = {
  box: '56 14 636 402',
  alt: 'Drawing: how to use the emergency radio, in four steps. Someone in the Teahouse, in a bandana, long braids with bells and an army overall hung with things, holds a black handheld radio upright, a hand’s width from their mouth, with their thumb on the button on its side. One: listen first. Two: hold the button, wait a second. Three: “BRC 911, this is Camp Soft Landing…” Four: let go and wait.',
  draw
};
