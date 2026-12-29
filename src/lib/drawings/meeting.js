// A newcomer and their sponsor at the Teahouse door, for the Guide's page on
// joining. The sponsor holds the canvas open with one hand and offers a cup of
// tea with the other; the newcomer, pack still on, takes it.
//
// The bodies are built from joints: about seven and a half heads tall, with
// upper arm, forearm and hand in life's proportions. 1 cm is about 1.7 units.

import { DEFS, HORIZON, backdrop, grain, n1 } from '../camp-scene.js';

const GROUND = 349;

// A rounded limb through joints [x, y, half its width there].
export function limb(joints) {
  const side = (sgn) => joints.map(([x, y, r], i) => {
    const [ax, ay] = joints[Math.max(0, i - 1)];
    const [bx, by] = joints[Math.min(joints.length - 1, i + 1)];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    return [x - (sgn * (by - ay) * r) / len, y + (sgn * (bx - ax) * r) / len];
  });
  const curve = (p) => p.slice(1).map(([x, y], i) => {
    const [p0, p1, p3] = [p[Math.max(0, i - 1)], p[i], p[Math.min(p.length - 1, i + 2)]];
    return `C${n1(p1[0] + (x - p0[0]) / 6)} ${n1(p1[1] + (y - p0[1]) / 6)} ${n1(x - (p3[0] - p1[0]) / 6)} ${n1(y - (p3[1] - p1[1]) / 6)} ${n1(x)} ${n1(y)}`;
  }).join('');
  const a = side(1);
  const b = side(-1).reverse();
  const [r0, r1] = [joints[0][2], joints[joints.length - 1][2]];
  return `M${a[0].map(n1).join(' ')}${curve(a)}A${r1} ${r1} 0 0 0 ${b[0].map(n1).join(' ')}${curve(b)}A${r0} ${r0} 0 0 0 ${a[0].map(n1).join(' ')}z`;
}

// A shape with the light from the door along its right and upper edges.
const lit = (cls, d) => `<path class="mt-rim" d="${d}"/><path class="${cls}" transform="translate(-1 .9)" d="${d}"/>`;
const line = (cls, w, d) => `<path class="${cls}" stroke-width="${w}" d="${d}"/>`;
const ellipse = (cx, cy, rx, ry) => `M${n1(cx - rx)} ${n1(cy)}a${rx} ${ry} 0 1 0 ${n1(rx * 2)} 0a${rx} ${ry} 0 1 0 ${n1(-rx * 2)} 0z`;

// A head in profile, facing right: 100 from crown to chin, neck below.
export const FACE = 'M56 126C55 114 54 106 50 99C55 101 61 101.5 66 100.5C73 99.5 76.5 95 75.5 89.5C75 86.5 74 85 75.5 82.5C78.5 81 79 78 76 76C80 74.5 80 71.5 77.5 68.5C81 68.5 86 67.5 87.5 64.5C88.5 61 83 55 80 50C78 46.5 76 44 76.5 40C78 34 78 26 74.5 19C68 6 56 0 42 0C18 0 2 18 2 42C2 58 7 68 14 76C17 88 14 108 8 126z';
export const features = (brow) => `${line('mt-line', 2.6, 'M76 76.2C72 78.5 65 77.5 61 71.5')}${line('mt-line', 2, 'M59.5 70C60 72 61 73 62.5 73.5')}${line('mt-line', 3, 'M63 50.5C65 45.5 70.5 45.5 73 49.5')}${line('mt-line', 1.8, 'M63 50.5L59.5 48.5M61 54q-2 .5 -3.5 -.5')}${line(brow, 3.6, 'M61 39.5C65 35 71 34.5 75.5 37.5')}<path class="mt-blush" d="${ellipse(62, 64, 7, 5)}"/><path class="mt-shade" d="M50 99C40 95 33 88 30 78C34 100 28 112 24 126H56C55 114 54 106 50 99z"/>${line('mt-line', 1.8, 'M78 67.5q-3.5 -2.5 -5.5 .5')}`;
export const ear = (skin) => `<path class="${skin}" d="M33 50C36 43 46 44 46 53C46 60 41 62 40 67C38 71 33 69 33 64z"/>${line('mt-line', 1.8, 'M36.5 53C39 48.5 43 50 42.5 54.5C42 58 38.5 58.5 38 63')}`;

// A boot, its sole on y, the ankle over x, toe to the right.
const boot = (x, y) => ({
  upper: `M${x - 11} ${y - 36}H${x + 10}C${x + 9} ${y - 24} ${x + 13} ${y - 19} ${x + 22} ${y - 16}C${x + 31} ${y - 14} ${x + 34} ${y - 9} ${x + 33} ${y - 4}H${x - 13}C${x - 15} ${y - 14} ${x - 11} ${y - 22} ${x - 11} ${y - 36}z`,
  detail: `<path class="mt-sole" d="M${x - 14} ${y - 5}H${x + 34}q1 5 -2 5H${x + 4}l-2 -2h-4l-1 2H${x - 13}q-2 -2 -1 -5z"/>${line('mt-lace', 1.5, `M${x + 4} ${y - 31}l6 -1M${x + 4} ${y - 26}l7 -1M${x + 6} ${y - 21}l7 -1.5M${x + 10} ${y - 17}l7 -1.5`)}${line('mt-dust', 3, `M${x - 10} ${y - 7}H${x + 29}`)}${line('mt-dust', 1.4, `M${x - 7} ${y - 12}h5M${x + 14} ${y - 11}h9`)}`
});
const wear = (b, cls) => lit(cls, b.upper) + b.detail;

/* ------------------------------------------------ the newcomer, facing right */
const N = {
  torso: 'M198 106C189 110 184 122 184 138C184 154 188 164 188 178C187 190 185 200 184 212C200 216 218 216 233 213C235 196 233 186 233 172C236 160 237 148 234 137C231 124 225 113 216 108z',
  farArm: limb([[222, 127, 10], [236, 147, 8.6], [250, 166, 7.4], [265, 163, 7.2], [286, 155.5, 4.8]]),
  farSleeve: 'M214 110C230 113 242 130 250 147C246 154 239 159 232 162C222 152 214 142 210 132z',
  farLeg: limb([[214, 208, 17], [224, 240, 14], [231, 272, 10.5], [230, 294, 11], [233, 326, 7.5]]),
  leg: limb([[206, 208, 18], [208, 242, 15], [209, 275, 11], [203, 298, 11.8], [203, 330, 7.5]]),
  shorts: 'M184 206C182 226 187 246 190 264C202 268 216 267 226 263C228 246 232 226 233 206z',
  farShorts: 'M210 206L234 206C238 226 243 242 245 257C237 262 228 263 219 262z',
  arm: limb([[205, 124, 11], [200, 150, 9.2], [196, 180, 7.8], [208, 168, 7.8], [224, 153, 5]]),
  sleeve: 'M205 109C194 111 190 120 189 131C188 142 187 151 187 159C194 163 203 163 210 160C212 150 217 138 217 126C217 115 212 109 205 109z',
  pack: 'M188 110C178 101 158 102 150 110C142 132 139 176 145 199C155 206 178 207 188 201C190 172 190 138 188 110z',
  lid: 'M191 104C181 92 155 93 147 105C145 111 146 117 148 121H190C193 116 193 109 191 104z',
  boot: boot(203, GROUND),
  farBoot: boot(233, GROUND - 5)
};
const HEAD_N = 'translate(191.5 65) scale(.38)';

// The mat, rolled up and seen from its end.
function mat(x, y) {
  let d = `M${x} ${y}`;
  for (let a = 0; a <= 1080; a += 30) d += `L${n1(x + (1 + a / 105) * Math.cos((a * Math.PI) / 180))} ${n1(y + (1 + a / 105) * Math.sin((a * Math.PI) / 180))}`;
  return `${lit('mt-mat', ellipse(x, y, 13, 13))}${line('mt-line', 1.5, d)}`;
}

function newcomerBack() {
  return `${lit('mt-skin-a', N.farLeg)}${line('mt-sock', 19, 'M232.5 299V312')}${wear(N.farBoot, 'mt-boot')}${lit('mt-denim-lo', N.farShorts)}
${lit('mt-skin-a', N.farArm)}${lit('mt-shirt-lo', N.farSleeve)}
${line('mt-thread-1', 2.4, 'M269 155.3L272 166.5')}${line('mt-thread-2', 2, 'M273.5 154L276.2 165')}`;
}

function newcomer() {
  const pack = `${lit('mt-pack', N.pack)}<path class="mt-shade" d="M150 110C142 132 139 176 145 199C150 203 158 205 164 205C156 180 156 140 162 104C157 105 153 107 150 110z"/>
${lit('mt-pack-2', 'M150 152C158 148 174 148 182 152V190C172 195 158 195 149 190z')}${line('mt-line', 1.5, 'M151 162C160 159 173 159 182 162')}${line('mt-gold', 2, 'M166 160.5v6')}
${lit('mt-pack-2', N.lid)}${line('mt-strap', 3.4, 'M158 119V146M179 119V146')}<path class="mt-buckle" d="M155 131h6v6h-6zM176 131h6v6h-6z"/>
${mat(166, 219)}${line('mt-strap', 3, 'M158 203C151 211 151 227 159 231M175 203C182 211 182 227 174 231')}
${line('mt-steel', 1.6, 'M147 176C141 176 141 184 146 184')}<g transform="rotate(9 144 184)"><path class="mt-mug" d="M135 189h15v14q0 2-2 2h-11q-2 0-2-2z"/><path class="mt-mug-rim" d="M134 187.5h17v2.5h-17z"/>${line('mt-mug-hand', 2, 'M140 187.5v-1.5q0-2.5 3-2.5t3 2.5v1.5')}<path class="mt-speck" d="M139 194h0M145 197h0M141 201h0M147 193h0"/></g>`;
  const strap = 'M189 113C198 102 214 104 221 117C228 130 230 146 224 159C216 172 202 178 188 183';
  return `${lit('mt-skin-a', N.leg)}${line('mt-sock', 20, 'M203 303V316')}${line('mt-sock-b', 20, 'M203 305.5v2.5')}${wear(N.boot, 'mt-boot')}${line('mt-line', 1.6, 'M213 270q4 5 1 11')}
${lit('mt-denim', N.shorts)}<path class="mt-shade" d="M184 206C182 226 187 246 190 264L200 266C196 246 194 226 195 206z"/>${line('mt-seam', 1.3, 'M190 259C202 263 216 262 226.5 258M214 214C214 222 220 226 230 226')}
${lit('mt-shirt', N.torso)}<path class="mt-shade" d="M184 138C184 154 188 164 188 178C187 190 185 200 184 212L206 214.5C204 196 206 180 200 166z"/>${line('mt-fold', 1.5, 'M231 176C224 182 216 184 208 184M233 190C226 196 218 198 212 198M221 205q6 0 12-3')}
${line('mt-strap-lo', 8.5, strap)}${line('mt-strap', 6.5, strap)}${line('mt-seam', 1, strap)}
${pack}
<g transform="${HEAD_N}">${lit('mt-skin-a', FACE)}${features('mt-hair-line')}</g>
${lit('mt-scarf', 'M190 106C196 101 214 102 221 107C223 112 222 116 219 118C222 124 220 131 215 136C211 131 206 125 202 120C196 119 191 114 190 106z')}${line('mt-fold', 1.3, 'M193 108C200 113 210 114 219 111M203 118C209 119 214 118 218 116')}<path class="mt-scarf-dot" d="M210 122h0M214 128h0M215 121h0M201 112h0M209 109h0"/>
<g transform="${HEAD_N}">${curls()}${ear('mt-skin-a')}${goggles()}</g>
${lit('mt-skin-a', N.arm)}<path class="mt-shade" d="${limb([[195, 162, 2.5], [191.5, 181, 3], [202, 178, 2.5], [213, 167, 1.2]])}"/>${line('mt-line', 1.3, 'M198 171q4 1 6-1')}
${lit('mt-shirt', N.sleeve)}<path class="mt-shade" d="M189 131C188 142 187 151 187 159C190 160.5 193 161.3 196 161.7C195 150 194 138 195 118C191 121 189.5 126 189 131z"/>${line('mt-seam', 1.2, 'M187.5 155C195 159 203 159 210.5 156.5')}
${line('mt-watch', 4, 'M215 156L221.5 163')}
${lit('mt-skin-a', 'M221 150C222 143 227 138 233 138C239 138 241 142 240.5 147C240 153 236 158 230 159C225 159.5 220 156 221 150z')}${line('mt-line', 1.2, 'M240 145.5L233.5 144.5M240 149.5L233 149M238 153.5L232 153')}${lit('mt-skin-a', limb([[224, 147, 3.2], [229, 140, 3], [235, 137, 2.5]]))}`;
}

// Short curly hair: rows of round locks along the skull.
function curls() {
  const locks = [[70, 14, 9], [60, 6, 10], [47, 0, 11], [33, 0, 11], [20, 6, 11], [9, 16, 11], [2, 28, 11], [0, 42, 10], [3, 55, 10], [9, 66, 9], [56, 18, 11], [42, 14, 12], [28, 18, 12], [16, 30, 12], [13, 45, 11], [18, 58, 10], [40, 28, 11], [28, 34, 12], [27, 47, 9], [19, 69, 7]];
  const shape = locks.map(([x, y, r]) => ellipse(x, y, r, r)).join('');
  return `${lit('mt-hair-a', shape)}${line('mt-curl', 2, locks.map(([x, y, r]) => `M${n1(x - r * 0.45)} ${n1(y + r * 0.1)}a${n1(r * 0.48)} ${n1(r * 0.48)} 0 0 1 ${n1(r * 0.9)} -${n1(r * 0.15)}`).join(''))}`;
}

const goggles = () => `${line('mt-line', 11, 'M0 34C22 26 48 22 66 19')}${line('mt-strap', 8, 'M0 34C22 26 48 22 66 19')}<path class="mt-gog" d="M60 8C68 5 80 9 84 18C86 25 82 31 75 32C68 33 60 29 58 22C57 16 57 10 60 8z"/><path class="mt-glass" d="M66 12.5C73 11 79 15 80 20C81 25 78 27.5 74 27.5C68 27.5 64 24 63.5 19.5z"/>${line('mt-cream', 2, 'M68 16.5q4-.5 7 2.5')}`;

/* ------------------------------------------------- the sponsor, facing left */
const S = {
  robe: 'M404 118C396 122 390 130 389 142C388 156 391 170 392 186C390 226 387 270 384 316C396 322 410 320 420 323C436 326 450 320 466 324C476 318 482 312 486 304C470 268 452 226 445 188C447 170 448 150 444 136C440 126 432 119 424 117z',
  farArm: limb([[402, 134, 9.5], [390, 153, 8.4], [377, 173, 7.2], [360, 167, 7], [338, 160, 4.7]]),
  farSleeve: 'M407 122C395 124 388 134 382 144C374 154 364 158 353 156C350 162 349 170 350 178C356 192 364 201 372 204C386 194 400 176 408 160z',
  arm: limb([[448, 150, 7], [463, 164, 7.2], [480, 155, 7], [499, 143, 4.7]]),
  sleeve: 'M424 119C434 119 442 126 449 134C457 144 465 149 482 142C487 147 490 153 491 160C489 178 482 194 472 205C458 200 444 184 434 164C424 152 420 128 424 119z',
  boot: boot(-428, GROUND),
  farBoot: boot(-402, GROUND - 5)
};
const HEAD_S = 'translate(425.5 80) scale(-.365 .365)';

function sponsorHead() {
  return `<g transform="${HEAD_S}">${lit('mt-hair-b', ellipse(2, 4, 16, 15))}${line('mt-hair-b-line', 2.2, 'M-8 8C-6 -4 8 -6 13 4M-3 12C0 3 7 3 9 9')}
<path class="mt-rim" transform="translate(-2.5 0)" d="${FACE}"/><path class="mt-skin-b" d="${FACE}"/>${features('mt-hair-b-line')}${line('mt-line', 1.5, 'M57 45l-4 -2.5M57 50.5l-4.5 .5')}
<path class="mt-hair-b" d="M76 22C70 6 56 -4 40 -4C16 -4 -3 14 -2 40C-1 56 6 68 14 74C22 72 28 64 30 52C36 40 52 38 76 22z"/>${line('mt-hair-b-line', 2, 'M72 20C52 24 34 30 24 46M62 9C42 12 22 22 12 42M48 1C28 4 10 16 4 34M25 56C22 62 18 66 14 69')}${line('mt-hair-b', 3, 'M34 48C33 58 33 66 36 74')}
${ear('mt-skin-b')}${line('mt-gold', 2.6, 'M37 73a5 5 0 1 0 1 0')}
${line('mt-stick', 4, 'M-20 -14L22 16')}<path class="mt-bead" d="${ellipse(-21, -15, 5, 5)}"/></g>`;
}

// The pattern on the robe: the ensō from the Teahouse's sign, and dots.
function pattern() {
  const rings = [[411, 252], [433, 240], [414, 282], [441, 270], [428, 304], [462, 300], [436, 211], [453, 236]];
  return `${line('mt-enso', 2.2, rings.map(([x, y], i) => `M${x + 5} ${y - 3}a6 6 0 1 0 ${i % 2 ? '1 4' : '0.5 5'}`).join(''))}<path class="mt-dots" d="M420 226h0M422 264h0M428 284h0M447 252h0M443 292h0M410 303h0M446 312h0M452 286h0M430 222h0"/>`;
}

function sponsorBack() {
  return `<g transform="scale(-1 1)">${wear(S.farBoot, 'mt-boot-2')}</g>${lit('mt-skin-b', S.farArm)}${lit('mt-robe-lo', S.farSleeve)}
${line('mt-trim', 3.5, 'M353 157C350 163 349 170 350.5 177C356 191 364 200 372 203')}
`;
}

function sponsor() {
  return `<g transform="scale(-1 1)">${wear(S.boot, 'mt-boot-2')}</g>${sponsorHead()}
${lit('mt-robe', S.robe)}<path class="mt-shade" d="M445 188C452 226 470 268 486 304C482 312 476 318 466 324C458 322 450 322 443 323C444 280 436 232 428 196z"/>
<path class="mt-tunic" d="M404 119C400 126 398 136 397 148L397 186L390.5 184C391 170 388 156 388.5 142C389.5 130 395 122 404 118z"/>
${line('mt-trim', 4.5, 'M407 119C401 128 399 138 398.5 150L399 188M399 198C397 236 396 280 395 319')}${line('mt-trim', 3.5, 'M385 314.5C396 319.5 410 317.5 420 320.5C436 323.5 450 317.5 466 321.5')}
${pattern()}${line('mt-fold', 1.5, 'M412 204C410 240 414 276 411 314M428 202C434 236 444 270 450 312M440 200C450 232 464 268 477 298')}
<path class="mt-sash" d="M390.5 182C408 188 428 188 446 183L447 197C428 202 408 202 390 197z"/>${line('mt-fold', 1.3, 'M392 188C410 193 430 193 446 189')}<path class="mt-sash" d="M401 193C396 206 393 222 396 238L403 236C402 222 404 208 408 196zM404 194C408 208 411 220 418 229L423 224C416 214 412 204 411 194z"/><path class="mt-sash-k" d="${ellipse(405, 193, 6, 5)}"/>
${line('mt-trim', 4.5, 'M406 121C409 117.5 416 116 424 118.5')}${line('mt-beads', 3, 'M402 124C399 134 397 142 392 147')}
${lit('mt-skin-b', S.arm)}${lit('mt-robe', S.sleeve)}<path class="mt-shade" d="M449 150C458 160 472 160 489 152C491 156 491 160 490.5 163C488 180 481 195 472 205C458 200 444 184 434 164C438 158 443 152 449 150z"/>${line('mt-trim', 3.5, 'M482.5 143C487 148 490 154 490 160C488.5 177 481.5 193 472 203.5')}${line('mt-fold', 1.5, 'M440 138C448 158 460 176 468 190M456 148C464 156 472 164 479 176')}${line('mt-enso', 2.2, 'M462 172a6 6 0 1 0 1 4')}
${line('mt-skin-b-l', 8, 'M493 147L505 139.8')}${line('mt-gold', 2.6, 'M490 143.5L494 152')}`;
}

// The cup changes hands: it stands on the sponsor's open palm, and the
// newcomer's fingers close round the back of it with the thumb in front.
function cup() {
  return `${lit('mt-skin-a', limb([[284, 156, 4.7], [291, 153, 6.6], [299, 148, 6.5]]))}
${[[139.5, 323], [144, 324.5], [148, 323.5]].map(([y, x]) => lit('mt-skin-a', limb([[298, y + 1, 2.7], [312, y - 1, 2.5], [x, y, 2.3]]))).join('')}
${lit('mt-skin-b', limb([[334, 158, 3.6], [329, 152, 3], [326.5, 146, 2.5]]))}
<path class="mt-cup" d="M302 136C302 146 305 152 309 153.5H315C319 152 322 146 322 136z"/><path class="mt-cup-b" d="M302.5 141C303 146 305 150 307 152H317C319 150 321 146 321.5 141C315 143.5 309 143.5 302.5 141z"/>${line('mt-cream', 1, 'M305.5 146.5q2.2-3 4.4 0t4.4 0 4.4 0')}<path class="mt-cup-in" d="${ellipse(312, 136, 10, 2.6)}"/><path class="mt-tea" d="${ellipse(312, 136.5, 7.8, 1.6)}"/>
${lit('mt-skin-b', limb([[340, 161, 4.7], [329, 160, 6], [317, 157.5, 4], [303, 156.5, 2.7], [298, 153.5, 2.2]]))}${line('mt-skin-b-l', 8, 'M345 162.8L334 160.6')}${line('mt-thread-2', 2.4, 'M347 156.5L345 167')}${line('mt-water', 2.2, 'M343 155.5L341 166')}${line('mt-line', 1.1, 'M320 158.5C314 157.8 308 158 302 157')}
${lit('mt-skin-a', limb([[291, 149, 3.8], [298, 142, 3.2], [306, 142.5, 2.6]]))}
<path class="steam" d="M308 127c-5-7 5-10 0-18M316 128c-4-6 4-10 0-16"/>`;
}

const grip = () => `${lit('mt-skin-b', limb([[496, 145, 4.7], [504, 140, 7], [510, 137, 6.5]]))}`;
const fingers = () => [128.5, 133.5, 138.5, 143].map((y, i) => lit('mt-skin-b', limb([[508, y + 0.5, 2.7], [515, y - 0.5, 2.7], [[520, 522, 521.5, 519][i], y + 0.8, 2.3]]))).join('');

/* ---------------------------------------------------------- the Teahouse door */
const BASE = 326;
function door() {
  const inside = 'M372 40H530V326H362z';
  // Silks swagged under the roof, as in the Teahouse.
  const silks = [['s-red', 96], ['s-olive', 84], ['s-pink', 72], ['s-gold', 60]].map(([c, y]) => `<path class="${c}" d="M364 30H536V${y - 14}Q${486} ${y + 18} 450 ${y - 16}Q412 ${y + 18} 364 ${y - 14}z"/>${line('fold', 1.2, `M368 ${y - 24}Q412 ${y + 4} 450 ${y - 26}M532 ${y - 24}Q486 ${y + 4} 450 ${y - 26}`)}`).join('');
  const lantern = `${line('cord', 1.2, 'M478 60V88')}<circle cx="478" cy="106" r="46" fill="url(#cs-glow)"/><path class="mt-lan" d="M478 86l9 8h-18zM468 95h20l3 14-8 11h-10l-8-11zM475 120h6l-3 7z"/><path class="mt-lan-l" d="M471 98l3 4-3 4-3-4zM478 98l3 4-3 4-3-4zM485 98l3 4-3 4-3-4zM474.5 108l3 3.5-3 3.5-3-3.5zM481.5 108l3 3.5-3 3.5-3-3.5z"/>`;
  const table = `<path class="rug" d="M366 304H520L532 328H360z"/>${line('rug-b', 1.6, 'M370 309H518L526 323H366')}
<path class="s-olive" d="M488 306q-3-11 8-12h22v14q-15 3-30-2z"/>
<path class="wd" d="M448 271h54v5h-54z"/><path class="wd-s" d="M448 276h54v3h-54zM453 279h5v31h-5zM492 279h5v31h-5z"/>
<g transform="translate(3 -13)"><path class="mt-pot" d="M466 283C458 278 459 265 469 263H482C492 265 493 278 485 283zM487 273l9-8 3 2-9 12zM470 262q5.5-5 11 0z"/><circle class="mt-pot" cx="475.5" cy="257.5" r="2"/>${line('mt-pot-h', 2.6, 'M462 268C453 267 453 279 462 278')}<path class="cup" d="M450.5 277h8l-1.5 6q-2.5 1.5-5 0z"/></g>`;
  let valance = '';
  let bulbs = '';
  for (let i = 0; i < 12; i++) {
    const x = 338 + i * 30;
    valance += `<path class="cv${i % 2 ? 'd' : 'c'}" d="M${x} 22H${x + 30}V40q-7.5 10-15 0-7.5 10-15 0z"/>`;
    bulbs += `M${x + 7} 29h0M${x + 22} 29h0`;
  }
  const flap = 'M494 30C500 70 504 104 509 137C506 200 502 264 496 330H560V30z';
  return `<path class="spill" fill="url(#cs-spill)" d="M362 ${BASE}H498L560 470H280z"/>
<path class="in" d="${inside}"/>
<rect x="362" y="40" width="168" height="288" fill="url(#mt-inner)"/>
${table}${silks}${lantern}
<path class="wall-a" d="M338 26H384C384 80 380 150 364 206C362 250 362 290 358 ${BASE + 4}H334C338 220 340 120 338 26z"/>${line('fold-d', 1.6, 'M350 44C352 110 350 170 347 206M364 44C366 100 362 160 354 204M349 214C348 250 346 290 344 326M356 214C354 250 354 290 352 326')}<path class="mt-tie" d="M336.5 203C346 206.5 356 206.5 364.5 203.5L364 209.5C355 212 346 212 336.3 209z"/>${line('fold', 1.2, 'M351 206l-3 13M352 206l4 12')}
{HAND}
<path class="wall-b" d="M494 30H690V${BASE + 4}H496C502 264 506 200 509 137C504 104 500 70 494 30z"/><path class="wall-a" d="${flap}"/>${line('mt-rimline', 1.6, 'M494 34C500 70 504 104 509 137C506 200 502 264 496 329')}
${line('fold-d', 1.7, 'M514 131C520 104 524 74 526 44M521 134C532 108 540 80 544 46M523 140C534 150 542 170 548 196M517 148C524 180 526 240 522 324M512 152C512 200 508 260 505 326M560 44V326M600 44C602 140 598 240 600 326M668 44C666 140 670 240 668 326')}
<path class="cva" d="M352 -10H700V24H328z"/><path class="mt-shade" d="M335 14H700V24H328z"/>${valance}<path class="bulbs" d="${bulbs}"/>`;
}

function sign() {
  return `<path class="gd-contact" d="M546 346q12-4 26 0-12 4-26 0zM644 346q12-4 26 0-12 4-26 0z"/><path class="wd" d="M552 158h11v188h-11zM650 158h11v188h-11z"/><path class="wd-s" d="M559.5 158h3.5v188h-3.5zM657.5 158h3.5v188h-3.5z"/>
<path class="board" d="M544 178h125v72H544z"/><path class="mt-edge" d="M548 182h117v64H548z"/><text class="mt-sign" x="553" y="211">Full Circle</text><text class="mt-sign" x="553" y="230">Teahouse</text>
${line('mt-ring', 4.6, 'M643 203.5a11 11 0 1 0 6.5 5')}<path class="mt-bolt" d="M557 184h0M557 244h0M656 184h0M656 244h0"/>`;
}

// Paper lanterns on a rope from the corner of the tent to a timber post.
function lanterns() {
  const [x0, y0, x1, y1, sag] = [82, 34, 338, 26, 44];
  const at = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 2 * sag * t * (1 - t)];
  const paper = [[0.13, 's-red'], [0.32, 's-gold'], [0.68, 's-pink'], [0.86, 's-olive']].map(([t, c]) => {
    const [x, y] = at(t).map((v) => Math.round(v));
    return `<circle class="gd-night" cx="${x}" cy="${y + 16}" r="30" fill="url(#cs-glow)"/>${line('cord', 1.2, `M${x} ${y}v5`)}<path class="${c}" d="${ellipse(x, y + 16, 12, 10.5)}"/><path class="mt-heart gd-night" d="${ellipse(x, y + 17, 7.5, 6)}"/>${line('mt-rib', 1, `M${x - 10} ${y + 11}q10 3 20 0M${x - 12} ${y + 16}q12 3.5 24 0M${x - 10} ${y + 21}q10 3 20 0`)}<path class="wd-s" d="M${x - 4} ${y + 4}h8v3h-8zM${x - 4} ${y + 25}h8v3h-8z"/>`;
  }).join('');
  return `<path class="gd-contact" d="M68 338q14-5 30 0-14 5-30 0z"/><path class="wd" d="M77 22h11v316h-11z"/><path class="wd-s" d="M84.5 22h3.5v316h-3.5z"/>${line('mt-rope', 1.6, `M82.5 34Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag} 338 26M77 33h11M77 36h11`)}${paper}`;
}

// The long shadow in front: both people again, flattened onto the ground.
function cast() {
  const boots = (b, far) => b.upper + far.upper;
  const solid = (d, extra = '') => `<path class="solid" ${extra}d="${d}"/>`;
  return `<g class="gd-cast" transform="translate(0 ${GROUND - 2}) skewX(24) scale(1 -.27) translate(0 -${GROUND - 2})">
${solid(N.leg + N.farLeg + N.shorts + N.farShorts + boots(N.boot, N.farBoot))}${solid(N.torso + N.farArm + N.farSleeve)}${solid(N.arm + N.sleeve)}${solid(N.pack + N.lid + ellipse(166, 219, 13, 13))}${solid(FACE + ellipse(34, 26, 40, 34), `transform="${HEAD_N}" `)}
${solid(S.robe)}${solid(S.farArm + S.farSleeve)}${solid(S.arm + S.sleeve)}${solid(FACE + ellipse(2, 4, 16, 15), `transform="${HEAD_S}" `)}${solid(boots(S.boot, S.farBoot), 'transform="scale(-1 1)" ')}${solid('M283 150L298 139L322 136V154L340 156V166L300 160L283 161z')}</g>`;
}

export const meeting = {
  box: '40 0 636 402',
  alt: 'Drawing: a newcomer with a big backpack meets their sponsor at the door of the Full Circle Teahouse. The sponsor, silver hair in a bun and a long pink robe, holds the canvas open with one hand and gives the newcomer a steaming cup of tea with the other. Both are smiling.',
  draw: () => `${DEFS}<defs><radialGradient id="mt-inner" gradientUnits="userSpaceOnUse" cx="470" cy="190" r="170"><stop offset="0" class="g-in1"/><stop offset="1" class="g-in0"/></radialGradient></defs>
<g transform="translate(-300 -10)">${backdrop(false)}</g>
${grain('gr-d', 8, 260, [40, HORIZON + 50, 700, 420], (u, v) => 0.3 + v * 0.6)}
${lanterns()}${door().replace('{HAND}', grip())}${sign()}
${cast()}<path class="gd-contact" d="M184 350q28-6 56 0-28 6-56 0zM214 345q28-5 56 0-28 5-56 0zM392 350q26-6 54 0-26 6-54 0zM366 345q26-5 52 0-26 5-52 0z"/>
${newcomerBack()}${sponsorBack()}${newcomer()}${sponsor()}${fingers()}${cup()}`
};
