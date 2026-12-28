// Copy that is still a [placeholder]. A component whose data is unfilled leaves
// itself out (or uses a variant without the figure) and comes back by itself
// once the JSON is filled in. A placeholder never renders in display type and is
// never all a component has to say.

import { esc } from './html.js';

// Square brackets, but not a [link](to) in the Guide's text format.
const BRACKETS = /\[[^\]<>]{1,200}\](?!\()/g;

export const isTbd = (v) => v == null || !String(v).trim() || String(v).search(BRACKETS) !== -1;

// Text with its placeholder sentences taken out.
export const filled = (text) => String(text).replace(BRACKETS, '').replace(/\s{2,}/g, ' ').trim();

// What a page left out, so `npm run placeholders` still lists it: the built
// page no longer shows these.
const left = new Set();

// True if any value is unfilled; the placeholders in them are noted for `page`.
export function unfilled(page, ...values) {
  for (const v of values) for (const p of String(v ?? '').match(BRACKETS) || []) left.add(`${page}  ${esc(p)}`);
  return values.some(isTbd);
}

export const leftOut = () => [...left];
