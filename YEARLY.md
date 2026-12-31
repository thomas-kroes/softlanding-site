# What changes every year

This file lists every camp fact that changes from one year to the next, or still needs fixing:
- where the fact lives on this site, in the Guide or in the member portal
- its current value
- what is still missing

**Keep it current.** When one of these facts changes, update its row in the same commit as the change.
- **TO FIX** marks something missing or wrong; take the label off once it's sorted.
- A blank address means nobody has set one up yet.

"Guide: Dues" means the Guide page titled Dues, in `src/content/guide/dues.json`; each page
file is named after its address (`/guide/dues/`). Year-specific details on Guide pages sit in
"Set each year" notes, so they're quick to find.

Placeholders in the site copy, such as `[DATE]`, are listed separately by `npm run placeholders`.

Sources: the 2023–2025 camper guides, the 2024–2026 newsletters, the 2026 shift, dues and
reimbursement policy, and the member portal. All of these were checked in December 2026.

## Settled policy

Leadership decides these. They don't change unless leadership changes them.

| Policy | Current rule | Decided | Shows in |
|---|---|---|---|
| Dues tiers | 1 shift $450, 2 shifts $250, 3 or more shifts $150 | Dec 2026, "for now" | `src/content/site.json` → `dues.tiers`; Guide: Dues; member portal: Season settings → fee tiers |
| Shifts and dues deadline | Sign up for shifts and pay dues by **August 10** | Dec 2026 | `site.json` → `dues.deadline`; Guide: Dues, The camp year; member portal: Season settings → deadlines |
| Refunds | Full refund on request until **August 10**, the same day as the deadline. After it, only with a good reason, at camp leadership's discretion: all, part or nothing. Money camp owes a camper has no deadline | Dec 2026 | `site.json` → `dues.deadline`; Guide: Dues |
| Refund details | Add-ons: the same terms as dues, until camp has ordered the item. Burn, or camp's place in it, cancelled: camp shares what it hasn't spent fairly between everyone who paid, also before August 10. Paid once approved, usually within two weeks. Donation mistakes: reported within 60 days | Dec 28, 2026 | `/refunds/`; member portal: refund batch date |
| Money camp owes a camper | Camp suggests keeping it for next year's dues; the camper can ask for it back at any time. A full refund of dues goes back through Stripe; anything else by bank transfer, or cash at camp. No Zelle | Dec 28, 2026 | `/refunds/#balance`, `#how-to-ask`; member portal: My Burn |
| Things bought for camp | Somebody with a camp role (area lead, pod lead, leadership) approves it before buying, and the camper names them; one person in leadership approves the receipt afterwards, never their own. Receipts can be added all year | Dec 28, 2026 | `/refunds/#balance`; Guide: How camp runs, Build and strike |
| Premium shifts | Some shifts earn a premium. Which ones, and what they count for, is set each year (see below). The Guide and site only say that some shifts earn a premium | Dec 2026 | Guide: Shifts; member portal: shift weights |
| Strike | Not mandatory. Everyone helps take camp down on the Sunday; after that, strike shifts are voluntary and very welcome. What staying for strike earns is set each year (see below). Signing up takes nothing off dues: people earn it once leadership confirms they were there | Dec 28, 2026 | Guide: Build and strike, Dues, The camp year; `/refunds/#dues`; `/camp-with-us/`; home page; member portal |
| Joining | Camp leadership approves new campers. With a sponsor, that usually happens as soon as camp has checked with them. Each pod decides who joins it. Without one, the best way is to meet camp this year and join next year. Somebody who can't wait applies in the member portal without a sponsor, is shown camp's private welcome chat there, and needs a sponsor before camp says yes. Never publish the chat's link | Dec 28, 2026 | Guide: Joining, Pods; `/camp-with-us/`; member portal: application |
| Arrival check-in | The Camp Mayor on shift checks arrivals in and places them | Dec 2026 | Guide: Arriving and leaving, Camp jobs |
| Harm-reduction volunteers | They join by a different path. **TO FIX:** write up that path and give a contact | Dec 2026 | Guide: Joining |
| Raising a concern | Any assault or misconduct (sexual or otherwise), and anything about consent, harm or safety, goes straight to the Community Care Team (care@campsoftlanding.co). Everything else: sponsor, then pod lead, then camp leadership. On the playa, camp leadership points people to the team | Dec 2026 | Guide: Community care, Contacts, Health and access, New to Burning Man |
| Reduced dues and refunds | Ask by email, at info@campsoftlanding.co | Dec 2026 | Guide: Dues, Contacts |
| Kids | Welcome, but parents tell camp first, at info@. Under 10 free; 10–15 a flat $50; 12–15 also one shift; 16 and over full dues and shifts. A parent or guardian arranges them with camp by email; kids have no portal account. Burning Man's own rules for under-18s apply | Dec 2026, final for now | Guide: Dues → Kids, Health and access; `/camp-with-us/` FAQ; `/privacy/#age` |
| Alcohol | Not a high-alcohol camp. Drinking in camp is fine, with respect for people who'd rather not be around much of it. Every shift is done sober. Nothing that alters you before a storm | Dec 2026 | Guide: Community care → Alcohol, New to Burning Man, Shifts → The rules, Serving tea |
| Toilets | Camp has none of its own; Burning Man's porta-potties are always close. Emergency toilets for storms | Dec 2026 | Guide: Shared spaces → Toilets, Health and access → Severe weather |
| Strike days | The Palenque Norte tent comes down on the Saturday, the Teahouse on the Sunday | Dec 2026 | Guide: Build and strike, Arriving and leaving, Serving tea, Palenque Norte crew |
| Teahouse days | Open 24/7, Sunday to Sunday | Dec 2026 | Home page; `/teahouse/`; Guide: What Soft Landing is, Serving tea, The camp year |
| Water and grey-water service | Offered or not each year; price, limits and deadlines vary. Shown in the member sign-up. Water is picked up in the Teahouse, not brought to your spot (Dec 28, 2026) | Dec 2026 | Guide: Water; member portal: Season settings → services |
| Deadlines | Published in **February** for the whole year | Dec 2026 | Guide: The camp year; this file |
| Applications open | **February**, every year | Dec 2026 | `site.json` → `applications.opens`; season bar; `/camp-with-us/`; Guide: Joining, The camp year |

## Role addresses

Every task gets a role address, never a personal one. Only info@ and care@ appear on the site today.
The Guide shows the rest as placeholders, such as `[Tickets address]`. Once an address exists, add it
to `site.json` → `email` under a short key (for tickets, `"tickets": "<the new address>"`) and
replace the placeholder with `{email.tickets}`.

| For | Address | Status |
|---|---|---|
| General questions, shifts (`[SHIFTS]` in the subject) | info@campsoftlanding.co | In use |
| Community Care Team | care@campsoftlanding.co | In use |
| Build crew | build@campsoftlanding.co | On the old site and in 2024–25 newsletters. **TO FIX:** confirm someone reads it |
| Strike crew | strike@campsoftlanding.co | In 2024–25 newsletters, not since. **TO FIX:** confirm someone reads it |
| Communications | comms@campsoftlanding.co | On the old site and in 2026 newsletters. **TO FIX:** confirm someone reads it |
| Love Kitchen and Supper Club | letsspoon@campsoftlanding.co | On the old site and in 2025–26. **TO FIX:** confirm someone reads it |
| Tickets through camp | | **TO FIX:** went to a personal email in 2026 |
| Pods, pod layouts, space and RV requests | | **TO FIX:** went to a personal email in 2026 |
| New campers and sponsors | | **TO FIX** |
| Harm-reduction volunteers | | **TO FIX** |
| Talent show | | **TO FIX:** went to a personal email in 2026 |
| Teahouse, rugs and reimbursements | | **TO FIX:** went to a personal email |
| Palenque Norte | | **TO FIX** |
| Gear storage | | **TO FIX:** went to a personal email |

## Camp leadership

`site.json` → `campLeads`: **Roo, Dr. Bunkin and Junction**, the camp co-leads for 2027 (Thomas,
December 2026). The Guide names them (How camp runs, Contacts) and gives them as the way to
reach the Community Care Team on the playa (Community care, Contacts, Health and access).
`teahouseLead`: **Junction**, for 2027 (Thomas, December 2026; How camp runs, Contacts).
Update both whenever leadership changes. Spelling confirmed by leadership, December 2026.

## Settled on December 28, 2026 (Thomas; leadership can overrule)

- **One application, no Intent to Camp.** New and returning campers apply the same way, from
  February. A returning camper is anyone who has camped with us at least once.
- **Not on the website at all:** the names of Community Care Team members, the Statement of Intent, Stewards Sale places, spare tickets,
  the town where gear is stored, how camp pays money back at camp, the camp debit card, WiFi
  details, the cost of a season's tea, the budget, rugs, the tea menu.
- **Build week 2027:** Monday, August 23 to Saturday, August 28. A build day is confirmed once
  leadership approves an early pass. Camp pays nobody's travel, and the Guide doesn't raise it.
- **Water:** about 1.5 gallons per person per day, Burning Man's own figure
  (burningman.org, water page). An unused water or grey-water order is not refunded.
- **Palenque Norte began in 2003.** 2002 was the founders' first burn.
- **Camp life:** no quiet hours; the shower is always open; the Teahouse is not a place to sleep
  (a nap, a late arrival, an early departure or one stranded night is fine); bring your own
  cooler; small solar panels and battery packs are fine; propane is a special request; first aid
  kit and radio are in the Teahouse; nobody reads camp email from build until after strike.
- **Watermelons:** said once, with the reason, in What to bring.
- **Names:** "member portal", never "member app". "Palenque Norte" or "the Palenque Norte tent", never "the big tent" (Thomas, December 29, 2026). Links that leave the site open in a new tab.
- **Still open:** everything in the leadership questions document, parts A to G.

Retire these wherever they still appear:
- campsoftlanding@gmail.com
- lovekitchencsl@gmail.com
- build@campsoftlanding.com
- letsspoon@campsoftlanding.com
- info@softlanding.co

## The camp year

Set these dates every February. The 2026 column shows last year's value, for reference.

| When | What | Where to set it | 2026 |
|---|---|---|---|
| Feb | Publish the year's deadlines (everything below) | Guide: The camp year; member portal: Season settings | Not published as a set. **TO FIX** for 2027 |
| Feb | First newsletter | Guide: Staying in touch | Feb 23 |
| Spring | Burning Man's main ticket sale | Guide: Tickets | Not in any 2026 source. **TO FIX** |
| Feb | New-camper applications open (February every year) and close | `site.json` → `applications`; member portal | Opens in February, the same every year. No close date was ever given. **TO FIX** |
| Spring | Gear sort: date and place | Guide: Build and strike | Apr 18. Place not published. **TO FIX**: will 2027 have one? |
| Jun | Placement: camp's address in Black Rock City. Fill it in then, after placement; until then `address` is `TBD` and the site says "Address TBD" | `site.json` → `address`; member portal: Emergency & info | 6:30 & F |
| Jun | Shift sign-up and dues open | Guide: Shifts, Dues; member portal | Jun 14 |
| Jun–Jul | Space requests: RVs, trailers, extra space, shade | Guide: Your space; member portal: setup steps 6–8 | Jul 17 (moved from Jul 3) |
| Jun–Jul | Pod layouts from pod leads, draft and final | Guide: Pods | Jul 3 and Jul 17 (moved from Jun 15 and Jul 15) |
| Aug | Water and grey-water service: offered? price, limit, deadlines | Member portal: Season settings → services | Water $2.50/gal, up to 10; grey water $5/gal, up to 5; waitlist Aug 1, pay Aug 8 (the slides said Aug 17 and 21; the last payment email said Aug 23). Same prices, limits and first dates in 2025. Camp rented one 250-gallon grey-water tank each year, ordered by mid-July |
| Aug 10 | Shifts and dues deadline; refunds close | `site.json` → `dues.deadline` | Aug 11 (deadline), Aug 10 (refunds) |
| Aug | Pod orientation and consent meetings | Guide: Orientation | Weeks of Aug 10 and Aug 17, Tue or Thu, 6–8pm Pacific |
| Aug | Arrival instructions | Guide: Arriving and leaving | Aug 22 |
| Aug | Build week. **2027: Mon Aug 23 to Sat Aug 28** | Guide: Build and strike; member portal | Aug 24–29 |
| Aug–Sep | The burn: gates open Sunday, ends Labor Day Monday | `site.json` → `burn` (shown on `/camp-with-us/`); Guide: The camp year | Aug 30–Sep 7. **2027: August 29 to September 6**, from burningman.org/event, read Dec 27, 2026 |
| Burn week | Pod lead meeting, all-camp meeting, trainings, talent show, dance party | Guide: Orientation; member portal: on-playa calendar | Mon Aug 31: pod leads 11:30, all-camp noon, trainings 1–2pm |
| Sep | Strike: days, hours, what it earns | Guide: Build and strike; member portal | Sep 6–8; $100 back for staying through Tuesday. Whether all-camp strike ended Sunday or ran into Monday was unclear |
| After | Debrief survey, refund payouts | Guide: Dues | Survey existed; no date |
| Each issue | Add the newsletter to the archive at `/guide/dispatches/` | `src/content/dispatches/<year>-<slug>.json` (see the README) | 8 issues |
| Feb | Check every outside link: `npm run links`. Fix or remove broken ones, update moved ones, open the "check" ones in a browser | Wherever the report says | Dec 2026: 44 links, none broken |
| Feb | Check the policies (`/privacy/`, `/terms/`, `/refunds/`, `/health-data/`) against what the member portal and the site do now: providers, cookies, retention, who sees what. Raise `version` and `effective` for any change | `src/content/policies/`; `POLICY-REVIEW.md` | Written Dec 2026. Reviewed in detail Dec 28, 2026, in place of an attorney review (`POLICY-REVIEW.md`, section 0). **TO FIX:** the decisions and facts listed there |
| Feb | Update every detail the Guide gives "in 2026": search the Guide for "2026" | Guide pages | Strike refund, kitchen strike, compost camp, Supper Club, shower training, storm updates, internet, peer support |

## Set each year in the member portal

| Setting | Where | 2026 / 2027 draft |
|---|---|---|
| Fee tiers | Season settings | 2027 draft matches the policy: $450 / $250 / $150 |
| Shift deadlines | Season settings → deadlines | **TO FIX:** the 2027 draft says add by Aug 12 and change or cancel by Aug 20. Policy: Aug 10 |
| Refund requests | Season settings → refund batch date | Refund deadline Aug 10, no batch date (refunds are paid once approved, usually within two weeks). Set on the test version Dec 28, 2026; check it in production at go-live |
| Premium shifts | Shift weights | 2026: 2× for Camp Mayor, teahouse Thu 6pm–Sun 6am, Love Kitchen Thu–Sat |
| Strike | Season settings → strike credit | 2026: $100 back for all four strike shifts. 2027 draft: $20 to $40 a block, up to $120, earned once leadership confirms people under Strike |
| Build credit by arrival day | Build arrival options | 2026: the first days count 3 shifts, tapering |
| Services | Season settings → services | Decided Dec 28, 2026 for 2027: grey water up to 30 gallons a camper at $5/gal, 500 for the whole camp; water up to 30 gallons a camper at $2.50/gal. **TO FIX:** the 2027 draft still says 60 gallons each, both at $5; 500 gallons of grey water needs two 250-gallon tanks, or one emptied mid-week. Camp-wide totals stay adjustable: camp can order more emptyings and refills if it knows early enough, and the supplier's prepaid deadline has been early to mid July. Campers order by August 1 (decided Dec 28, 2026), so camp has to estimate its supplier order before then; decide on e-bike charging |
| Season dates and arrival window | Seasons | **TO FIX:** the 2027 draft says Aug 29–Sep 5, build from Aug 23. Burning Man 2027 ends Monday September 6 |
| On-playa calendar | Seeded events; there is no editor | 2026 events. **TO FIX** for 2027 |
| Emergency & info | Hard-coded in the app | 2026: 6:30 & F, help points, Arctica ice. **TO FIX:** update after placement; 2026 sources gave ice hours as both 10–5 and 9–6 |
| Teahouse training videos | Hard-coded list in the app | **TO FIX:** titles were matched to videos by position and never checked |
| Pods | Admin → Pods | 2026: ten pods |
| The `/2027/` address | Hard-coded year | Change for 2028 |

## Donations (Stripe)

Online gifts go through `/api/donate` to Stripe Checkout (README → Donations). Check these each
February, and whenever Stripe writes about a change.

| What | Where | Now |
|---|---|---|
| Card fee that "cover the fee" adds | `src/content/donate.json` → `fee` | 2.9% + 30¢ (Stripe's US card rate, Dec 2026). Check stripe.com/pricing |
| Smallest and largest gift | `donate.json` → `limits` | $1 to $10,000 |
| Stripe API version | `STRIPE_VERSION` in `src/lib/donate-checkout.js` | `2026-11-18.endive`. Read Stripe's changelog before raising it, then run `npm test` and a sandbox gift |
| Which Stripe account the key belongs to | Cloudflare → `softlanding-site` → Variables and Secrets → `STRIPE_SECRET_KEY` | The camp's sandbox, for both Preview and Production, while testing. **TO FIX** at launch: the camp's live account for Production |
| Link where monthly donors change their card or stop a gift (donate and thank-you pages) | `site.json` → `donorPortal` | The sandbox's link, while testing. **TO FIX** at launch: switch the portal on in the live Stripe account and put its link here (it has no `test_` in it) |
| "Donation disclosure" on Stripe receipts | Stripe → Settings → Business → Customer emails | Must be off (it claims 501(c)(3) deductibility). **TO FIX:** check once the live account exists |
| The camp's purpose, in one sentence, on the donate page | `donate.json` → `disclosure.purpose` | "We are a Burning Man camp." (Dec 28, 2026). Nevada (NRS 82A.200) asks for it wherever we ask for money |
| Legal name and the not-deductible wording | `src/content/legal.json` (shared with `/legal/`) | Registered legal name still a placeholder |
| What this round is for | `donate.json` → `goals`; the same three goals are named in `src/pages/donate.js` (opening, description) and on the home page's donate card | Our own Teahouse gear $4,000 to $5,000, a better shower $3,000 to $5,000, solar and gear upgrades $3,000 to $4,000 (Dec 28, 2026). One fund; camp decides what to buy first. The total adds itself up |
| Which gifts count toward this round | `donate.json` → `goals.since` (site gifts from that day), `site.json` → `campYear` (the portal's season), `goals.raised` and `updated` (money in neither place, typed by hand) | Site gifts since Dec 28, 2026, plus the portal's 2027 season. **TO FIX:** `raised` is still a placeholder; what had come in before that isn't known here. Set `since` again for a new round |
| Whether the form takes cards | `site.json` → `forms.donate` (empty: Donate opens an email) and `forms.donateIsTest` | On, with Stripe's **sandbox** key in Production while the site is being tested (Thomas, Dec 28, 2026); the page says no card is charged. **TO FIX** before the domain is connected: put the live key in Production, remove `donateIsTest`, make one real gift |

## Newsletter sign-up (Mailchimp)

| What | Where | Now |
|---|---|---|
| Mailchimp API key, which expires a year after it is made | Cloudflare → `softlanding-site` secret `MAILCHIMP_API_KEY` (GO-LIVE.md, "Newsletter (Mailchimp)") | **TO FIX:** not set. When it is, write its expiry date here |

## Pods

The site lists ten pods: the nine on the 2026 slides (with Crystal Sparkle, the Love Kitchen pod
renamed in August 2026), plus Just One More, which is in the 2026 app and shift roster but not on
the slides. Leadership confirmed Just One More is coming in 2027.
- **TO FIX:** confirm the rest of the 2027 list. Get a one-line
  description from each pod, and move the list into `site.json`. Today it's written out twice: in
  Guide: Pods and in `src/pages/camp-with-us.js`.

## Questions for leadership from the Guide

Writing and fact-checking the Guide (December 2026) left these open. The Guide gives the safe
general answer, with a placeholder or "in 2026" where the detail is unsettled. When one is
decided, update the Guide page named and move the answer into Settled policy above if it holds
every year.

- **TO FIX: Paying dues.** The Guide (Dues, Shifts) says to pay in the member portal. The 2027 app
  now takes card and bank payments, tested against Stripe's sandbox; the live Stripe key is not in
  yet (the member portal's `GO-LIVE.md`). Connect it before shift sign-up opens.
- **TO FIX: Community shade.** Guide: Your space says to ask for shade as a special request; the app has
  no shade option, only "Something else".
- **Which shifts count.** In 2026 it depended on camp size (build and Love Kitchen counted only
  at 100 campers or more). The Guide says it's set each year. Decide for 2027.
- **Late arrivals.** The 2026 policy had minimums (Wednesday 2 shifts, Thursday or later 1), which
  don't fit the 1-shift tier. The Guide now says "at least one, like every camper". Keep a minimum?
- **Missed strike shifts.** The 2026 policy doc gives a penalty for missing a strike shift, written
  for the years strike counted as shifts. Strike is voluntary after the Sunday now, so the Guide
  says only that a missed shift earns nothing. Retire the penalty, or say what happens instead. (Guide: Build and strike)
- **Palenque Norte days.** The Guide says the talks and crew shifts run Tuesday to Friday (crew
  shifts, the slides, the speaker schedule) and notes 2026's two Monday talks; the program page
  shows each year's real days. Check the crew days each year.
- **Times known only from 2026:** kitchen shift hours (3–9pm), on-playa trainings, shower
  training (2026: Sunday 5pm and 6pm, Monday 2pm), Teahouse training (2026: Sunday 9pm, Monday
  1pm, make-ups at noon Tuesday to Friday), the all-camp meeting (11am to 1pm over the years).
- **Water service priority.** 2026 gave Burner Express riders, carpoolers and people from far away
  priority. Again in 2027? (Guide: Water, What to bring, Getting there)
- **RV generators.** Is an RV's built-in generator an exception to the no-generator rule? (Guide:
  Power, Your space)
- **Role requirements.** Teahouse and kitchen roles "need no experience beyond the training" is
  inferred, not sourced; Camp Mayor "must have camped with Soft Landing before" (the app says only
  "camped before"). (Guide: Camp jobs)
- **Guests.** Do camp's agreements apply to guests beyond the recording-glasses ban? (Guide:
  Consent and community care)
- **Gear storage.** Does camp store campers' own gear? (Guide: Build and strike, Who to ask)
- **During the burn:** is care@ read on playa? (Guide: Community care, Contacts.) And is there a
  debrief survey every year? (2026: yes, anonymous, Sep 20 to Oct 2.)

## Found in the copy pass (December 27, 2026)

Nothing below was changed on the site: each needs somebody who knows.

Safety, to check with a medic or against Burning Man's Survival Guide:
- **Heat stroke.** Guide: Health and access says "dry skin and confusion" and "No sweating". Heat
  stroke from exertion often comes with heavy sweating, so a reader could wrongly rule it out.
- **Cooling somebody down.** The same page calls a cloth soaked in cooler water the fastest way.

Burning Man's own rules, to check against burningman.org each February (Guide: Tickets, Arriving):
- "you need a Burner Profile to buy in any sale"; "In 2024 and 2025, the main sale was in April"
- vehicle passes: how many per ticket, and that they are bought with tickets
- "Nobody gets in before the gates open without a SAP" (Burner Express riders?)
- "ticket (or its confirmation number)" at Gate
- the composting camp at 7:00 & A, the recycling camp in Center Camp, BMIR 94.5

Pages that disagree with each other:
- **Pods.** Our story says "9 pods in 2026" and lists Love Kitchen; Camp with us and Guide: Pods list ten.
- **Our story, 2011.** "Annie Oak and Chris Pezza were camp managers from the very start, which
  Annie dates to 2011" and "In 2011 it was co-coordinated by Annie Oak and DarkStar".
- **Our story, the Zendo.** "The Teahouse was part of it from the start" and "The Zendo and the
  Teahouse are separate projects, and always have been".
- **Love Kitchen shifts.** "one or two people on kitchen shift", "One a day" and Camp jobs' "one sous chef".
- **Love Kitchen.** "a Teahouse manager can top it up": Camp jobs has no such role.
- **Love Kitchen bins.** "Never pour anything into the grey water bins" and washing "over the big
  bin that catches the water": say which bin wash water goes in.
- **Trainings on Monday.** Kitchen training at 1 and 2pm overlaps Teahouse and Palenque Norte
  training (1pm) and Camp Mayor training (2pm).
- **Gear sort.** Build and strike: "Every year we sort and store"; The camp year: "one gear sort every two years".
- **Opening the Teahouse.** Camp jobs: "mostly on the first Sunday and Monday"; Build and strike: a Saturday soft-open.
- **Roles.** How camp runs lists Acculturation as a 2026 role, then as one of four that communications split into.
- **Community shade.** Shared spaces and Your space: "by special need" now; Health and access: "From 2023 to 2025".
- **Car damage.** Arriving: "plan on staying for a day of strike crew"; strike is voluntary after Sunday.
- **Batteries.** Power says they are on camp's packing list; What to bring lists none.
- **Water.** "Camp provides no drinking water", and a paid water service: is that water drinkable?
- **Not in any source:** "aged 5 to over 80" (Thomas, December 28, 2026: our oldest campers are over 80), "about 150 of us", Zendo and haven "neither was on the playa in 2026".

What a reader still cannot find out:
- how camp confirms a sponsor
- where on the playa each training meets, how early to arrive for a shift and who to report to
- what time Sunday strike starts
- what happens if the build lead has not confirmed you by August 10
- how and when campers pay for water service
- who to ask before the burn if your pod lead cannot be reached

## Known fixes

These are one-off fixes rather than yearly updates.

- **Arrival parking map.** It exists only as an image in the 2026 arrival newsletter. **TO FIX:** redraw it, or describe it in words.
- **Old forms.** Before switching off the Google, Baserow and Airtable forms, check their questions against the member portal. They couldn't be read from here.
- **Missing pieces.** These are not in the member portal yet:
  - Supper Club
  - pod layouts
  - orientation sign-ups
  - tickets through camp
  - gear sort
  - the Bay Area gear truck
  - gear storage
  - the talent show
  - harm-reduction volunteers
  - the debrief survey
- **The CSL Orientation deck** (the orientation guidelines new campers read before applying)
  predates 2026 and disagrees with the Guide in places, such as parking. **TO FIX:** update it
  from the Guide, or retire it in favor of the Guide.
- **Community care.** One ladder for raising concerns (see Settled policy) replaces the three different orders in the 2026 slides, the orientation deck and the teahouse sheets.
