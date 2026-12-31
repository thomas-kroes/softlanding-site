// npm run check: builds the site into a scratch folder and checks every page.
// It fails on anything that would break for a visitor; it only reports copy
// that is still a placeholder.

import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { leavesSite } from '../src/lib/outside.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = mkdtempSync(join(tmpdir(), 'csl-site-'));
process.env.OUT_DIR = out;
const { build } = await import('./build.js');
// What pages left out because it isn't written yet (src/lib/tbd.js).
const { leftOut } = await import('../src/lib/tbd.js');
const { CARD, shareOrigin } = await import('../src/lib/share.js');
const { dimensions } = await import('../src/lib/img.js');

const problems = [];
const placeholders = [];
const fail = (file, msg) => problems.push(`${file}: ${msg}`);

// Cloudflare bundles functions/ and what it imports with a tool that can't read
// `import … with { type: 'json' }`; one of those fails the whole deployment.
const bundled = new Set();
const follow = (file) => {
  if (bundled.has(file)) return;
  bundled.add(file);
  const text = readFileSync(file, 'utf8');
  if (/^(?:import|export)\b[^;]*?\bfrom\s*['"][^'"]+['"]\s*(?:with|assert)\s*\{/m.test(text) || /from\s*['"][^'"]+\.json['"]/.test(text))
    fail(relative(root, file), 'imports JSON directly, which Cloudflare cannot bundle: use src/generated/function-content.js');
  for (const m of text.matchAll(/from\s*['"](\.[^'"]+\.js)['"]/g)) follow(join(dirname(file), m[1]));
};
walk(join(root, 'functions')).filter((f) => f.endsWith('.js')).forEach(follow);

const seasons = ['off-season', 'applications-open', 'burn-is-near'];
for (const season of seasons) {
  process.env.SEASON = season;
  await build({ quiet: true });
  checkSite(season);
  if (season === 'off-season') placeholders.push(...leftOut());
}
// Scripts must at least parse, as visitors get them.
for (const f of readdirSync(join(out, 'assets/js'))) {
  const r = spawnSync(process.execPath, ['--check', join(out, 'assets/js', f)], { encoding: 'utf8' });
  if (r.status !== 0) fail(`assets/js/${f}`, r.stderr.trim().split('\n').slice(0, 4).join(' '));
}
rmSync(out, { recursive: true, force: true });

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function attrs(tag) {
  const map = {};
  for (const m of tag.matchAll(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*"([^"]*)")?/g)) map[m[1].toLowerCase()] = m[2] ?? '';
  return map;
}

function resolve(fromFile, href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return fromFile;
  let p = clean.startsWith('/') ? join(out, clean) : join(dirname(fromFile), clean);
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  return p;
}

function idsOf(file) {
  return new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
}

// A shared link shows a picture, a title and a line of text. Each app has its
// own limits; these are the strictest: WhatsApp drops pictures that are too big
// (its documentation says 600 KB, people report 300 KB).
function checkShare(name, text) {
  const tag = (key) => new RegExp(`<meta (?:property|name)="${key}" content="([^"]+)">`).exec(text)?.[1];
  for (const key of ['og:title', 'og:description', 'og:image:alt']) if (!tag(key)) fail(name, `missing ${key}`);
  if (tag('twitter:card') !== 'summary_large_image') fail(name, 'missing twitter:card');
  if (!tag('og:url')?.startsWith(`${shareOrigin}/`)) fail(name, `og:url isn't on ${shareOrigin}`);
  else if (!existsSync(resolve(join(out, 'index.html'), tag('og:url').slice(shareOrigin.length)))) fail(name, `og:url is a missing page: ${tag('og:url')}`);
  const image = tag('og:image') || '';
  const file = image.startsWith(`${shareOrigin}/`) && join(out, image.slice(shareOrigin.length).split('?')[0]);
  if (!file || !existsSync(file)) return fail(name, `missing share picture ${image}`);
  const { width, height } = dimensions(`../share/${basename(file)}`);
  if (width !== CARD.width || height !== CARD.height) fail(name, `share picture is ${width}×${height}, wants ${CARD.width}×${CARD.height}: npm run cards`);
  if (statSync(file).size > 300 * 1024) fail(name, 'share picture is over 300 KB, too big for WhatsApp');
}

function checkSite(season) {
  const files = walk(out);
  const pages = files.filter((f) => f.endsWith('.html'));
  for (const file of pages) {
    const name = `[${season}] /${relative(out, file)}`;
    const text = readFileSync(file, 'utf8');
    if (!/<html lang="en">/.test(text)) fail(name, 'missing <html lang>');
    if (!/<title>[^<]+<\/title>/.test(text)) fail(name, 'missing <title>');
    if (!/<meta name="description" content="[^"]+">/.test(text)) fail(name, 'missing meta description');
    const h1 = (text.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) fail(name, `has ${h1} <h1> elements, wants exactly 1`);

    // Heading levels never skip on the way down.
    let last = 0;
    for (const m of text.matchAll(/<h([1-6])[\s>]/g)) {
      const level = Number(m[1]);
      if (last && level > last + 1) fail(name, `heading jumps from h${last} to h${level}`);
      last = level;
    }

    const ids = new Map();
    for (const m of text.matchAll(/\sid="([^"]+)"/g)) ids.set(m[1], (ids.get(m[1]) || 0) + 1);
    for (const [id, n] of ids) if (n > 1) fail(name, `id "${id}" is used ${n} times`);

    if (/\sstyle="/.test(text)) fail(name, 'has a style attribute; put it in site.css (the CSP blocks inline styles)');
    for (const m of text.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      const a = attrs(m[1]);
      if (a.src && /^(https?:)?\/\//.test(a.src)) fail(name, `loads a script from another site: ${a.src}`);
      if (!a.src && a.type !== 'application/json') fail(name, 'has an inline script; the CSP blocks those');
    }
    for (const m of text.matchAll(/<link\b[^>]*>/g)) {
      const a = attrs(m[0]);
      if (a.rel === 'stylesheet' && /^(https?:)?\/\//.test(a.href)) fail(name, `loads a stylesheet from another site: ${a.href}`);
    }
    if (/\son[a-z]+="/i.test(text)) fail(name, 'has an inline event handler');

    for (const m of text.matchAll(/<img\b[^>]*>/g)) {
      const a = attrs(m[0]);
      if (!('alt' in a)) fail(name, `image without alt: ${a.src}`);
      if (!a.width || !a.height) fail(name, `image without width and height: ${a.src}`);
      const sources = [a.src, ...(a.srcset || '').split(',').map((s) => s.trim().split(/\s+/)[0])].filter(Boolean);
      for (const s of sources) if (s.startsWith('/') && !existsSync(resolve(file, s))) fail(name, `missing image ${s}`);
    }

    for (const m of text.matchAll(/<source\b[^>]*>/g)) {
      for (const s of (attrs(m[0]).srcset || '').split(',').map((x) => x.trim().split(/\s+/)[0])) if (!existsSync(resolve(file, s))) fail(name, `missing image ${s}`);
    }

    // Every form control has a name a screen reader can read.
    const labelled = new Set([...text.matchAll(/<label\b[^>]*\bfor="([^"]+)"/g)].map((m) => m[1]));
    for (const m of text.matchAll(/<(input|select|textarea)\b[^>]*>/g)) {
      const a = attrs(m[0]);
      if (['hidden', 'submit', 'button'].includes(a.type)) continue;
      if (a['aria-label'] || a['aria-labelledby'] || (a.id && labelled.has(a.id))) continue;
      const before = text.slice(Math.max(0, m.index - 400), m.index);
      if (before.lastIndexOf('<label') > before.lastIndexOf('</label>')) continue;
      fail(name, `form control without a label: ${m[0].slice(0, 80)}`);
    }

    // Links that leave the site open in a new tab (scripts/build.js does this).
    for (const m of text.matchAll(/<a\b[^>]*>/g)) {
      const a = attrs(m[0]);
      if (a.href && leavesSite(a.href) && (a.target !== '_blank' || a.rel !== 'noopener')) fail(name, `link that leaves the site without target="_blank" rel="noopener": ${a.href}`);
      if (a.href && !leavesSite(a.href) && a.target) fail(name, `link inside the site that opens a new tab: ${a.href}`);
    }

    for (const m of text.matchAll(/\s(href|src|action)="([^"]*)"/g)) {
      const [, attr, url] = m;
      if (attr === 'action' && !url) continue;
      // Forms that post to a Pages Function: functions/api/donate.js for /api/donate.
      if (url.startsWith('/api/')) {
        if (!existsSync(join(root, 'functions', `${url.replace(/\/$/, '')}.js`))) fail(name, `posts to ${url}, but functions${url}.js doesn't exist`);
        continue;
      }
      if (/^(https?:|mailto:|tel:)/.test(url)) continue;
      if (url === '' || url === '#') {
        fail(name, `empty ${attr}`);
        continue;
      }
      const target = resolve(file, url);
      if (!existsSync(target)) {
        fail(name, `broken link ${url}`);
        continue;
      }
      const hash = url.includes('#') ? url.split('#')[1] : '';
      if (hash && target.endsWith('.html') && !idsOf(target).has(hash)) fail(name, `link to missing anchor ${url}`);
    }

    // Pages that shouldn't turn up in search say so, and name no canonical.
    if (['/404.html', '/donate/thanks/index.html', '/donate/unavailable/index.html'].includes(`/${relative(out, file)}`)) {
      if (!/<meta name="robots" content="noindex">/.test(text)) fail(name, 'wants <meta name="robots" content="noindex">');
      if (/<link rel="canonical"/.test(text)) fail(name, 'is noindex, so wants no canonical');
    }
    checkShare(name, text);
    const desc = /<meta name="description" content="([^"]*)">/.exec(text)?.[1].replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, '_') || '';
    if (desc.length > 160) fail(name, `meta description is ${desc.length} characters; keep it to 160`);

    if (season === 'off-season') {
      // Placeholders in data that site.js writes into the page count too.
      for (const m of text.matchAll(/<script type="application\/json"[^>]*>([\s\S]*?)<\/script>/g)) {
        JSON.parse(m[1], (key, v) => {
          if (typeof v === 'string') for (const p of v.match(/\[[^\]<>]{1,200}\]/g) || []) placeholders.push(`/${relative(out, file)}  ${p}`);
          return v;
        });
      }
      const visible = text.replace(/<script[\s\S]*?<\/script>/g, '');
      for (const m of visible.matchAll(/<span class="tbd">(\[[^\]]+\])<\/span>/g)) placeholders.push(`/${relative(out, file)}  ${m[1]}`);
    }
  }

  // The redirects file only points at pages that exist.
  const redirects = readFileSync(join(out, '_redirects'), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'));
  for (const line of redirects) {
    const [, to] = line.trim().split(/\s+/);
    if (!to.startsWith('/')) continue;
    const [path, anchor] = to.replace(/:splat$/, '').split('#');
    const target = resolve(join(out, 'index.html'), path);
    if (!existsSync(target)) fail('_redirects', `points at a missing page: ${line}`);
    else if (anchor && !readFileSync(target, 'utf8').includes(`id="${anchor}"`)) fail('_redirects', `points at a missing anchor: ${line}`);
  }
}

const unique = [...new Set(placeholders)];
if (unique.length) {
  const byPage = {};
  for (const p of unique) {
    const [page] = p.split('  ');
    byPage[page] = (byPage[page] || 0) + 1;
  }
  console.log(`Copy still to write: ${unique.length} placeholders`);
  for (const [page, n] of Object.entries(byPage)) console.log(`  ${page.padEnd(36)} ${n}`);
  if (process.argv.includes('--placeholders')) unique.forEach((p) => console.log(`    ${p}`));
}

if (problems.length) {
  console.error(`\n${problems.length} problem${problems.length > 1 ? 's' : ''}:`);
  [...new Set(problems)].forEach((p) => console.error(`  ${p}`));
  process.exit(1);
}
console.log(`\nAll pages pass in ${seasons.length} seasons.`);
