// A whiteout, for the Guide's part on severe weather: someone on their way
// across the playa has stopped, parked the bike with its lights on and sat with
// their back to the wind, knees up, goggles and scarf on, a light on their
// forehead so that others can see them. The Teahouse is only a glow in the dust, too far to
// walk to until it clears.
//
// The wind blows to the right, as in every drawing here. Bodies are built from
// joints, as in meeting.js; the head is 0.9 units for each of its 100.

import { DEFS, HORIZON, backdrop, teahouse, n1 } from '../camp-scene.js';
import { bike } from '../guide-drawings.js';
import { FACE, ear, limb } from './meeting.js';
import { POT, SUN, blooms, braid, hang, line, patch } from './outfit.js';

const lit = (cls, d) => `<path class="mt-rim" transform="translate(-1.6 -1)" d="${d}"/><path class="${cls}" d="${d}"/>`;

// Long wisps of dust on the wind. `seed` keeps them the same in every build.
export function wisps(cls, seed, count, [x0, y0, x1, y1], [thin, thick], [short, long]) {
  let s = seed;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  let d = '';
  for (let i = 0; i < count; i++) {
    const [x, y, w, h, lift] = [x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), short + rnd() * (long - short), thin + rnd() * (thick - thin), (rnd() - 0.4) * 16];
    // Blunt where the wind comes from, drawn out to a point where it goes.
    d += `M${n1(x)} ${n1(y)}C${n1(x + w * 0.06)} ${n1(y - h)} ${n1(x + w * 0.45)} ${n1(y - h * 0.9 - lift * 0.3)} ${n1(x + w)} ${n1(y - lift)}C${n1(x + w * 0.5)} ${n1(y + h * 0.5 - lift * 0.2)} ${n1(x + w * 0.1)} ${n1(y + h * 0.8)} ${n1(x)} ${n1(y)}z`;
  }
  return `<path class="${cls}" d="${d}"/>`;
}

// Dust that comes straight past: short, quick dashes.
export function specks(seed, count) {
  let s = seed;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  return `<path class="ds-speck" d="${Array.from({ length: count }, () => { const w = 3 + rnd() * 16; return `M${n1(30 + rnd() * 680)} ${n1(20 + rnd() * 390)}l${n1(w)} ${n1((rnd() - 0.6) * 2.4)}`; }).join('')}"/>`;
}

const P = {
  farLeg: limb([[300, 322, 21], [352, 280, 18], [402, 243, 14.500], [418, 284, 14], [430, 326, 12]]),
  leg: limb([[284, 326, 25], [332, 290, 21], [384, 252, 16.500], [396, 292, 16], [404, 328, 13]]),
  farArm: limb([[330, 214, 13], [368, 246, 11], [420, 268, 7]]),
  arm: limb([[306, 218, 14], [340, 270, 12.500], [372, 283, 10], [412, 276, 6.500]]),
  suit: 'M300 184C274 190 254 220 246 256C239 290 236 324 238 350C262 357 296 354 318 348C330 330 338 300 344 268C350 240 348 212 338 194z',
  cut: limb([[300, 206, 17], [311, 229, 18.500]])
};

function person() {
  const boot = (x, y) => `<path class="mt-boot" d="M${x - 12} ${y - 30}h23c0 9 4 13 15 16 11 3 14 8 13 14h-51z"/><path class="mt-sole" d="M${x - 14} ${y - 4}h55v5h-55z"/>${line('mt-lace', 1.8, `M${x + 3} ${y - 25}l7-1M${x + 4} ${y - 19}l8-2M${x + 8} ${y - 14}l8-2`)}${line('mt-dust', 3, `M${x - 9} ${y - 6}h44`)}`;
  const finger = (x, y) => lit('mt-skin-a', limb([[x, y, 5], [x + 10, y - 1, 4.600], [x + 17, y + 4, 4]]));
  const cap = 'M80 27C62 32 30 36 4 54C-6 44-8 28 0 14C10-4 34-10 54-6C68-3 78 10 80 27z';
  const head = `<g transform="translate(296 94) rotate(9 40 90) scale(.9)">
${line('of-band-l', 6, 'M0 48C-12 40-14 28-6 20M0 50C-14 50-22 42-20 30')}
<path class="mt-skin-a" d="${FACE}"/><path class="of-stubble" d="M4 52C10 40 22 38 34 38L30 60C24 72 20 78 15 78C8 70 4 62 4 52z"/>${ear('mt-skin-a')}
<path class="of-scarf" d="M30 72C44 64 62 60 82 62C90 66 90 78 84 88C80 100 72 108 60 114C62 122 62 130 58 138C38 144 10 140-4 128L8 100z"/><path class="mt-shade" d="M84 88C80 100 72 108 60 114C44 118 24 116 8 110L16 92C36 100 62 100 84 88z"/>${line('mt-fold', 1.800, 'M36 78C52 84 68 82 84 74M34 90C50 97 66 96 78 90M8 118C26 130 46 130 60 122')}
<path class="ds-strap" d="M3 50C24 42 44 38 62 36L62 45C44 47 24 52 4 60z"/>
<path class="mt-gog" d="M56 28C68 24 84 30 90 42C92 54 88 64 80 66C70 68 58 64 54 56C52 46 52 36 56 28z"/><path class="mt-glass" d="M63 35C72 32 82 37 85 45C86 53 83 59 78 60C70 61 62 58 60 52C59 46 60 40 63 35z"/>${line('mt-cream', 2.600, 'M66 40q7-1.500 12 4')}
<path class="mt-rim" transform="translate(-1.800 -1.400)" d="${cap}"/><path class="of-band" d="${cap}"/><path class="mt-shade" d="M80 27C62 32 30 36 4 54C-2 48-6 40-7 32C20 22 50 16 78 18z" opacity=".5"/>${blooms([[16, 10], [38, 2], [58, 8], [26, 26], [48, 21], [6, 32], [68, 20, 0.8]])}
<path class="ds-strap" d="M-4 20C20 6 46 4 72 9L74 18C48 13 22 16-5 31z"/><path class="ds-lamp" d="M68 5h12q5 1 5 8t-5 9H68z"/><ellipse class="bk-lamp" cx="85" cy="13.500" rx="3" ry="8"/></g>`;
  // Scarf and braids, straight out ahead on the wind.
  const tails = `<path class="of-scarf-2" d="M344 190C372 178 396 198 424 186C446 176 456 184 470 178C468 188 472 196 466 203C448 206 438 212 416 212C392 218 370 206 346 212z"/>${line('of-scarf-f', 2, 'M470 180l9-3M469 187l10-1M469 195l10 1M466 202l9 4')}<path class="of-scarf" d="M338 182C364 164 392 180 414 168C428 160 438 164 450 158C450 168 456 176 450 184C434 186 424 194 402 194C382 200 362 192 340 206z"/>${line('of-scarf-f', 2, 'M451 160l10-4M452 168l10-2M453 176l10 1M450 183l9 4')}${line('mt-fold', 1.600, 'M352 190C376 178 396 190 416 179C430 172 438 174 446 170M356 202C380 196 398 206 420 200')}`;
  const farBraid = `${braid([[356, 128], [384, 122], [414, 134], [444, 126], [470, 132]], 10)}${hang('bell', 432, 130, -58, 0.8)}`;
  const nearBraid = `${braid([[331, 131], [340, 146], [356, 160], [386, 160], [416, 148], [448, 154], [474, 146]], 13)}<path class="of-silver" d="M378 153l7-1 2 15-7 1z"/>${hang('bell', 408, 154, -58, 0.95)}`;
  return `${lit('of-suit-lo', P.farLeg)}${boot(438, 349)}${lit('of-shirt-lo', P.farArm)}
${lit('of-suit', P.leg)}${line('mt-fold', 1.600, 'M372 262Q386 268 397 262M390 300q8 4 16 0')}<path class="of-suit-lo" d="M326 282l30-22 15 21-30 22z"/><path class="of-suit-2" d="M322 278l32-23 7 10-32 23z"/>${line('of-stitch-l', 1.300, 'M330 285l31-22')}${patch(388, 270, -30, 's-red', SUN, 0.72)}${line('of-web', 5, 'M390 316Q404 321 418 315')}${boot(412, 354)}
${farBraid}${tails}
${lit('of-suit', P.suit)}<path class="mt-shade" d="M344 268C338 300 330 330 318 348C296 354 262 356 238 350C276 340 310 316 326 270z"/>
${line('mt-fold', 1.700, 'M262 262C270 282 268 300 262 314M284 336C300 334 312 326 320 314')}
${line('of-web', 8, 'M242 312C270 324 306 322 333 308')}<path class="of-gold-f" d="M284 313h13v11h-13z"/>${line('of-stitch-l', 1.200, 'M244 309C270 320 304 319 332 305')}
${line('of-web', 6, 'M296 190C276 220 266 264 262 316')}${patch(279, 278, 10, 'of-blue', POT, 0.95)}
${hang('cup', 266, 318, -16, 0.92)}${hang('feather', 254, 244, -22, 0.9)}${hang('tag', 306, 320, -24, 0.8)}${hang('bell', 246, 262, -26, 0.8)}${hang('ring', 322, 314, -30, 0.75)}
${line('mt-rimline', 2.200, 'M298 186C274 191 254 220 246 256C239 290 236 324 238 348')}
${head}${nearBraid}
${lit('of-shirt', P.arm)}${line('mt-fold', 1.700, 'M330 250q10 0 18-8M352 290q0-10 6-18')}${blooms([[322, 246, 0.9], [336, 262, 0.9], [354, 280, 0.9], [374, 281, 0.9], [394, 279, 0.8]])}
${lit('of-suit', P.cut)}<path class="of-fringe" d="M294 238l-2 6M301 243l-1 6M309 246l1 6M317 245l3 5M324 240l4 4M329 233l5 2"/>${line('of-stitch-l', 2, 'M293 235C300 246 322 248 329 229')}${hang('tooth', 303, 206, -20, 0.7)}
${line('of-dark', 5, 'M404 270L407 284')}${line('of-bead-1', 7, 'M396 271.500L399 286')}${line('of-bead-2', 7, 'M396.800 275L398 281')}
${lit('ds-skin-lo', limb([[446, 264, 5], [438, 268, 7], [424, 272, 6]]))}${lit('mt-skin-a', limb([[414, 277, 7], [424, 274, 8.500], [432, 275, 7]]))}${finger(430, 270)}${finger(430, 277)}${lit('mt-skin-a', limb([[418, 270, 4.500], [426, 264, 4], [433, 262, 3.500]]))}`;
}

const draw = () => `${DEFS}<defs><linearGradient id="ds-air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ds-a1"/><stop offset=".6" class="ds-a2"/><stop offset="1" class="ds-a3"/></linearGradient><linearGradient id="ds-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="ds-b1"/><stop offset="1" class="ds-b0"/></linearGradient></defs>
${backdrop(false)}
<g class="ds-far"><g transform="translate(548 172) scale(.25)">${teahouse()}</g></g>
<rect x="-300" y="-300" width="1500" height="${HORIZON + 330}" fill="url(#ds-air)"/><rect class="ds-floor" x="-300" y="${HORIZON + 30}" width="1500" height="400"/>
<circle class="ds-glow" cx="588" cy="248" r="74" fill="url(#cs-glow)"/>
${wisps('ds-w1', 7, 34, [-160, -20, 640, 250], [8, 26], [160, 420])}${wisps('ds-w2', 23, 26, [-120, 30, 640, 330], [4, 12], [120, 340])}
<g transform="translate(234 46) scale(.77)">${bike()}</g>${wisps('ds-w1', 41, 12, [180, 60, 620, 330], [5, 14], [160, 340])}
<g transform="translate(-112 0)"><path class="gd-cast solid" d="M236 350C300 342 420 344 470 352C500 366 560 372 600 372C540 392 300 386 244 364z"/>
<path class="ds-drift" d="M150 356C190 352 214 336 236 338C246 342 246 352 240 360C214 366 176 364 150 356z"/>
<path class="gd-night ds-beam" fill="url(#ds-beam)" d="M378 118L640 74V206z"/>
${person()}
<circle class="gd-night" cx="380" cy="118" r="34" fill="url(#cs-glow)"/></g>
${wisps('ds-w3', 91, 17, [-140, 250, 620, 420], [3, 11], [140, 380])}${specks(5, 150)}`;

export const dustStorm = {
  box: '56 14 636 402',
  alt: 'Drawing: a dust storm on the playa. Someone has stopped and sat down with their back to the wind, knees up, in goggles, a bandana, a scarf over their nose and mouth and an army overall hung with bells, a cup and a feather. Their long braids stream out on the wind. Their bike stands beside them with its lights on, and the Teahouse behind is only a faint glow.',
  draw
};
