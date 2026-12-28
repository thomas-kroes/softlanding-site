// npm run cards: draws the pictures people see when a link to this site is
// shared (Signal, WhatsApp, X, iMessage and so on), one for each entry in
// src/content/share.json, into public/assets/share/<name>.jpg.
//
// Run it after changing share.json, a photo it uses or the camp drawing, look
// at the pictures, and commit them. The site's own build never needs it.
//
// It takes the pictures with the Chrome or Chromium on this computer, over
// Chrome's debugging pipe, so there is nothing to install. If it can't find
// yours: CHROME=/path/to/chrome npm run cards

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { share } from '../src/content.js';
import { html, raw, render } from '../src/lib/html.js';
import { campScene } from '../src/lib/camp-scene.js';
import { CARD } from '../src/lib/share.js';

const pub = fileURLToPath(new URL('../public/', import.meta.url));
const out = join(pub, 'assets/share');
const TYPES = { '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };

const CSS = `
html, body { margin: 0; background: #1C1A14; }
.share { position: relative; width: ${CARD.width}px; height: ${CARD.height}px; overflow: hidden; color: #FAF8F0; }
.share *, .share *::before { animation: none !important; }
.photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.shade { position: absolute; inset: 0; background: linear-gradient(75deg, rgba(28,20,10,.86) 0%, rgba(28,20,10,.5) 34%, rgba(28,20,10,0) 64%); }
.mark { position: absolute; left: 64px; top: 56px; width: 300px; height: auto; }
.line { position: absolute; left: 64px; bottom: 76px; width: 660px; margin: 0; font-size: 92px; line-height: 1; }
.center .shade { background: linear-gradient(to bottom, rgba(28,20,10,.1), rgba(28,20,10,.35)); }
.center .mark { left: 50%; top: 128px; width: 820px; transform: translateX(-50%); }
.center .line { left: 0; bottom: 120px; width: 100%; text-align: center; font-size: 47px; letter-spacing: -.01em; }
.split .photo { left: auto; right: 0; width: 560px; }
.split { background: #16304A; }
.split .shade { display: none; }
.split .line { width: 540px; }
.scene-card .scene { position: absolute; left: 50%; bottom: -6px; width: 900px; transform: translateX(-50%); }
.scene-card .line { top: 26px; bottom: auto; width: auto; font-size: 88px; }
.scene-card .mark { left: auto; right: 64px; top: 36px; width: 250px; }
`;

function cardPage(card) {
  const cls = card.layout === 'scene' ? 'scene-card' : card.layout || '';
  const at = card.position || '50% 50%';
  // Every lantern is lit and none carries an amount: here they are camp's
  // lights, not a count of what has come in.
  const picture = card.layout === 'scene'
    ? campScene({ count: 14, lit: 14, marks: {} })
    : html`<img class="photo" src="/assets/img/${card.photo}" alt="" style="object-position: ${at}; transform-origin: ${at}; scale: ${card.zoom || 1}"><div class="shade"></div>`;
  return render(html`<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><link rel="stylesheet" href="/assets/css/site.css"><style>${raw(CSS)}</style></head>
<body><div class="share ${cls}">${picture}<img class="mark" src="/assets/img/logo-cream.png" alt=""><p class="disp line">${card.line}</p></div></body></html>`);
}

const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const card = path.startsWith('/card/') && share[path.slice(6)];
  if (card) return res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(cardPage(card));
  const file = join(pub, path);
  if (!file.startsWith(pub) || !TYPES[extname(file)] || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(file)] }).end(readFileSync(file));
});

const chrome = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/opt/pw-browsers/chromium',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
].find((p) => p && existsSync(p));
if (!chrome) {
  console.error('No Chrome found. Set CHROME to its path and run this again.');
  process.exit(1);
}

await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const base = `http://127.0.0.1:${server.address().port}`;
const profile = mkdtempSync(join(tmpdir(), 'csl-cards-'));
const args = ['--headless', '--remote-debugging-pipe', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${profile}`];
// Chrome refuses its sandbox to root, which is who containers run as.
if (process.getuid?.() === 0) args.push('--no-sandbox');
const browser = spawn(chrome, args, { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });

// Chrome's pipe: JSON messages, each ending in a zero byte.
const waiting = new Map();
let buffer = '';
let last = 0;
browser.stdio[4].setEncoding('utf8').on('data', (chunk) => {
  const parts = (buffer + chunk).split('\0');
  buffer = parts.pop();
  for (const part of parts) {
    const { id, result, error } = JSON.parse(part);
    const call = waiting.get(id);
    if (!call) continue;
    waiting.delete(id);
    if (error) call.reject(new Error(error.message));
    else call.resolve(result);
  }
});
const closed = new Promise((done) => browser.on('close', done));
closed.then(() => waiting.forEach((call) => call.reject(new Error('Chrome closed early'))));
const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
  waiting.set(++last, { resolve, reject });
  browser.stdio[3].write(`${JSON.stringify({ id: last, method, params, sessionId })}\0`);
});

try {
  mkdirSync(out, { recursive: true });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Emulation.setDeviceMetricsOverride', { ...CARD, deviceScaleFactor: 1, mobile: false }, sessionId);
  for (const name of Object.keys(share)) {
    await send('Page.navigate', { url: `${base}/card/${name}` }, sessionId);
    const { result } = await send('Runtime.evaluate', {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        while (document.readyState !== 'complete' || !location.pathname.endsWith('/${name}')) await new Promise((r) => setTimeout(r, 20));
        await document.fonts.ready;
        return [...document.images].every((i) => i.naturalWidth > 0);
      })()`
    }, sessionId);
    if (result.value !== true) throw new Error(`${name}: a picture on the card didn't load`);
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 84 }, sessionId);
    const jpg = Buffer.from(data, 'base64');
    writeFileSync(join(out, `${name}.jpg`), jpg);
    console.log(`public/assets/share/${name}.jpg  ${Math.round(jpg.length / 1024)} KB`);
  }
  await send('Browser.close').catch(() => {});
  await closed;
} finally {
  browser.kill();
  await closed;
  server.close();
  // Chrome's helpers can still be writing here for a moment after it closes.
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  } catch {
    console.warn(`Left a temporary folder behind: ${profile}`);
  }
}
