// POST /api/speak on Cloudflare Pages. The work is in src/lib/speak-proposal.js;
// the secret is PROGRAM_INTAKE_KEY (GO-LIVE.md, "Speaker proposals").

import { site } from '../../src/generated/function-content.js';
import { handleProposal } from '../../src/lib/speak-proposal.js';

export function onRequestPost({ request, env }) {
  return handleProposal(request, env, { site });
}

// Someone opening the address directly gets the form.
export function onRequestGet({ request }) {
  return Response.redirect(new URL('/palenque-norte/speak/', request.url).href, 303);
}
