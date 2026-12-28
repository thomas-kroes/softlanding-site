// GET /api/raised on Cloudflare Pages. The work is in src/lib/raised.js; this
// file only wires in the content, the STRIPE_SECRET_KEY secret and the cache.

import { donate, site } from '../../src/generated/function-content.js';
import { handleRaised } from '../../src/lib/raised.js';

export function onRequestGet({ request, env }) {
  return handleRaised(request, env, { donate, site, cache: globalThis.caches?.default });
}
