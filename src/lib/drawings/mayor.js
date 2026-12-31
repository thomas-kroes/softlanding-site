// The Camp Mayor: top hat, long red coat, a lantern on a staff and a clipboard.
// The same Mayor as in the drawing of the four camp jobs.

import { flower, tube } from '../guide-drawings.js';

const put = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
const glow = (x, y, r) => `<circle class="gd-night" cx="${x}" cy="${y}" r="${r}" fill="url(#cs-glow)"/>`;
const line = (cls, w, d) => `<path class="${cls}" stroke-width="${w}" d="${d}"/>`;
const contact = (x, y, rx, ry = 4) => `<ellipse class="gd-contact" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;

// The Camp Mayor, drawn 400 units tall from the ground to the top of the head.
export function mayor(x, y, size) {
  const COAT_L = 'M-16-342C-34-338-54-333-60-318L-52-226C-58-180-68-130-74-92Q-48-82-20-86L-10-222L-12-336z';
  const COAT_R = 'M16-342C34-338 54-333 60-318L52-226C58-180 68-130 74-92Q48-82 20-86L10-222L12-336z';
  const LEGS = 'M-40-214L-43-26h30L-1-184 13-26h30L40-214z';
  const HAT = 'M-31-398L-37-466Q0-476 37-466L31-398z';
  const boot = (s) => `<g transform="scale(${s} 1)"><path class="my-boot" d="M12-34h32l2 18c12 3 18 8 18 16H12z"/><path class="my-boot-s" d="M11-4h54v5H11z"/>${line('my-boot-l', 2, 'M24-28h14M25-21h15M27-14h16')}<path class="my-dusty" d="M14-9q22-5 47 1l2 4H13z"/></g>`;
  // A long shadow toward us: the Mayor, flattened onto the ground.
  const cast = `<g class="my-cast" transform="skewX(24) scale(1 -.27) scale(1 -1)"><path d="M-60 318L-74 92H-43V0H-10L0 80 10 0H43V92H74L60 318Q20 345 0 345T-60 318zM-20 340h40v60h32v8H37v62H-37v-62H-52v-8h32z"/><path d="M-104 0h8v440h-8zM-116 426h32v-46h-32zM-56 316L-84 236-100 290-90 296-76 262z"/></g>`;
  const staff = `${contact(-100, 0, 12, 4)}${tube('my-staff', 7, 'M-100 0V-476', -0.9, -0.1)}${tube('my-staff', 5, 'M-100-472C-100-496-128-498-130-474')}
${line('my-gold-l', 3, 'M-104-440h8M-104-434h8')}${line('my-gold-l', 2, 'M-130-474v8')}
${glow(-130, -440, 74)}<path class="my-lamp-c" d="M-141-460l11-9 11 9z"/><path class="my-glass" d="M-140-460h20l3 31h-26z"/><path class="my-wick" d="M-130-452q8 9 4 17h-8q-4-8 4-17z"/>${line('my-gold-l', 2.4, 'M-140-459l-3 30M-120-459l3 30M-130-459v5')}<path class="my-lamp-c" d="M-145-430h30v6h-30z"/>
<path class="s-pink" d="M-99-424c14-4 18 8 34 4 8-2 11 0 15 2-9 1-12 5-20 6-13 1-18-8-29-5z"/><path class="s-gold" d="M-99-419c9 2 11 14 24 16 7 1 9 4 11 7-8-3-13-1-20-4-11-4-10-13-16-14z"/><path class="tie" d="M-104-424h8M-104-419h8"/>`;
  const list = [0, 1, 2, 3].map((i) => {
    const y = -24 + i * 13;
    return `${line('my-ink', 1.6, `M-19 ${y}h8v8h-8zM-5 ${y + 4}h${[22, 17, 21, 14][i]}`)}${i < 3 ? line('my-tick', 2.8, `M-18 ${y + 3}l4 4 7-10`) : ''}`;
  }).join('');
  const clipboard = `<g transform="translate(34 -240) rotate(7)"><path class="my-lo" d="M-26-36h58v80h-58z"/><path class="wd" d="M-29-39h58q2 0 2 2v77q0 2-2 2h-58q-2 0-2-2v-77q0-2 2-2z"/><path class="my-paper" d="M-25-31h50v68h-50z"/><path class="my-paper-s" d="M25 25v12H13z"/>${list}<path class="my-steel-f" d="M-13-42h26v10h-26z"/><path class="my-steel-f" d="M-6-48h12v7h-12z"/><circle class="my-hole" cx="0" cy="-44.5" r="2"/>${line('my-hi', 1.4, 'M-11-39.500h22')}</g>`;
  const hair = `<path class="my-hair" d="M-24-393c-10 6-8 18-10 26-4 8 0 16 6 18 2 8 10 8 13 3l-2-46zM24-393c10 6 8 18 10 26 4 8 0 16-6 18-2 8-10 8-13 3l2-46z"/>`;
  const face = `<path class="my-skin-s" d="M-11-356h22v24q-11 9-22 0z"/><path class="my-skin" d="M-20-396h40v22c0 18-10 29-20 29s-20-11-20-29z"/><path class="my-skin-s" d="M20-396v22c0 18-10 29-20 29 8-6 12-16 12-30v-21z"/>
${line('my-gold-l', 2, 'M-3-379q3-3 6 0M-18-381h-3M18-381h3')}<circle class="my-lens" cx="-10" cy="-379" r="7.5"/><circle class="my-lens" cx="10" cy="-379" r="7.5"/>${line('my-lens-h', 2, 'M-14-381l4-4M6-381l4-4')}
${line('my-nose', 2, 'M0-374q-3 7 2 7')}<path class="my-smile" d="M-9-362q9 3 18 0-2 9-9 9t-9-9z"/>`;
  const hat = `<path class="my-hat" d="${HAT}"/><path class="my-hat-s" d="M14-472Q28-470 37-466L31-398H14z"/><path class="my-hat-t" d="M-37-466Q0-476 37-466 0-458-37-466z"/><path class="s-pink" d="M-32.5-416Q0-409 32.5-416L31-398H-31z"/>
<path class="my-hat" d="M-52-404C-50-394-28-396 0-396S50-394 52-404C56-400 54-390 44-388 24-385-24-385-44-388-54-390-56-400-52-404z"/>${line('my-hat-h', 2, 'M-50-400C-44-392-26-394 0-394S44-392 50-400')}
<path class="my-feather" d="M25-412C34-440 36-478 60-496 66-470 54-436 29-408z"/>${line('my-feather-l', 1.6, 'M27-410Q42-446 58-490M36-434l12-6M42-450l12-6M37-444l1-14M44-460l1-14')}
<g transform="translate(22 -409)">${flower(0, 0, 14, 0, 6)}</g>`;
  const goggles = `${line('my-strap-l', 6, 'M-34.5-440Q0-432 34.5-440')}<circle class="my-brass" cx="-12" cy="-436" r="11"/><circle class="my-brass" cx="12" cy="-436" r="11"/><circle class="my-gog" cx="-12" cy="-436" r="7.5"/><circle class="my-gog" cx="12" cy="-436" r="7.5"/>${line('my-lens-h', 2.2, 'M-16-438l5-5M8-438l5-5')}`;
  return put(x, y, size, `${cast}${contact(-32, 1, 40, 6)}${contact(36, 1, 38, 6)}
<path class="my-coat-in" d="M-58-226L-70-96Q0-104 70-96L58-226z"/><path class="my-trouser" d="${LEGS}"/><path class="my-trouser-s" d="M-1-184L-13-26H-22L-12-196zM40-214L43-26H33L26-204z"/>${boot(-1)}${boot(1)}
<path class="my-vest" d="M-24-336h48l8 122-16 16-16-10-16 10-16-16z"/><path class="my-shirt" d="M-20-342h40L6-300h-12z"/>${line('my-vest-l', 1.6, 'M0-300v92M-16-228h-12M16-228h12')}<path class="my-button" d="M5-288h0M5-268h0M5-248h0M5-228h0"/>
${hair}${face}<path class="my-scarf" d="M-21-346Q0-334 21-346L25-332Q12-316 0-302-12-316-25-332z"/><path class="my-scarf-s" d="M-21-340Q0-324 21-340L23-334Q0-314-23-334zM0-302L-6-309 0-322 5-309z"/>
<path class="my-coat" d="${COAT_L}"/><path class="my-coat" d="${COAT_R}"/><path class="my-coat-s" d="M60-318L52-226C58-180 68-130 74-92L52-87Q48-160 40-224L46-300zM-52-226L-46-222Q-52-150-60-87L-74-92C-68-130-58-180-52-226zM-12-336L-10-222-20-86-28-86-20-222z"/>
<path class="my-lapel" d="M-14-342L-38-318-30-308-36-300-11-240-12-330zM14-342L38-318 30-308 36-300 11-240 12-330z"/>${line('my-hi', 2.4, 'M-20-340C-36-337-52-332-58-320M-54-222C-60-178-68-130-72-98')}${line('my-gold-l', 3, 'M-72-97Q-48-87-21-91M21-91Q48-87 72-97')}<path class="my-button" d="M-20-226h0M-22-206h0M20-226h0M22-206h0"/>
<path class="my-sash" d="M-52-329L-33-338 46-226 38-196z"/><path id="my-sash-line" class="my-none" d="M-45.5-325L28-216"/><text class="my-mayor"><textPath href="#my-sash-line" startOffset="3">MAYOR</textPath></text>
${tube('my-sleeve-r', 25, 'M50-312Q66-276 74-242')}${tube('my-sleeve-r', 23, 'M74-242L52-212')}
${clipboard}
<path class="my-skin" d="M12-205q-1-9 4-9t5 8q1-8 6-7t4 8q2-7 6-6t4 8q2-6 6-4t2 8l-3 10q-16 6-32 1z"/>${line('my-nose', 1.4, 'M21-206v6M31-205v6M41-203v6')}
${hat}${goggles}
${staff}
${tube('my-sleeve-r', 25, 'M-50-312Q-66-274-80-244')}${tube('my-sleeve-r', 22, 'M-80-244L-95-274')}${line('my-gold-l', 4, 'M-105-272L-86-281')}
<path class="my-skin" d="M-111-303q0-5 6-5h12q6 1 6 8l-2 16q-10 6-19 3-4-8-3-22z"/>${line('my-nose', 1.4, 'M-110-301h14M-110-295h14M-109-289h13')}`);
}
