// Local preview: builds the site, serves dist/ and rebuilds when src/ or public/ change.
//   npm run dev            http://localhost:8788
//   PORT=3000 npm run dev

import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, watch } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from './build.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.env.OUT_DIR || join(root, 'dist');
const port = Number(process.env.PORT || 8788);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.ics': 'text/calendar; charset=utf-8', '.xml': 'application/xml'
};

await build();

let timer;
for (const dir of ['src', 'public']) {
  watch(join(root, dir), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((err) => console.error(err.message)), 120);
  });
}

// The Pages Functions under functions/, run here the way Cloudflare runs them.
// For a real checkout against a Stripe sandbox:
//   STRIPE_SECRET_KEY=sk_test_… npm run dev
const FUNCTIONS = {
  '/api/donate': join(root, 'functions/api/donate.js'),
  '/api/raised': join(root, 'functions/api/raised.js'),
  '/api/newsletter': join(root, 'functions/api/newsletter.js'),
  '/api/speak': join(root, 'functions/api/speak.js')
};
const ENV = ['STRIPE_SECRET_KEY', 'MAILCHIMP_API_KEY', 'MAILCHIMP_LIST_ID', 'PROGRAM_INTAKE_KEY'];

async function runFunction(file, req, res) {
  const mod = await import(pathToFileURL(file).href);
  const handler = mod[`onRequest${req.method[0]}${req.method.slice(1).toLowerCase()}`] || mod.onRequest;
  if (!handler) {
    res.writeHead(405).end();
    return;
  }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
  const body = ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks);
  const request = new Request(`http://${req.headers.host}${req.url}`, { method: req.method, headers, body });
  const response = await handler({ request, env: Object.fromEntries(ENV.map((k) => [k, process.env[k]])) });
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
}

createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const fn = FUNCTIONS[url.pathname.replace(/\/$/, '')];
  if (fn) {
    runFunction(fn, req, res).catch((err) => {
      console.error(err);
      res.writeHead(500).end();
    });
    return;
  }
  let path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(dist, path);
  if (!file.startsWith(dist)) {
    res.writeHead(400).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) {
      res.writeHead(301, { Location: `${path}/${url.search}` }).end();
      return;
    }
    file = join(file, 'index.html');
  }
  if (!existsSync(file)) {
    res.writeHead(404, { 'Content-Type': TYPES['.html'] }).end(readFileSync(join(dist, '404.html')));
    return;
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  res.end(readFileSync(file));
}).listen(port, () => console.log(`Serving http://localhost:${port}`));
