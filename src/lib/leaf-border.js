// The leaf border from camp's painted sign, traced leaf by leaf from the top left
// arch in our photo of the sign (sign-main): the only arch its light tube leaves
// partly in view. The flower at the top of each arch is mostly behind that light, so its upper
// half is a guess.
//
// One repeat is WIDTH by HEIGHT, hangs down from its top edge, and holds a white arch
// between two halves of a gold sprig. The build writes it as masks (EDGES), one for
// the leaves and one for the sprigs, so site.css can color them for each theme.
// The emails' picture of the sign (npm run cards) uses art() itself.

export const WIDTH = 138;
export const HEIGHT = 57;

// Points below are pixels in that photo, enlarged ten times.
const K=1425/138,CX=747,TOP=65;
const f=v=>String(Math.round(v * 10) / 10);
const U=([x,y])=>[(x-CX)/K,(y-TOP)/K];
function leaf(b,t,w=1.6){const[x,y]=U(b),[X,Y]=U(t),l=Math.hypot(X-x,Y-y),c=(X-x)/l,s=(Y-y)/l,P=(u,v)=>`${f(x+u*c-v*s)} ${f(y+u*s+v*c)}`;
 return `M${P(0,0)}C${P(l*.22,-w*1.05)} ${P(l*.72,-w*1.45)} ${P(l,0)}C${P(l*.72,w*1.45)} ${P(l*.22,w*1.05)} ${P(0,0)}Z`}
function curve(pts){const p=pts.map(U);let d=`M${p[0].map(f).join(' ')}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;
 d+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return d}
const outer=[[747,272],[692,318],[645,388],[560,434],[470,460],[370,437],[300,385],[238,312],[208,230],[210,125],[226,62]];
const inner=[[640,62],[628,125],[600,195],[535,244],[470,264],[412,248],[380,203],[380,155],[412,124],[450,112]];
const vine=[ // [stem, tip]
 [[645,388],[657,455]],[[592,420],[614,494]],[[530,443],[540,509]],[[466,460],[434,517]],[[372,437],[312,480]],[[306,390],[238,440]],[[256,337],[182,379]],[[219,280],[148,318]],[[207,222],[130,230]],[[208,155],[132,152]],[[212,107],[136,72]],
 [[688,322],[610,316]],[[640,391],[566,348]],[[575,429],[500,374]],[[508,450],[452,376]],[[436,456],[416,372]],[[366,434],[356,344]],[[294,379],[312,298]],[[243,319],[266,248]],[[210,236],[280,204]],[[208,162],[282,148]],[[220,78],[320,116]],
 [[600,195],[641,268]],[[562,228],[592,312]],[[512,252],[500,327]],[[455,263],[412,330]],[[412,248],[340,287]],[[385,217],[304,222]],[[379,180],[302,164]],[[388,140],[342,92]],
 [[580,214],[513,180]],[[524,248],[474,182]],[[438,258],[436,180]],[[614,168],[543,150]]];
const dot=(x,y,r)=>{const[X,Y]=U([x,y]),q=r/K;return `M${f(X-q)} ${f(Y)}a${f(q)} ${f(q)} 0 1 1 ${f(2*q)} 0a${f(q)} ${f(q)} 0 1 1 ${f(-2*q)} 0Z`};
const star=(x,y,r,n=5,o=-90)=>{let d='';for(let i=0;i<n;i++){const a=(o+i*360/n)*Math.PI/180;d+=leaf([x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r],1.7)}return d+dot(x,y,14)};
const dia=(x,y,r)=>{const[X,Y]=U([x,y]),q=r/K,k=q*.36;return `M${f(X)} ${f(Y-q)}Q${f(X+k)} ${f(Y-k)} ${f(X+q)} ${f(Y)}Q${f(X+k)} ${f(Y+k)} ${f(X)} ${f(Y+q)}Q${f(X-k)} ${f(Y+k)} ${f(X-q)} ${f(Y)}Q${f(X-k)} ${f(Y-k)} ${f(X)} ${f(Y-q)}Z`};
const half=vine.map(([b,t])=>leaf(b,t)).join('')+star(460,106,39);
const stems=curve(outer)+curve(inner);
const both=(x,y,X,Y,w)=>leaf([x,y],[X,Y],w)+leaf([2*CX-x,y],[2*CX-X,Y],w);
// the sprig between the arches; the rosette above it is mostly behind the light on the sign, so its upper half is a guess
const mid=both(747,325,686,352)+both(747,374,678,400)+dia(747,463,38)+[90,45,135,0,180,-45,-135,-90].map(a=>{const r=a*Math.PI/180,l=a===90?98:86;return leaf([747+Math.cos(r)*8,158+Math.sin(r)*8],[747+Math.cos(r)*l,158+Math.sin(r)*l],1.75)}).join('')+dot(747,158,20);
const ear=[340,390,440,490,540].map(y=>both(747,y-22,680,y,1.55)).join('')+dia(747,600,37)+[[747,190],[747,292],[697,241],[797,241]].map(t=>leaf([747,241],t,2.1)).join('')+dot(747,241,16);

const EARS = [-WIDTH / 2, WIDTH / 2];

/** One repeat, centred on x = 0. Leave a color out to leave that part out. */
export function art({ leaves, sprigs }) {
  const vines = `<path d="${half}" fill="${leaves}"/><path d="${stems}" fill="none" stroke="${leaves}"/>`;
  const middle = `<path d="${mid}" fill="${leaves}"/><path d="${curve([[747, 240], [747, 460]])}" stroke="${leaves}"/>`;
  const sprig = (x) => `<g transform="translate(${x} 0)"><path d="${ear}" fill="${sprigs}"/><path d="${curve([[747, 241], [747, 600]])}" stroke="${sprigs}"/></g>`;
  return (leaves ? `${vines}<g transform="scale(-1 1)">${vines}</g>${middle}` : '') + (sprigs ? EARS.map(sprig).join('') : '');
}

// "none" lets the browser stretch a repeat a little, so a whole number of them fits.
const edge = (part, foot) => `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="none"><g transform="translate(${WIDTH / 2} ${foot ? HEIGHT : 0})${foot ? ' scale(1 -1)' : ''}">${art(part)}</g></svg>\n`;

/** File name → SVG, for the top edge of a board and for its foot. */
export const EDGES = {
  'leaf-top.svg': edge({ leaves: '#000' }, false),
  'leaf-foot.svg': edge({ leaves: '#000' }, true),
  'sprig-top.svg': edge({ sprigs: '#000' }, false),
  'sprig-foot.svg': edge({ sprigs: '#000' }, true)
};
