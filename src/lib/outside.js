// A link that leaves this site opens in a new tab, so nobody loses their place
// here. That includes the member portal. The build decides it from the address
// alone (scripts/build.js), so a new link follows the rule without anyone
// remembering it, and the check fails a page where it doesn't hold.
import { readFileSync } from 'node:fs';

const site = JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url), 'utf8'));
const OURS = new Set([site.origin, site.shareOrigin].flatMap((o) => {
  const { host } = new URL(o);
  return [host, `www.${host}`];
}));

export const leavesSite = (url) => /^https?:\/\//.test(url) && !OURS.has(new URL(url).host);
