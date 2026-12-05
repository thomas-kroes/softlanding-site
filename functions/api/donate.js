// POST /api/donate on Cloudflare Pages. The work is in src/lib/donate-checkout.js;
// this file only wires in the content and the STRIPE_SECRET_KEY secret.
// Cloudflare finds this file because functions/ sits at the repository root,
// beside (not inside) the dist/ build output. public/_routes.json keeps every
// other address static.

import donate from '../../src/content/donate.json' with { type: 'json' };
import legal from '../../src/content/legal.json' with { type: 'json' };
import site from '../../src/content/site.json' with { type: 'json' };
import { handleDonation } from '../../src/lib/donate-checkout.js';

export function onRequestPost({ request, env }) {
  return handleDonation(request, env, { donate, legal, site });
}

// Someone opening the address directly gets the donate page.
export function onRequestGet({ request }) {
  return Response.redirect(new URL('/donate/', request.url).href, 303);
}
