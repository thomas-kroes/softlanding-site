// Responsive images from public/assets/img. Each photo is stored as
// <name>-800.jpg and, when the original was big enough, <name>-1600.jpg.
// Speakers' faces are small squares, stored as <name>-200.jpg and <name>-400.jpg.
// The real pixel sizes are read from the files, so width and height are always right.

import { existsSync, readFileSync } from 'node:fs';
import { html, raw } from './html.js';

const DIR = new URL('../../public/assets/img/', import.meta.url);
const cache = new Map();

export function dimensions(file) {
  if (cache.has(file)) return cache.get(file);
  const buf = readFileSync(new URL(file, DIR));
  let size;
  if (buf.readUInt32BE(0) === 0x89504e47) {
    size = { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  } else if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) throw new Error(`${file}: not a JPEG marker at ${i}`);
      const marker = buf[i + 1];
      const length = buf.readUInt16BE(i + 2);
      const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isFrame) {
        size = { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
        break;
      }
      i += 2 + length;
    }
  }
  if (!size) throw new Error(`${file}: could not read its size`);
  cache.set(file, size);
  return size;
}

export function largestImage(name) {
  const files = [1600, 800, 400, 200].map((w) => `${name}-${w}.jpg`).filter((f) => existsSync(new URL(f, DIR)));
  if (!files.length) throw new Error(`No image called "${name}" in public/assets/img`);
  return files[0];
}

// picture('tea-pour', 'Hands pouring tea', { sizes: '(min-width: 900px) 50vw, 100vw', eager: true })
export function picture(name, alt, { sizes = '100vw', eager = false, cls = '' } = {}) {
  const files = [200, 400, 800, 1600].map((w) => `${name}-${w}.jpg`).filter((f) => existsSync(new URL(f, DIR)));
  if (!files.length) throw new Error(`No image called "${name}" in public/assets/img`);
  const variants = files.map((file) => ({ file, ...dimensions(file) }));
  const small = variants[0];
  const large = variants[variants.length - 1];
  const srcset = variants.map((v) => `/assets/img/${v.file} ${v.width}w`).join(', ');
  const loading = eager ? raw(' fetchpriority="high"') : raw(' loading="lazy" decoding="async"');
  return html`<img src="/assets/img/${small.file}" srcset="${srcset}" sizes="${sizes}" width="${large.width}" height="${large.height}" alt="${alt}"${cls ? html` class="${cls}"` : ''}${loading}>`;
}
