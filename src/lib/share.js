// What a link to this site looks like when someone shares it: the tags that
// Signal, WhatsApp, X, iMessage, Facebook and the rest read. The pictures are
// in public/assets/share, one for each entry in src/content/share.json, drawn
// by scripts/share-cards.js.

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { html } from './html.js';
import { site, share } from '../content.js';

export const CARD = { width: 1200, height: 630 };

// Apps fetch the picture and the page from the address written in the tags, so
// it has to be one that answers today, whatever address the site gets later.
// Cloudflare names each preview deployment while building it, so a preview
// shows its own cards; everything else uses site.json → shareOrigin.
const { CF_PAGES_BRANCH: branch, CF_PAGES_URL: deployment } = process.env;
export const shareOrigin = branch && branch !== 'main' && deployment ? deployment.replace(/\/$/, '') : site.shareOrigin;

// Apps keep a picture for weeks. A new version gets a new address, so they
// fetch it again.
const versions = new Map();
function cardUrl(name) {
  if (!versions.has(name)) {
    const file = readFileSync(new URL(`../../public/assets/share/${name}.jpg`, import.meta.url));
    versions.set(name, createHash('sha256').update(file).digest('hex').slice(0, 10));
  }
  return `${shareOrigin}/assets/share/${name}.jpg?v=${versions.get(name)}`;
}

export function shareTags({ path, title, description, card }) {
  if (!share[card]) throw new Error(`${path}: no card called "${card}" in src/content/share.json`);
  const { alt } = share[card];
  return html`<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${shareOrigin + path}">
<meta property="og:image" content="${cardUrl(card)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="${CARD.width}">
<meta property="og:image:height" content="${CARD.height}">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image:alt" content="${alt}">`;
}
