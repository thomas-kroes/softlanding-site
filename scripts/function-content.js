// Writes src/generated/function-content.js: the JSON a Pages Function needs, as
// plain JavaScript. Cloudflare bundles functions/ with an older tool that can't
// read `import … with { type: 'json' }`, and Node can't import JSON without it,
// so the functions import this file instead. The build runs it, and Cloudflare
// bundles the functions after the build.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const NAMES = ['donate', 'legal', 'site'];

export function writeFunctionContent() {
  const lines = NAMES.map((name) => {
    const data = JSON.parse(readFileSync(join(root, `src/content/${name}.json`), 'utf8'));
    return `export const ${name} = ${JSON.stringify(data)};\n`;
  });
  mkdirSync(join(root, 'src/generated'), { recursive: true });
  writeFileSync(join(root, 'src/generated/function-content.js'), `// Written by scripts/function-content.js. Don't edit.\n${lines.join('')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) writeFunctionContent();
