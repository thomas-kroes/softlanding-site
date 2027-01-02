# campsoftlanding.co

The public website of Camp Soft Landing: the Full Circle Teahouse, open 24 hours, and
Palenque Norte, a visionary lecture series on playa since 2002.

It replaces the Squarespace site. Campers sign in to a separate app, the member portal
(the `CSL-sign-up` repository), which this site only links to.

- **Zero dependencies.** Node 20 or newer, nothing to install.
- **Static.** Every page is plain HTML, built once and served from Cloudflare Pages. The
  server code is three functions: `POST /api/donate`, which hands donors to Stripe (see
  [Donations](#donations-stripe)), `GET /api/raised`, which says how much has come in (see
  [The donation total](#the-donation-total)), and `POST /api/newsletter`, which signs people up with
  Mailchimp (see [The newsletter form](#the-newsletter-form)).
- **Works without JavaScript.** Scripts only add the theme switch, program filters,
  talk details and the donation form's live summary.
- **Self-contained.** Fonts and photos are served from this site; nothing loads from
  another domain, so the security policy can forbid it.

## Run it

```sh
npm run dev      # http://localhost:8788, rebuilds when you save
npm run build    # writes the site to dist/
npm run check    # tests both functions, builds every season and checks every page (run before you commit)
npm test         # only the function tests
npm run placeholders   # the same, and lists every bit of copy still to write
npm run cards    # redraws the pictures shared links show (see "Shared links"), and the emails' pictures
npm run links    # checks that every outside link still works (once a year: YEARLY.md)
```

Preview another season with `SEASON=burn-is-near npm run dev`.

## Where things live

```
src/content/        everything you'd edit for a new year, as JSON
  site.json         season, dates, addresses, links, form endpoints
  program-2026.json the Palenque Norte program, one row per talk
  donate.json       amounts, and what this round is for (goals)
  teahouse.json     the Teahouse page's copy that is still to write
  camp.json         the Camp with us page's copy that is still to write
  story.json        numbers, promises, and the history: six chapters of dated highlights,
                    each with its full story behind a disclosure, and the sources
  guide.json        the Guide's hub: its sections and their pages, "start where you are",
                    what "Right now" says in each season, and the search's other words
  guide/            one file per Guide page (see "The Guide" below)
  legal.json        /legal/: registered details, the tax statement, links to the policies
  policies/         the privacy policy, membership terms, refunds and health data notice,
                    one file per policy (see "Policies" below)
  dispatches/       past newsletters, one file per issue, for the archive
  share.json        the picture a shared link shows, one entry per card
src/pages/          one module per page; each exports `pages`
src/layout.js       <head>, header, season bar, footer
src/lib/skyline.js  the drawing of camp on top of the footer
src/lib/leaf-border.js    the leaf border from camp's painted sign (see "The leaf border")
src/lib/camp-scene.js     the drawing of camp on the donate page
src/lib/guide-drawings.js the drawings on Guide pages, in the same world as the camp scene
src/lib/drawings/cast.js   the campers in those drawings: characters to reuse, never named
src/parts.js        small shared pieces: email forms, fact lists, icons
src/pn.js           program grid, talk dialog, featured voices
src/program.js      program data → items and the .ics calendar
src/lib/html.js     the html`` template tag (escapes everything by default)
src/lib/tbd.js      leaves a part of a page out while its copy is a placeholder
src/lib/img.js      responsive <img> with real width and height
src/lib/share.js    the tags that link previews read
src/lib/giving.js   donation rules shared by the page and the function: fee, amounts, disclosure
src/lib/donate-checkout.js   what POST /api/donate does (Stripe Checkout)
src/lib/raised.js   what GET /api/raised does (the donation total)
src/lib/newsletter-signup.js what POST /api/newsletter does (Mailchimp)
functions/          Cloudflare Pages Functions: api/donate.js, api/raised.js, api/newsletter.js
src/lib/minify.js   strips comments and spaces from the CSS and JS visitors get
public/             fonts, photos, favicon and _routes.json, copied as is; the CSS and JS.
                    drawings.css (the Guide's drawings) loads only on pages with one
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
sections. The Guide explains; the member portal is where campers act (apply, choose shifts, pay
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

A section in `guide.json` can also list `also`: links (`title`, `hint`, `summary`, `to`) to a part of
a page that belongs under that section too. "Help and contact" uses it for "Raise a concern"
and "In an emergency"; those links also sit at the foot of the Guide menu on every page.

On phones a Guide page has an "On this page" bar under the header, which names the section
you're reading and opens the list of sections. On wide screens the same list is beside the page.

Each page is `src/content/guide/<slug>.json`:

```json
{
  "slug": "dues", "title": "Dues, and what they pay for", "nav": "Dues",
  "hint": "A few words for the hub's list on a phone.",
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
(cards for a few outside resources: `items` of `title`, `to` and `text`), and `drawing`
(`name`: a drawing in `src/lib/guide-drawings.js`, such as `bike`; as the first block it moves into
the page's head). Point to lists other people keep, such as packing lists, rather than copying
them here.

Camp words (MOOP, playa, SAP, pod, strike and so on) are listed once, in `guide.json` → `words`.
The build gives each one a small pop-up the first time it appears in a page's running text, so
pages don't define them again. Add a word there, not in a sentence.

Text is escaped, and may use:
- `**bold**`
- `[words](target)`, where the target is a site path (`/guide/dues/`, `#an-h2-id`), `members` or
  `members:<screen>` for the member portal, `mail:info` or `mail:care`, or a public `https://` page
- tokens from `site.json`: `{campYear}`, `{dues.deadline}`, `{dues.min}` and `{dues.max}` (the
  lowest and highest tier), `{email.info}`, `{email.care}`, and `{email.<key>}` for any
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
   speaker-call dates, and the donation goals.
3. Go through [`YEARLY.md`](YEARLY.md): every fact that changes from year to year,
   where it lives (here, in the Guide or in the member portal) and what is still to fix.
4. Check each Guide page, update its `checked`, and set "Right now" in `guide.json`. Search
   the Guide for last year ("2026") and update each detail given for that year.
5. `npm run links`: fix or remove any broken link, update moved ones, and open the ones it
   can't check in a browser.
6. `npm run check`.

## Policies

`/privacy/`, `/terms/`, `/refunds/` and `/health-data/` are JSON in `src/content/policies/`,
one file per policy, written in the Guide's block and text format, and rendered by
`src/pages/policies.js`. Each has `order` (its place in the lists of policies), `slug`,
`path`, `short` (its label in the footer), `title`, `description`, `lede`, `version`,
`effective` and `blocks`.
Every `h2` needs a fixed `id`: the member portal links to sections such as `/terms/#directory`
and `/refunds/#how-to-ask`, so rename headings freely but never change an id. The sitemap
picks up a new policy file by itself; add it to `legal.json` → `policies` too, which is where
people find them all. The footer shows only Privacy, Health data and Legal, to stay small: the
first two have to be linked from every page ([`POLICY-REVIEW.md`](POLICY-REVIEW.md)).

When a policy changes, raise its `version`, set `effective`, and tell members (each policy
says how). [`POLICY-REVIEW.md`](POLICY-REVIEW.md) lists every placeholder in them, the
December 2026 review and its drafting choices, and what the member portal must do for each
statement to stay true. Read it before changing what a policy says the software does.

## Copy still to write

Anything in square brackets, such as `[DATE]` or `[Two lines on the early years.]`, is a
placeholder. It renders highlighted so nobody mistakes it for finished copy, and
`npm run placeholders` lists every one. About 160 are left. Most are in the Guide: dates for
the coming year, role addresses that don't exist yet, and details leadership hasn't settled
(YEARLY.md lists those questions). The rest are dates, figures, and history that needs the
people who were there.

A placeholder inside a sentence shows on the page. A heading, card, figure or section that
would be nothing but placeholders is left out, or shown in a words-only form, and comes back
by itself on the next build once the JSON is filled in (`src/lib/tbd.js`). That covers the
donate page's amounts, totals, shares, progress and thank-you names, the Teahouse's "Good to know" and fourth tea, the speaker call's dates,
length and guide, and the Camp with us quote. `npm run placeholders` still lists them.

Facts about real people (bios, quotes, photos) stay placeholders until the person has said
yes. The 2026 program's bios and photos come from the official Palenque Norte site, where
the speakers published them. The history comes from the camp's own written history, with
its sources listed at the end of the page.

## The newsletter form

The Soft Landing Newsletter is the only email list. Its sign-up form is in the footer of every
page and on `/newsletter/` (`src/pages/newsletter.js`), beside the latest three issues; pages with
a form of their own pass `news: false` to `page()` and the footer leaves its form out. The season
bar links to `/newsletter/`. Everything that used to be a separate "tell me when" form (the program, the speaker call, applications, meet-ups) links to
it instead. It is a plain form that posts the address to `site.json` → `forms.newsletter`
(`/api/newsletter`), so it works without JavaScript.

`functions/api/newsletter.js` (logic in `src/lib/newsletter-signup.js`) adds the address to
the Mailchimp audience as `pending`: Mailchimp sends a confirmation email, and nobody is
subscribed until they click it. It sends the address and nothing else, and needs two secrets,
`MAILCHIMP_API_KEY` and `MAILCHIMP_LIST_ID` ([`GO-LIVE.md`](GO-LIVE.md), "Newsletter
(Mailchimp)"). Visitors land on `/newsletter/check-your-email/` (also when already on the
list, so the form can't be used to find that out), `/newsletter/check-address/` (not an email
address) or `/newsletter/unavailable/` (secrets not set, or Mailchimp failed). Logs hold
neither the address nor the key. `npm run dev` runs it too, with the two variables set in
your shell; without them you get the "unavailable" page.

## Not connected yet

**Speaker proposals.** `/palenque-norte/speak/` (`src/pages/speak.js`) is the form to propose
a session for Palenque Norte. Anybody can use it, without an account. Its lengths and days come
from `site.json` → `speakerCall`. `forms.speak` is empty, so the form is switched off, nothing
links to it, and "Apply to speak" on the Palenque Norte page still opens an email.

When `forms.speak` is `/api/speak`, the form posts to `functions/api/speak.js` (logic in
`src/lib/speak-proposal.js`), which hands the proposal to the member portal
(`site.json` → `membersUrl`, `POST /api/program/proposal`) with the shared secret
`PROGRAM_INTAKE_KEY` ([`GO-LIVE.md`](GO-LIVE.md), "Speaker proposals"). This site keeps no
copy and logs nothing about the person. The program crew reads proposals in the portal.
Visitors land on one of five pages under `/palenque-norte/speak/`: `sent/`,
`sent-without-picture/` (the photo was too large or not a JPEG or PNG; `site.js` makes a
phone's photo smaller first, so this is mostly for people without JavaScript), `check/`
(something was missing), `closed/` (the crew closed proposals in the portal) and
`unavailable/` (no secret, or the portal didn't answer).

`forms.donate` is set to `/api/donate`, this site's own function (next section). Emptying it
puts the donate form back to opening an email with the gift filled in.

Setting a form to another site's address also allows its host in the security policy
automatically (`_headers` is generated from `site.json`).

## Donations (Stripe)

The donate form posts to `/api/donate`, a Cloudflare Pages Function
(`functions/api/donate.js`, with the logic in `src/lib/donate-checkout.js`). It checks the
gift against `donate.json` (ladder or a typed amount from `limits.min` to `limits.max`,
a name of 80 characters at most), checks the request came from this site, then
asks Stripe for a hosted Checkout page and redirects the donor there (303). Nothing loads
from Stripe on our pages; the donor leaves for `checkout.stripe.com` and comes back to
`/donate/thanks/` (paid) or `/donate/` (cancelled). If the key isn't set, the gift doesn't
check out, or Stripe fails or takes longer than 10 seconds, the donor lands on
`/donate/unavailable/`, which says nothing was charged. The donate form works without
JavaScript; with it, the page shows the total and a random nonce stops a double press from
making two checkouts.

- **One-time** gifts are `mode=payment` with a "Donate" button on Stripe's page; **monthly**
  gifts are `mode=subscription` with a monthly price made on the fly. No products or prices
  need setting up in Stripe.
- **One fund.** Donors don't pick a goal. The page shows what each goal in `donate.json` →
  `goals` needs, and camp sets the priorities. Fill in `goals.raised` and a lantern
  lights up for every full $1,000 of the total. The camp drawing and its
  lanterns are in `src/lib/camp-scene.js`.
- **Covering the fee** adds a second line, worked out so the camp receives the whole gift at
  2.9% + 30¢ (`donate.json` → `fee`; `$50` becomes `$51.81`).
- **Payment methods:** card only (which includes Apple Pay and Google Pay), through
  `allowed_payment_method_types`. Link is hidden with `wallet_options`: it brought Klarna, a
  bank option and a required phone number with it. Bank debit (ACH) is off for donations.
- **What Stripe asks the donor for:** email and card. No phone; an address only if Stripe
  needs one for a card (`billing_address_collection=auto`).
- **Metadata** on the session and on the payment or subscription: `gift_cents`,
  `fee_cents`, `cover_fee`, `thank_by_name`, `thank_name`. Filter by them in the Dashboard;
  that's where to find who asked to be thanked by name.
- **The disclosure** (not deductible as charitable contributions, the legal name, purpose
  and contact) sits under the button and above Stripe's Pay button
  (`custom_text.submit`). Its wording comes from `legal.json`, the purpose from
  `donate.json` → `disclosure.purpose`. On Stripe's page any `[placeholder]` is left out.
- **The API version** is pinned in one place, `STRIPE_VERSION` in
  `src/lib/donate-checkout.js` (`2026-11-18.endive`). `payment_method_types` no longer
  exists from `2026-09-30.endive`; don't add it back.
- **Logs** say only what went wrong (`refused: amount`, `stripe-error: 400 …`), never the
  key, the amount or anything about the donor.

### Set the key

The function reads one secret, `STRIPE_SECRET_KEY`. Sandbox and live differ only by its value.

1. In Stripe, make a **restricted key** (Developers → API keys → Create restricted key) with
   **Checkout Sessions: Write**, and for the donation total **Charges: Read** and
   **Invoices: Read**. Nothing else. Its name starts `rk_test_` in a sandbox and
   `rk_live_` in the live account. (A full `sk_` secret key also works; Stripe advises
   against it.)
2. In Cloudflare: Workers & Pages → `softlanding-site` → Settings → Variables and Secrets →
   Add, type **Secret**, name `STRIPE_SECRET_KEY`. Set it for **Preview** with the sandbox
   key and for **Production** with the live one.
3. Redeploy (Deployments → the latest → Retry deployment, or push a commit). A secret takes
   effect from the next deployment.

While Production has the sandbox key, keep `forms.donateIsTest` in `site.json`: the donate page
then says that no card is charged. Remove it when the live key goes in. To have Donate open an
email instead, empty `forms.donate`. With that set to `/api/donate` but no key, Donate leads to
the "didn't go through" page.

### The donation total

The lanterns on the donate page show everything given for this round. The page asks
`/api/raised` (`src/lib/raised.js`), which answers with one figure, `{ "raised": 2450 }`, and
never how it splits. It adds up:

- **gifts made on this site**, from Stripe, since `donate.json` → `goals.since`. The card fee
  a donor added is left out, refunds come off, and a disputed payment doesn't count;
- **donations in the member portal** for the season in `site.json` → `campYear`. The portal
  (`site.json` → `membersUrl`) gives one sum at `/api/donation-total`, with no names or gifts;
- **`goals.raised`**, typed by hand: only money that is in neither of those. Leadership can
  record cash and bank gifts in the portal instead, and then they count by themselves.

**Test money never counts.** A test key counts as no key, and the portal answers "unknown"
until it runs on its own live key. A half that isn't live yet adds nothing. With neither
live, without JavaScript, or when nothing has come in, the page shows what the build wrote:
the typed figure, or only the goal. If Stripe or the portal fails, the last good figure stays
for up to a week. Figures are counted at most once an hour in each Cloudflare location.

### Try it against a sandbox, on your own computer

```sh
STRIPE_SECRET_KEY=rk_test_… npm run dev
```

`npm run dev` runs `/api/donate` too. Open <http://localhost:8788/donate/>, give, and pay
with card `4242 4242 4242 4242`, any future date and any CVC. Then look for the payment (or
subscription) and its metadata in the sandbox Dashboard. Without a key, the same steps end on
`/donate/unavailable/`, which is a quick check that the redirect works. Keep the key in your
shell, never in a file in this repository. (Cloudflare's own `npx wrangler pages dev dist`,
with the key in a `.dev.vars` file, also works, but needs Wrangler.)

### Moving from a sandbox to the camp's live account

Nothing in Stripe carries over between accounts or from a sandbox to live, and nothing here
needs to: prices are made per gift. In the camp's live account:

1. Make the restricted key (above) and put it in the **Production** secret; redeploy.
2. **Settings → Payment methods:** card, Apple Pay and Google Pay on (Google Pay was off
   by default in the sandbox). The form only ever asks for card, so other methods can stay as they are for the member portal.
3. **Settings → Business → Business details → Public details:** the legal name,
   `info@campsoftlanding.co` as support email, a support address, and the privacy policy
   address. Stripe requires these on receipts.
4. **Settings → Business → Customer emails:** turn on **Successful payments** (and, for
   monthly gifts, the subscription emails you want). Receipts are only sent in live mode.
5. **Settings → Business → Customer emails: switch off "Donation disclosure".** Stripe adds
   it to receipts of US accounts with merchant category 8398 or 8661, and it says the camp
   is "a registered 501(c)(3)" and the gift "tax-deductible", which is wrong for a
   501(c)(6). The switch only appears on accounts that get it; if it's there, turn it off.
   Better still, make sure the account's category isn't 8398 (charities).
6. **Settings → Billing → Customer portal:** turn it on, allow cancelling and updating the
   payment method (and changing the amount, if wanted), and copy its login link into
   `site.json` → `donorPortal`. The donate and thank-you pages link to it. While testing it
   holds the sandbox's link (with `test_` in it).
7. **Statement descriptor:** something donors will recognise, such as `SOFT LANDING CAMP`.
8. Give once with a real card, check the receipt, then refund it from the Dashboard.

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

The functions can't import JSON (Cloudflare's bundler refuses it), so the build writes what
they need to `src/generated/function-content.js`, which isn't committed.

Cloudflare finds Pages Functions in `functions/` at the root of the repository, beside the
output directory (not inside `dist`), so none of the settings above changes for
`/api/donate`. `public/_routes.json` (copied to `dist/`) runs the function only for `/api/*`;
every other address is served as a static file. The `STRIPE_SECRET_KEY` secret is described
under [Donations](#donations-stripe).

### Domains

- `campsoftlanding.co` → this site. Point it here only when the site is ready to replace
  Squarespace; until then, use <https://softlanding-site.pages.dev>.
- The member portal → `site.json` → `membersUrl`. It is the portal's current address for
  now; change it to `https://members.campsoftlanding.co/` once that domain points at the
  portal. The old camper-only Squarespace pages (dues, add-ons, arrival, resources)
  redirect there.

## Photos

Wherever things stand under each other, and so on every phone, the order is the title, then its
picture, then the text. The exceptions are photos with the title on top of them, the donation
lanterns, and a drawing of numbered steps, which stands right above its steps.

Photos in `public/assets/img` are the ones used in the design rounds, pre-sized to 800 and
1600 pixels wide. Before launch, check with the camp that each one is
fine to publish and whether it needs a credit.

Each JPEG has an `.avif` copy at about half the size, and photos with a 1600 version also have
a `-1200.avif` for phones. Browsers that can read AVIF get those, the rest get the JPEGs, and a
photo without copies still works as a JPEG. To make them for a new or changed photo, with
ImageMagick 7 (or squoosh.app, AVIF at quality 55):

```sh
cd public/assets/img
magick tea-pour-800.jpg -quality 55 tea-pour-800.avif
magick tea-pour-1600.jpg -quality 55 tea-pour-1600.avif
magick tea-pour-1600.jpg -resize 1200x -quality 55 tea-pour-1200.avif
```

If you replace a photo, replace its AVIF copies too, or most visitors keep seeing the old one.

Speakers' faces (`pn-*-200.jpg` and `pn-*-400.jpg`) are square crops of the photos on the
official Palenque Norte program site, palenquenorte.vercel.app, where the 2026 program
also comes from.

## Fonts

The files in `public/assets/fonts` hold only what the site uses: Fraunces in weights 320 to 400
(always `SOFT` 100 and `WONK` 1, with its full `opsz` range), Archivo in weights 600 to 900 and
widths 100% to 125%, Arimo in 400 to 700. A weight outside that is faked or rounded by the
browser. To use more, take the full font from Google Fonts, cut it down with fontTools
(`fonttools varLib.instancer Font.ttf wght=320:600 SOFT=100 WONK=1`), and widen the range in its
`@font-face` in `site.css`. Fonts, CSS and JS are cached for a year; the build gives a changed
file a new address.

## The leaf border

The white leaves and gold sprigs on camp's painted sign, traced from our photo of it
(`src/lib/leaf-border.js`). It runs along the home page's "A day at Soft Landing", the foot of
every page, and the sign at the top of camp's emails.

- **On a page**, give an element the class `board`: the border goes along its top and foot, in
  the colors `--leaf` and `--sprig`. Leave room for it with `--leaf-h`. The build writes the
  four masks it uses.
- **In emails** it is a picture, `public/assets/img/email-sign.png`, which the portal's email
  template loads from this site. `npm run cards` redraws it. Don't rename or remove it.
- **Where not:** the Teahouse and Palenque Norte have signs of their own, and it would get in
  the way on forms.

## Pictures in camp's emails

Some of the portal's emails (an approved application, a water reminder and a few more) end with
a drawing of campers. The drawings are in `src/lib/drawings/email-strips.js`, and `npm run cards`
makes them into `public/assets/img/email-<name>.jpg`, which the emails load from this site. Don't
rename or remove one: emails already sent still point to it. Which email gets which is in the
portal's repository (CSL-sign-up, `EMAIL.md`).

## Shared links

When someone shares a page on Signal, WhatsApp, X, iMessage or anywhere else, the app reads the
page's `og:` tags (`src/lib/share.js`) and shows a picture, a title and a line of text. The
donate page has the camp drawing; the Teahouse, Palenque Norte, Our story, Camp with us and the
Guide each have their own card; every other page shows the `camp` card.

- **The words on a card, its photo and its description** are in `src/content/share.json`. After
  changing them, a photo they use or the camp drawing, run `npm run cards` (it needs Chrome or
  Chromium), look at the pictures in `public/assets/share/`, and commit them.
- **A page picks its card** with `card: 'teahouse'` in its `page({ … })`. `share: { title,
  description, path }` changes what the preview says, where that should differ from the page.
- **The address** the tags use is `site.json` → `shareOrigin`: where this site answers today. It
  is separate from `origin`, the address the site will have, because apps fetch the picture
  straight away. Change it when the domain moves. Preview deployments use their own address, so
  a card can be tried out before it is merged.

`npm run check` fails if a page's picture is missing, the wrong size or too big for WhatsApp.
Apps keep previews for days or weeks. A changed picture gets a new address by itself, but a link
somebody already sent keeps the old preview. To make Facebook look again, use its
[Sharing Debugger](https://developers.facebook.com/tools/debug/).

## What it deliberately doesn't do

- No tracking, analytics or cookies. (The theme choice is kept in the visitor's browser.)
- No CMS. Content is JSON in this repository; editing it on GitHub is enough.
- No accounts, payments or stored personal data. Those live in the member portal, with Stripe
  and with Mailchimp: `/api/donate` passes a gift to Stripe, `/api/newsletter` passes an email
  address to Mailchimp, and neither keeps anything.
