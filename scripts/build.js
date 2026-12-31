// Builds the whole site into dist/. No dependencies: Node 20 or newer.
//
//   npm run build                       uses the season in src/content/site.json
//   SEASON=burn-is-near npm run build   previews another season

import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { writeFunctionContent } from './function-content.js';
import { leavesSite } from '../src/lib/outside.js';
import { EDGES } from '../src/lib/leaf-border.js';
import { minifyCss, minifyJs } from '../src/lib/minify.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = process.env.OUT_DIR || join(root, 'dist');

export async function build({ quiet = false } = {}) {
  writeFunctionContent();
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  cpSync(join(root, 'public'), out, { recursive: true });

  for (const [name, svg] of Object.entries(EDGES)) writeFileSync(join(out, 'assets/img', name), svg);

  // Version fonts, stylesheets and scripts by content, so they can be cached for a
  // year. The address in a page or stylesheet changes when the file does.
  const versioned = (path) => `${path}?v=${createHash('sha256').update(readFileSync(join(out, path))).digest('hex').slice(0, 10)}`;
  const shrink = (path, how) => {
    writeFileSync(join(out, path), how(readFileSync(join(out, path), 'utf8')));
    return versioned(path);
  };
  const css = (text) => minifyCss(text).replace(/\/assets\/(?:fonts|img)\/[\w-]+\.(?:woff2|svg)/g, versioned);
  const assets = {
    css: shrink('/assets/css/site.css', css),
    drawings: shrink('/assets/css/drawings.css', css),
    js: shrink('/assets/js/site.js', minifyJs),
    theme: shrink('/assets/js/theme.js', minifyJs),
    fonts: ['fraunces', 'arimo', 'archivo'].map((name) => versioned(`/assets/fonts/${name}.woff2`))
  };

  // Each module in src/pages exports `pages`: a list of { path, ... , render(assets) } or { path, file, body }.
  const stamp = Date.now();
  const { render } = await import(pathToFileURL(join(root, 'src/lib/html.js')).href);
  const pagesDir = join(root, 'src/pages');
  const written = [];
  for (const name of readdirSync(pagesDir).filter((f) => f.endsWith('.js')).sort()) {
    const mod = await import(`${pathToFileURL(join(pagesDir, name)).href}?t=${stamp}`);
    for (const p of mod.pages) {
      const file = p.file || (p.path.endsWith('/') ? `${p.path}index.html` : p.path);
      const target = join(out, file);
      mkdirSync(dirname(target), { recursive: true });
      const text = typeof p.body === 'string' ? p.body : render(p.render(assets));
      writeFileSync(target, file.endsWith('.html') ? openOutside(markPlaceholders(linkDrawings(text, assets))) : text);
      written.push(file);
    }
  }
  // The search index reads the pages just written (src/lib/search.js).
  const { searchIndex } = await import(`${pathToFileURL(join(root, 'src/lib/search.js')).href}?t=${stamp}`);
  const { search = {} } = JSON.parse(readFileSync(join(root, 'src/content/guide.json'), 'utf8'));
  writeFileSync(join(out, 'search.json'), searchIndex(out, written, search.also));
  written.push('search.json');
  if (!quiet) console.log(`Built ${written.length} files into ${out}`);
  return written;
}

// Pages with one of the Guide's drawings also need its stylesheet.
function linkDrawings(text, assets) {
  if (!/\sclass="(?:[^"]* )?gd[ "]/.test(text)) return text;
  const link = `<link rel="stylesheet" href="${assets.css}">`;
  return text.replace(link, `${link}\n<link rel="stylesheet" href="${assets.drawings}">`);
}

// Square-bracketed text such as [DATE] is copy still to be written. It renders
// highlighted so nobody mistakes it for finished copy. Only text between tags
// is touched, never attributes, scripts or styles.
function markPlaceholders(text) {
  let inRaw = false;
  return text.split(/(<[^>]*>)/).map((part) => {
    if (part.startsWith('<')) {
      if (/^<(script|style)\b/i.test(part)) inRaw = true;
      if (/^<\/(script|style)>/i.test(part)) inRaw = false;
      return part;
    }
    return inRaw ? part : part.replace(/\[[^\]<>]{1,200}\]/g, (m) => `<span class="tbd">${m}</span>`);
  }).join('');
}

// Links that leave the site open in a new tab (src/lib/outside.js says which).
function openOutside(text) {
  return text.replace(/<a\b[^>]*>/g, (tag) => {
    const href = /\shref="([^"]*)"/.exec(tag)?.[1];
    if (!href || !leavesSite(href)) return tag;
    let out = tag.replace(/\s(target|rel)="[^"]*"/g, '');
    return `${out.slice(0, -1)} target="_blank" rel="noopener">`;
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  build().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
