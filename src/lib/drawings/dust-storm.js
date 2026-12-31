// A whiteout, for the Guide's part on severe weather: someone on their way
// across the playa has stopped, laid the bike down and sat with their back to
// the wind, knees up, goggles and scarf on, a light on their forehead so that
// others can see them. The Teahouse is only a glow in the dust, too far to
// walk to until it clears.
//
// The wind blows to the right, as in every drawing here. Bodies are built from
// joints, as in meeting.js; the head is 0.9 units for each of its 100.

import { DEFS, HORIZON, backdrop, teahouse, n1 } from '../camp-scene.js';
import { tube, wheel } from '../guide-drawings.js';
import { FACE, limb } from './meeting.js';

const GROUND = 352;
const lit = (cls, d) => `<path class="mt-rim" transform="translate(-1.6 -1)" d="${d}"/><path class="${cls}" d="${d}"/>`;
const line = (cls, w, d) => `<path class="${cls}" stroke-width="${w}" d="${d}"/>`;

// Long wisps of dust on the wind. `seed` keeps them the same in every build.
function wisps(cls, seed, count, [x0, y0, x1, y1], [thin, thick], [short, long]) {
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
function specks(seed, count) {
  let s = seed;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  return `<path class="ds-speck" d="${Array.from({ length: count }, () => { const w = 3 + rnd() * 16; return `M${n1(30 + rnd() * 680)} ${n1(20 + rnd() * 390)}l${n1(w)} ${n1((rnd() - 0.6) * 2.4)}`; }).join('')}"/>`;
}

// The bike, laid down flat: drawn upright, then tipped onto the ground.
function bikeDown() {
  const [rx, fx, y] = [90, 320, 0];
  const body = `${wheel(rx, y, 8)}${wheel(fx, y, 9)}
${tube('bk-frame', 9, `M${rx} ${y}L200 14L168 -92L${rx} ${y}`)}${tube('bk-frame', 9, 'M168 -84L268 -108M200 14L272 -90')}${tube('bk-frame', 9, `M264 -122L276 -84L${fx} ${y}`)}
<circle class="bk-ring" cx="200" cy="14" r="20"/><circle class="bk-steel" stroke-width="4" cx="200" cy="14" r="21"/>${tube('bk-steel', 6, 'M184 44L200 14L216 -16')}${line('bk-dark', 9, 'M174 44h20M206 -16h20')}
${tube('bk-steel', 7, 'M166 -94L160 -116')}<path class="bk-seat" d="M124-126q0-9 26-7t48-2q6 6-8 9-14 4-28 13-38 2-38-13z"/>
${tube('bk-steel', 7, 'M264 -122L258 -146Q268 -168 242 -170L206 -160')}${line('bk-dark', 11, 'M228 -166L204 -159')}`;
  return `<g class="gd-cast"><path class="solid" d="M360 378q60-34 236-26 34 10 12 24-120 22-248 2z"/></g><g transform="translate(276 394) matrix(1 -.04 -.42 .3 0 0)">${body}</g>`;
}

const P = {
  farLeg: limb([[300, 322, 21], [352, 280, 18], [402, 243, 14.500], [418, 284, 13], [430, 330, 9]]),
  leg: limb([[284, 326, 25], [332, 290, 21], [384, 252, 16], [396, 292, 15], [404, 334, 10]]),
  farArm: limb([[330, 214, 13], [368, 246, 11], [420, 268, 7]]),
  arm: limb([[306, 218, 15], [340, 270, 12.500], [372, 283, 10], [412, 276, 6.500]]),
  // A quilted coat, belled out in front by the wind at its back.
  coat: 'M300 186C272 192 250 222 240 260C232 292 232 324 236 350C262 356 296 354 318 348C330 330 338 300 346 268C352 240 350 212 338 194C326 184 312 182 300 186z',
  hood: 'M352 178C340 190 318 196 300 192C284 182 276 160 280 138C284 110 304 90 330 90C352 90 368 97 372 110C352 112 344 122 342 136C341 152 346 166 352 178z'
};

function person() {
  const boot = (x, y) => `<path class="mt-boot" d="M${x - 12} ${y - 30}h23c0 9 4 13 15 16 11 3 14 8 13 14h-51z"/><path class="mt-sole" d="M${x - 14} ${y - 4}h55v5h-55z"/>${line('mt-lace', 1.8, `M${x + 3} ${y - 25}l7-1M${x + 4} ${y - 19}l8-2M${x + 8} ${y - 14}l8-2`)}${line('mt-dust', 3, `M${x - 9} ${y - 6}h44`)}`;
  const finger = (x, y) => lit('mt-skin-a', limb([[x, y, 5], [x + 10, y - 1, 4.600], [x + 17, y + 4, 4]]));
  const head = `<g transform="translate(296 94) rotate(9 40 90) scale(.9)">
<path class="mt-skin-a" d="${FACE}"/>
<path class="ds-scarf" d="M30 72C44 64 62 60 82 62C90 66 90 78 84 88C80 100 72 108 60 114C62 122 62 130 58 138C38 144 14 138 2 126L18 100z"/><path class="mt-shade" d="M84 88C80 100 72 108 60 114C44 118 28 116 18 110L24 92C40 100 62 100 84 88z"/>${line('mt-fold', 1.800, 'M36 78C52 84 68 82 84 74M34 90C50 97 66 96 78 90M16 116C30 126 48 128 60 122')}
<path class="ds-strap" d="M4 40C24 32 44 32 62 32L62 44C44 46 24 48 5 54z"/>
<path class="mt-gog" d="M56 26C68 22 84 28 90 40C92 52 88 62 80 64C70 66 58 62 54 54C52 44 52 34 56 26z"/><path class="mt-glass" d="M63 33C72 30 82 35 85 43C86 51 83 57 78 58C70 59 62 56 60 50C59 44 60 38 63 33z"/>${line('mt-cream', 2.600, 'M66 38q7-1.500 12 4')}
<path class="ds-strap" d="M6 20C30 8 50 8 70 12L70 21C50 18 30 20 6 31z"/><path class="ds-lamp" d="M66 8h12q5 1 5 8t-5 9H66z"/><ellipse class="bk-lamp" cx="83" cy="16.500" rx="3" ry="8"/></g>`;
  // The tails of the scarf, straight out ahead on the wind.
  const tails = `<path class="ds-scarf-2" d="M344 184C372 172 396 192 424 180C446 170 462 178 482 170C478 182 482 190 476 198C456 200 442 206 420 206C394 212 372 200 346 206z"/><path class="ds-scarf" d="M340 176C364 156 392 172 416 158C434 148 452 156 470 146C468 156 474 164 468 172C448 174 436 184 412 184C388 192 366 184 342 200z"/>${line('mt-fold', 1.600, 'M352 184C376 172 396 182 420 170C436 162 450 166 464 160M356 194C380 188 400 196 424 190')}`;
  return `${lit('ds-pants-lo', P.farLeg)}${boot(438, 349)}${lit('ds-coat-lo', P.farArm)}
${lit('ds-pants', P.leg)}${line('mt-fold', 1.600, 'M372 262Q386 268 397 262M390 300q8 4 16 0')}${boot(412, 354)}
${tails}
${lit('ds-coat', P.coat)}<path class="mt-shade" d="M346 268C338 300 330 330 318 348C296 354 262 356 236 350C276 340 310 316 326 270z"/>
${line('ds-quilt', 1.700, 'M262 220C286 230 318 232 346 226M246 246C278 260 318 262 348 254M238 276C268 292 308 294 341 286M234 306C262 320 300 322 331 314M234 332C258 342 296 342 322 338')}
${lit('ds-hood', P.hood)}${head}<path class="ds-hood" d="M280 138C284 110 304 90 330 90C352 90 368 97 372 110C352 104 331 110 320 126C312 142 314 168 326 186C316 194 308 194 300 192C284 182 276 160 280 138z"/><path class="mt-shade" d="M320 126C312 142 314 168 326 186L334 190C322 170 320 144 328 126C336 114 352 110 372 113L372 110C352 104 331 110 320 126z"/>${line('ds-fur', 5, 'M373 112C352 105 331 110 321 126C313 143 315 168 328 188')}
${line('mt-rimline', 2.200, 'M279 142C282 112 304 89 330 89C346 89 358 92 366 98M298 188C271 194 250 222 240 260C232 292 232 324 235 348')}
${lit('ds-coat', P.arm)}${line('ds-quilt', 1.700, 'M322 232q10 4 18-6M334 254q10 0 16-10M352 290q0-10 6-18M378 293q-2-10 2-20')}${line('ds-cuff', 6, 'M407 268L410 285')}
${lit('ds-skin-lo', limb([[446, 264, 5], [438, 268, 7], [424, 272, 6]]))}${lit('mt-skin-a', limb([[414, 277, 7], [424, 274, 8.500], [432, 275, 7]]))}${finger(430, 270)}${finger(430, 277)}${lit('mt-skin-a', limb([[418, 270, 4.500], [426, 264, 4], [433, 262, 3.500]]))}`;
}

const draw = () => `${DEFS}<defs><linearGradient id="ds-air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ds-a1"/><stop offset=".6" class="ds-a2"/><stop offset="1" class="ds-a3"/></linearGradient><linearGradient id="ds-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="ds-b1"/><stop offset="1" class="ds-b0"/></linearGradient></defs>
${backdrop(false)}
<g class="ds-far"><g transform="translate(548 172) scale(.25)">${teahouse()}</g></g>
<rect x="-300" y="-300" width="1500" height="${HORIZON + 330}" fill="url(#ds-air)"/><rect class="ds-floor" x="-300" y="${HORIZON + 30}" width="1500" height="400"/>
<circle class="ds-glow" cx="588" cy="248" r="74" fill="url(#cs-glow)"/>
${wisps('ds-w1', 7, 34, [-160, -20, 640, 250], [8, 26], [160, 420])}${wisps('ds-w2', 23, 26, [-120, 30, 640, 330], [4, 12], [120, 340])}
${bikeDown()}
<g transform="translate(-34 0)"><path class="gd-cast solid" d="M236 350C300 342 420 344 470 352C500 366 560 372 600 372C540 392 300 386 244 364z"/>
<path class="ds-drift" d="M150 356C190 352 214 336 236 338C246 342 246 352 240 360C214 366 176 364 150 356z"/>
<path class="gd-night ds-beam" fill="url(#ds-beam)" d="M378 118L640 74V206z"/>
${person()}
<circle class="gd-night" cx="380" cy="118" r="34" fill="url(#cs-glow)"/></g>
${wisps('ds-w3', 91, 17, [-140, 250, 620, 420], [3, 11], [140, 380])}${specks(5, 150)}`;

export const dustStorm = {
  box: '56 14 636 402',
  alt: 'Drawing: a dust storm on the playa. Someone has stopped, laid their bike flat on the ground and sat down with their back to the wind, knees up, in a hooded coat, goggles, a scarf over their nose and mouth and a light on their forehead. Dust streams past them, and the Teahouse behind is only a faint glow.',
  draw
};
