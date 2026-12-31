# campsoftlanding.co

Static public website for Camp Soft Landing. See [`README.md`](README.md) for how it runs,
deploys and where content lives.

Run `npm run check` before calling anything done. It builds all three seasons and fails on
broken links, missing alt text, duplicate ids, heading jumps, unlabelled form controls,
inline styles or scripts, and anything loaded from another domain.

Facts that change from year to year (dates, dues, deadlines, addresses, what the member app
is set to) are tracked in [`YEARLY.md`](YEARLY.md). When you change one, or learn that one
has changed, update its row there in the same commit.

The camper Guide (`/guide/`) is JSON in `src/content/guide/`, one file per page, with the
hub in `src/content/guide.json`; the README's "The Guide" section has the format. Leadership's
settled policy (dues, deadlines, premium shifts, strike, joining, raising a concern) is in
YEARLY.md, and Guide pages must agree with it.

## Guardrails

1. **No dependencies.** Node built-ins only. No npm packages, no CDN, no web fonts from
   elsewhere.
2. **No inline styles, scripts or event handlers.** The security policy forbids them. Put
   styles in `public/assets/css/site.css` (a Guide drawing's in `drawings.css`, which loads only
   on pages with a `gd` drawing) and behaviour in `public/assets/js/site.js`.
   Data for scripts goes in `<script type="application/json">`.
3. **Everything works without JavaScript.** Scripts enhance; they never carry content.
4. **Escape by default.** Build markup with the `html` tag from `src/lib/html.js`. Reach for
   `raw()` only for markup you wrote yourself.
5. **Content in JSON, not in templates**, for anything that changes year to year.
6. **Design tokens only.** Colours come from the custom properties at the top of
   `site.css`, which define both the dark (default) and light themes.
7. **Placeholders in square brackets.** Never invent dates, figures, quotes or facts about
   real people; write `[DATE]` or `[What this needs]` and let the camp fill it in.
8. **Role addresses only**: info@campsoftlanding.co and care@campsoftlanding.co. No
   personal emails, phone numbers, or the playa names of leads.
9. **Images** go in `public/assets/img` as `<name>-800.jpg` and `<name>-1600.jpg` (speakers'
   square faces as `<name>-200.jpg` and `<name>-400.jpg`) and are placed with `picture()`
   from `src/lib/img.js`, which sets width, height and srcset. Add `.avif` copies, and replace
   them when a photo changes (README, "Photos").
10. Use they/them for people unless their pronouns are known.
11. **Links that leave the site open in a new tab**, the member portal included. The build
    adds this by itself (`src/lib/outside.js`); never write `target` by hand.

## How to work here

Give easy, well-specified fixes (copy, CSS, a single-file change, a test to add) to a
lower-cost model as a subagent, with a brief that names the files, the guardrails above
and what done looks like; run independent ones in parallel. Keep for yourself whatever
needs judgement: policy wording, payments, security, anything that changes what the camp
has decided. Check a subagent's work (run `npm run check`, look at the page) before
committing it.
