// POST /api/donate on Cloudflare Pages. The work is in src/lib/donate-checkout.js;
// this file only wires in the content and the STRIPE_SECRET_KEY secret.
// Cloudflare finds this file because functions/ sits at the repository root,
// beside (not inside) the dist/ build output. public/_routes.json keeps every
// other address static.

// The content comes from a file the build writes (scripts/function-content.js).
import { donate, legal, site } from '../../src/generated/function-content.js';
import { handleDonation } from '../../src/lib/donate-checkout.js';

export function onRequestPost({ request, env }) {
  return handleDonation(request, env, { donate, legal, site });
}

// Someone opening the address directly gets the donate page.
export function onRequestGet({ request }) {
  return Response.redirect(new URL('/donate/', request.url).href, 303);
}
