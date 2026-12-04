# campsoftlanding.co

The public website of Camp Soft Landing: the Full Circle Teahouse, open 24 hours, and
Palenque Norte, a visionary lecture series on playa since 2002.

It replaces the Squarespace site. Campers sign in to a separate app, the member portal
(the `CSL-sign-up` repository), which this site only links to.

- **Zero dependencies.** Node 20 or newer, nothing to install.
- **Static.** Every page is plain HTML, built once and served from Cloudflare Pages.
- **Works without JavaScript.** Scripts only add the theme switch, program filters,
  talk details and the donation form's live summary.
- **Self-contained.** Fonts and photos are served from this site; nothing loads from
  another domain, so the security policy can forbid it.

## Run it

```sh
npm run dev      # http://localhost:8788, rebuilds when you save
npm run build    # writes the site to dist/
npm run check    # builds every season and checks every page (run before you commit)
npm run placeholders   # the same, and lists every bit of copy still to write
npm run links    # checks that every outside link still works (once a year: YEARLY.md)
```

Preview another season with `SEASON=burn-is-near npm run dev`.

## Where things live

```
src/content/        everything you'd edit for a new year, as JSON
  site.json         season, dates, addresses, links, form endpoints
  program-2026.json the Palenque Norte program, one row per talk
  donate.json       amounts, funds, wishlist, this year's focus
  story.json        numbers, promises, and the history: six chapters of dated highlights,
                    each with its full story behind a disclosure, and the sources
  guide.json        the Guide's hub: its sections and their pages, "start where you are",
                    what "Right now" says in each season, and the search's other words
  guide/            one file per Guide page (see "The Guide" below)
  dispatches/       past newsletters, one file per issue, for the archive
src/pages/          one module per page; each exports `pages`
src/layout.js       <head>, header, season bar, footer
src/parts.js        small shared pieces: email forms, chips, icons
src/pn.js           program grid, talk dialog, featured voices
src/program.js      program data → items and the .ics calendar
src/lib/html.js     the html`` template tag (escapes everything by default)
src/lib/img.js      responsive <img> with real width and height
public/             copied as is: CSS, JS, fonts, photos, favicon
scripts/            build, dev server, checks
```

## The season

`site.json` → `season` changes what the site leads with:

| Season | When | What changes |
|---|---|---|
| `off-season` | after the burn until applications open | Palenque Norte explains itself and shows last year's voices; Camp with us asks for an email |
| `applications-open` | while new campers can apply | "Apply" buttons go to the member portal; deadlines show |
| `burn-is-near` | about a month before the burn | Home and Palenque Norte show the full program with filters and talk details |

Change it, commit, and the site redeploys.

## The Guide

`/guide/` explains how camp works, from joining to strike, in 26 pages grouped into six
sections. The Guide explains; the member app is where campers act (apply, choose shifts, pay
dues), and Guide pages link into it. Past newsletters live at `/guide/dispatches/`.

The hub has a search box that looks through the whole site: every Guide page, the other
pages and the newsletter archive. The build writes `/search.json` from the pages it has just
built (`src/lib/search.js`), so a new page, or a blog one day, is searchable without
registering it. Each page is cut at its `h2`s, and the box fetches the file the first time
someone uses it. Guide and site pages come first; old newsletters have their own group below,
because what they say may no longer hold. A result names the sections that matched and links
straight to them.

Search forgives typos ("watr" finds water) by matching against the words the site uses.
People also type words the site doesn't use ("bathroom", "dog", "fee"): `guide.json` →
`search.also` maps such a word to the site's own (`"dog": ["pet"]`). When someone tells you
they searched and found nothing, add their word there. To keep something out of search, such
as a list of other pages or a note repeated on every page, mark its element `data-search-skip`
(on `<main>`, the whole page).

A section in `guide.json` can also list `also`: links (`title`, `summary`, `to`) to a part of
a page that belongs under that section too. "Help and contact" uses it for "Raise a concern"
and "In an emergency"; those links also sit at the foot of the Guide menu on every page.

On phones a Guide page has an "On this page" bar under the header, which names the section
you're reading and opens the list of sections. On wide screens the same list is beside the page.

Each page is `src/content/guide/<slug>.json`:

```json
{
  "slug": "dues", "title": "Dues, and what they pay for", "nav": "Dues",
  "summary": "One sentence for the hub, search and the meta description.",
  "lede": "The opening sentence or two.",
  "for": "everyone | new | camper | lead",
  "checked": "December 2026",
  "blocks": [{ "type": "h2", "text": "How much" }, { "type": "dues" }, { "type": "p", "text": "…" }],
  "related": ["shifts", "the-camp-year"]
}
```

Blocks: `h2` (builds "On this page"; optional `id`), `h3`, `p`, `list`, `steps`, `facts`
(`rows` of label and value), `table` (`head`, `rows`), `note` (`tone`: `info` or
`important`), `yearly` (a "Set each year" note), `action` (a button: `text`, `href`, `note`),
`faq` (`items` of question and answer), `dues` (the tiers from `site.json`), and `links`
(cards for a few outside resources: `items` of `title`, `to` and `text`). Point to lists other
people keep, such as packing lists, rather than copying them here.

Text is escaped, and may use:
- `**bold**`
- `[words](target)`, where the target is a site path (`/guide/dues/`, `#an-h2-id`), `members` or
  `members:<screen>` for the member app, `mail:info` or `mail:care`, or a public `https://` page
- tokens from `site.json`: `{campYear}`, `{dues.deadline}`, `{dues.min}` and `{dues.max}` (the
  lowest and highest tier), `{campLeads}` (camp leadership's playa names, the way to the
  Community Care Team on the playa), `{email.info}`, `{email.care}`, and `{email.<key>}` for any
  role address added to `site.json` → `email`

Any other `[square brackets]` are placeholders.

To add a page, write its file and add its slug to a section in `guide.json`. The build stops
if the two disagree, or if a page links to something that doesn't exist. When you check a
page against this year's facts, update its `checked`; every page shows it, with an address
for corrections.

To add a newsletter to the archive, add `src/content/dispatches/<year>-<slug>.json` with
`year`, `slug`, `date` (YYYY-MM-DD), `title`, `summary`, `blocks` and, for issues from the
old site, `old` (its old address, which then redirects here). Names of people become their
roles, and personal emails and phones come out.

## A new year

1. Add `src/content/program-2027.json` (copy the 2026 file; one row per talk:
   `[time, title, who, kind]`), then register it in `src/content.js` and set
   `programYear` in `site.json`. The 2026 page and calendar stay online as an archive.
2. Update `campYear`, `address` (after placement), `dues`, the application and
   speaker-call dates, and the donation focus.
3. Go through [`YEARLY.md`](YEARLY.md): every fact that changes from year to year,
   where it lives (here, in the Guide or in the member app) and what is still to fix.
4. Check each Guide page, update its `checked`, and set "Right now" in `guide.json`. Search
   the Guide for last year ("2026") and update each detail given for that year.
5. `npm run links`: fix or remove any broken link, update moved ones, and open the ones it
   can't check in a browser.
6. `npm run check`.

## Copy still to write

Anything in square brackets, such as `[DATE]` or `[Two lines on the early years.]`, is a
placeholder. It renders highlighted so nobody mistakes it for finished copy, and
`npm run placeholders` lists every one. About 190 are left. Most are in the Guide: dates for
the coming year, role addresses that don't exist yet, and details leadership hasn't settled
(YEARLY.md lists those questions). The rest are dates, figures, and history that needs the
people who were there.

Facts about real people (bios, quotes, photos) stay placeholders until the person has said
yes. The 2026 program's bios and photos come from the official Palenque Norte site, where
the speakers published them. The history comes from the camp's own written history, with
its sources listed at the end of the page.

## Not connected yet

These render and explain themselves politely, but go nowhere until an endpoint is set in
`site.json` → `forms`:

| Form | Key |
|---|---|
| The newsletter ("Dusty dispatches", in the footer) | `newsletter` |
| "Apply to speak" | `speak` |
| Donation checkout | `donate` |

The newsletter is the only email sign-up. Everything that used to be a separate "tell me
when" form (the program, the speaker call, applications, meet-ups) links to it instead.

Setting one also allows its host in the security policy automatically (`_headers` is
generated from `site.json`).

## Deploy: Cloudflare Pages

The Pages project `softlanding-site` in the camp's Cloudflare account builds every push.
`main` goes live at <https://softlanding-site.pages.dev>; any other branch gets its own
preview address. It is a Pages project, not a Worker: in the dashboard it is under
Workers & Pages, created through the "Pages" option.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` |
| Production branch | `main` |

`dist/_headers` (security headers, caching) and `dist/_redirects` (every old Squarespace
address) are generated by `src/pages/_platform.js`.

### Domains

- `campsoftlanding.co` → this site. Point it here only when the site is ready to replace
  Squarespace; until then, use <https://softlanding-site.pages.dev>.
- The member portal → `site.json` → `membersUrl`. It is the portal's current address for
  now; change it to `https://members.campsoftlanding.co/` once that domain points at the
  portal. The old camper-only Squarespace pages (dues, add-ons, arrival, resources)
  redirect there.

## Photos

Photos in `public/assets/img` are the ones used in the design rounds, pre-sized to 800 and
1600 pixels wide. Before launch, check with the camp that each one is
fine to publish and whether it needs a credit.

Speakers' faces (`pn-*-200.jpg` and `pn-*-400.jpg`) are square crops of the photos on the
official Palenque Norte program site, palenquenorte.vercel.app, where the 2026 program
also comes from.

## What it deliberately doesn't do

- No tracking, analytics or cookies. (The theme choice is kept in the visitor's browser.)
- No CMS. Content is JSON in this repository; editing it on GitHub is enough.
- No accounts, payments or personal data. Those live in the member portal and with the
  payment provider.
