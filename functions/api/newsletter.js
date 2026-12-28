// POST /api/newsletter on Cloudflare Pages. The work is in
// src/lib/newsletter-signup.js; the secrets are MAILCHIMP_API_KEY and
// MAILCHIMP_LIST_ID (GO-LIVE.md, "Newsletter (Mailchimp)").

import { handleNewsletter } from '../../src/lib/newsletter-signup.js';

export function onRequestPost({ request, env }) {
  return handleNewsletter(request, env);
}

// Someone opening the address directly gets the sign-up form.
export function onRequestGet({ request }) {
  return Response.redirect(new URL('/newsletter/', request.url).href, 303);
}
