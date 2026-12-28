// The site's search index, /search.json, made from the built pages
// themselves: whatever the build writes is searchable, the Guide, the other
// pages, the newsletter archive and anything added later (a blog, say),
// with nothing to register. site.js fetches it the first time someone uses
// a search box.
//
// Each page is cut at its h2s, so a result can say which part of the page
// matched and link straight to it. What's read is the page's <main>, less
// the furniture: navigation, forms, buttons, icons, screen-reader-only
// labels, [placeholders], and anything marked data-search-skip.
//
// Kinds: "guide" for /guide/ pages, "news" for newsletter issues, "page"
// for everything else. A page is left out if it's in SKIP, or if it
// marks its <main> with data-search-skip, or is noindex.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Lists of other pages, which would only repeat what they list.
const SKIP = new Set(['/404.html', '/guide/', '/guide/dispatches/']);

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const DROP = new Set(['nav', 'form', 'script', 'style', 'svg', 'button', 'dialog', 'template', 'select', 'textarea', 'noscript', 'h1']);
// Where one piece of text ends and the next begins.
const ENDS = { p: '.', li: '.', dd: '.', td: '.', th: '.', summary: '.', figcaption: '.', blockquote: '.', h3: ':', h4: ':', h5: ':', dt: ':' };

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…', middot: '·' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
  return ENTITIES[e.toLowerCase()] ?? m;
});
const attr = (tag, name) => {
  const m = new RegExp(`\\s${name}="([^"]*)"`).exec(tag);
  return m ? decode(m[1]) : null;
};
const tidy = (s) => s.replace(/\s+/g, ' ').replace(/\s+([.,:;!?])/g, '$1').replace(/([.:])(?:\s*[.:])+/g, '$1').trim();

function skipped(tag, name) {
  if (DROP.has(name)) return true;
  if (/\sdata-search-skip[\s=>]/.test(tag) || /\saria-hidden="true"/.test(tag)) return true;
  const cls = attr(tag, 'class') || '';
  return /(^|\s)(sr-only|tbd)(\s|$)/.test(cls);
}

// One page → { title, sections: [[id, heading, text]] }.
function read(htmlText) {
  const start = htmlText.search(/<main[\s>]/);
  const end = htmlText.lastIndexOf('</main>');
  if (start < 0 || end < 0) return null;
  const main = htmlText.slice(start, end);
  if (/^<main[^>]*\sdata-search-skip/.test(main)) return null;

  // The page's name as in the browser tab, without the site's; the h1 can be a tagline.
  const tab = /<title>([\s\S]*?)<\/title>/.exec(htmlText);
  const title = tab ? tidy(decode(tab[1])).replace(/\s*[·|–—-]\s*(Camp )?Soft Landing$/, '') : '';
  const sections = [{ id: '', h: '', text: '' }];
  let lastId = '';
  let inH2 = false;
  let skip = null; // [tag name, depth] while inside something left out
  const tags = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>|([^<]+)/g;
  let m;
  while ((m = tags.exec(main))) {
    const [whole, close, rawName, , text] = m;
    const cur = sections.at(-1);
    if (text !== undefined) {
      if (skip) continue;
      const t = decode(text);
      if (inH2) cur.h += t;
      else cur.text += t;
      continue;
    }
    const name = rawName.toLowerCase();
    const selfClosing = VOID.has(name) || whole.endsWith('/>');
    if (skip) {
      if (name === skip[0] && !selfClosing) skip[1] += close ? -1 : 1;
      if (skip[1] === 0) skip = null;
      continue;
    }
    if (!close) {
      const id = attr(whole, 'id');
      if (skipped(whole, name)) {
        if (!selfClosing) skip = [name, 1];
        continue;
      }
      if (name === 'h2') {
        sections.push({ id: id || lastId, h: '', text: '' });
        inH2 = true;
      } else if (id && id !== 'main') lastId = id;
    } else if (name === 'h2') {
      inH2 = false;
    } else if (ENDS[name]) {
      const t = cur.text.trimEnd();
      if (t && !/[.!?:;…]$/.test(t)) cur.text = t + ENDS[name];
      cur.text += ' ';
    } else if (!['strong', 'em', 'b', 'i'].includes(name)) {
      // Separate words that sit in neighbouring boxes ("Aug 31" "2 talks").
      cur.text += ' ';
    }
  }
  return {
    title,
    sections: sections.map((s) => [s.id, tidy(s.h), tidy(s.text)]).filter(([, h, t]) => h || t)
  };
}

// The built files (paths relative to the output folder) → the JSON text.
export function searchIndex(out, files, also = {}) {
  const pages = [];
  for (const file of files.filter((f) => f.endsWith('.html')).sort()) {
    const url = '/' + file.replace(/(^|\/)index\.html$/, '$1').replace(/^\//, '');
    if (SKIP.has(url)) continue;
    const htmlText = readFileSync(join(out, file), 'utf8');
    if (htmlText.includes('<meta name="robots" content="noindex">')) continue;
    const page = read(htmlText);
    if (!page || !page.title) continue;
    const desc = attr(/<meta name="description"[^>]*>/.exec(htmlText)?.[0] || '', 'content') || '';
    const crumbs = [...(/<nav class="crumbs"[\s\S]*?<\/nav>/.exec(htmlText)?.[0] || '').matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)].map((c) => tidy(decode(c[1])));
    const kind = /^\/guide\/dispatches\/\d{4}\//.test(url) ? 'news' : url.startsWith('/guide/') ? 'guide' : 'page';
    const row = { u: url, t: url === '/' ? 'Home' : page.title, k: kind, g: crumbs.at(-1) || '', s: desc, x: page.sections };
    if (kind === 'news') row.d = /<time datetime="([\d-]+)"/.exec(htmlText)?.[1] || '';
    pages.push(row);
  }
  // Guide pages first, then the other pages, then newsletters, newest first.
  const order = { guide: 0, page: 1, news: 2 };
  pages.sort((a, b) => order[a.k] - order[b.k] || (a.k === 'news' ? b.d.localeCompare(a.d) : 0));
  return JSON.stringify({ also, pages });
}
