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

const lit = (cls, d) => `<path class="mt-rim" transform="translate(-1.5 -1.2)" d="${d}"/><path class="${cls}" d="${d}"/>`;
const line = (cls, w, d) => `<path class="${cls}" stroke-width="${w}" d="${d}"/>`;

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
const behind = () => [[-66, 7], [-49, 7.5], [-32, 7.5], [-16, 7]].map(([y, r]) => lit('mt-skin-b', limb([[2, y - 3, r], [20, y - 1, r], [27, y + 3, r - 1.2]]))).join('');
const palm = 'M-8-84C-19-90-32-84-36-70C-41-50-41-26-36-6C-34 10-29 20-27 34L13 34C16 24 18 12 15 2C8-6-4-12-9-22C-13-40-13-62-8-84z';
const thumb = limb([[-20, 10, 15], [-14, -14, 13], [-6, -40, 10], [0, -58, 9], [2, -73, 7.6]]);

const FLIP = 'translate(668 66) scale(-2.08 2.08)';
function speaker() {
  const coat = 'M548 296C500 306 470 330 452 368L436 430H730V330C706 310 660 296 616 292z';
  const collar = 'M534 290C530 304 532 320 542 334C572 338 612 330 640 312C646 300 646 288 642 278C612 296 566 300 534 290z';
  const hair = 'M74 20C70 6 56 -5 40 -5C14 -5 -6 13 -6 42C-6 62 -2 78 6 92C12 104 10 112 4 122C14 124 24 118 28 108C32 96 28 80 30 66C32 48 40 34 74 20z';
  const face = `<g transform="${FLIP}"><path class="mt-rim" transform="translate(1 -.6)" d="${FACE}"/><path class="mt-skin-b" d="${FACE}"/>
<path class="mt-shade" d="M50 99C40 95 33 88 30 78C34 100 28 112 24 126H56C55 114 54 106 50 99z"/><path class="mt-blush" d="M56 64a7 5 0 1 0 14 0a7 5 0 1 0-14 0z"/>
<path class="mt-cream-f" d="M61 50Q67 43 74 49Q68 55 61 50z"/><circle class="mt-hair-a" cx="70" cy="49" r="2.9"/>${line('mt-line', 1.9, 'M60 50Q66 42.5 74.5 48.5M61 45l-3-2')}${line('mt-hair-line', 3.2, 'M59 39C64 33 70 33 75.5 38')}
<path class="rd-mouth" d="M78.5 74.5C72 71.5 67 73 66 77.5C67 83 72 85 77 82.5z"/><path class="mt-cream-f" d="M78 74.8C74 73 70.5 73 68.5 74.5L77.5 76.8z"/>${line('mt-line', 1.5, 'M61 70C59.5 74 60 79 62.5 82')}
<path class="rd-hair" d="${hair}"/>${line('rd-hair-l', 1.7, 'M68 15C44 20 24 34 18 62M56 4C34 8 14 26 8 56M40 0C22 4 6 20 1 44M25 60C22 76 24 92 20 110M14 70C14 84 18 96 14 112')}
<path class="s-olive" d="M78 24C66 6 44-2 22 6C10 10 0 20-5 32L2 40C16 22 44 14 76 34z"/>${line('fold', 1.3, 'M2 34C18 14 46 8 74 26M12 20C30 6 52 6 70 18')}
${ear('mt-skin-b')}${line('mt-gold', 2.2, 'M37 73a5 5 0 1 0 1 0')}</g>`;
  return `${face}${lit('rd-coat', coat)}<path class="mt-shade" d="M640 316C652 350 660 390 660 430H730V330C706 312 680 304 650 300z"/>${line('rd-stitch', 2, 'M566 340C560 370 558 400 558 430')}${line('mt-fold', 1.7, 'M520 330C512 360 512 390 516 430M604 350C608 376 608 400 606 430')}
${lit('rd-fleece', collar)}${line('mt-fold', 1.5, 'M540 312C574 320 610 312 640 296')}`;
}

function arm() {
  const [x, y] = HAND;
  const wrist = `${lit('mt-skin-b', limb([[x - 6, y + 30, 21], [x + 2, y + 62, 19], [x + 14, y + 100, 23]]))}`;
  const sleeve = `M${x - 30} ${y + 74}L${x + 26} ${y + 58}C${x + 52} ${y + 84} ${x + 100} ${y + 108} ${x + 152} ${y + 152}H${x - 6}C${x - 14} ${y + 126} ${x - 22} ${y + 98} ${x - 30} ${y + 74}z`;
  return `${wrist}${lit('rd-coat-2', sleeve)}${tube('rd-fleece-l', 13, `M${x - 28} ${y + 75}L${x + 25} ${y + 59}`)}${line('mt-fold', 1.7, `M${x + 6} ${y + 84}q8 12 22 18M${x - 12} ${y + 96}q10 14 30 22`)}`;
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
${held(behind())}${held(radio())}${held(lit('mt-skin-b', palm))}${arm()}${held(`<path class="mt-skin-b" d="${palm}"/>${lit('mt-skin-b', thumb)}<path class="rd-nail" d="M-2.5-75q4.5-7 9 0l-.5 7h-8z"/>${line('mt-line', 1.5, 'M-6-49q5 3 11 1M-8-44q5 2 10 0')}`)}
${note(36, 1, ['Listen first'])}${note(102, 2, ['Hold the button,', 'wait a second'], [138, 382, 200])}
${note(315, 4, ['Let go and wait'])}`;

export const radioCall = {
  box: '56 14 636 402',
  alt: 'Drawing: how to use the emergency radio, in four steps. Someone in the Teahouse holds a black handheld radio upright, a hand’s width from their mouth, with their thumb on the button on its side. One: listen first. Two: hold the button, wait a second. Three: “BRC 911, this is Camp Soft Landing…” Four: let go and wait.',
  draw
};
