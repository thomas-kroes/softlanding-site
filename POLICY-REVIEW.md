# Policy review

For camp leadership. This file goes with the four policies on the site, drafted in
December 2026. Thomas asked for a detailed review in place of the attorney review that was
planned; it was done on December 28, 2026, and section 0 is its result. It is a careful
reading against the statutes, the settled camp policy and the software. It is not legal
advice, and nobody who wrote it is a lawyer.

| Page | File |
|---|---|
| `/privacy/` Privacy policy | `src/content/policies/privacy.json` |
| `/terms/` Membership terms | `src/content/policies/terms.json` |
| `/refunds/` Refund policy | `src/content/policies/refunds.json` |
| `/health-data/` Consumer health data notice | `src/content/policies/health-data.json` |

They render through `src/pages/policies.js`, and `/legal/` (`src/content/legal.json`) links to
all four. Each shows "Version 1 · Effective [DATE]". None has been reviewed by a lawyer.

How the policies were written:
- **True before roomy.** Every statement about data, cookies, access or retention was checked
  against the code of this site and of the member portal (`CSL-sign-up`, branch `2027`,
  commit `edfa579`). Where the portal doesn't do something yet, the policy doesn't claim
  it, and section 5 says what to build.
- **Room to operate.** Providers are listed as "today" with a promise to update the list.
  Retention periods are described as "currently about", where leadership can change them.
  Admission, removal and changes stay at leadership's discretion. No fixed day counts
  appear unless the software or the law sets them.
- **Yearly facts are linked, not copied.** Dues amounts and tiers live in the Guide. The
  deadline appears as `{dues.deadline}`, which comes from `site.json`, so the policies
  can't go stale on a figure.

Section ids are fixed in the JSON, so the portal can link to them: for example
`/terms/#directory`, `/terms/#dues`, `/refunds/#how-to-ask`, `/refunds/#ending`,
`/health-data/#withdraw`, `/privacy/#cookies`. Rename headings freely, but never change an id.

---

## 0. The December 28, 2026 review

### The policies, and how each one stands

| Policy | Verdict | Still open |
|---|---|---|
| Privacy policy (`/privacy/`) | Sound. Matches what the site and the portal do. Four gaps closed, one inaccuracy fixed | Six facts only camp knows, and the backup period |
| Membership terms (`/terms/`) | Sound, after four corrections to match what leadership settled | Nothing but the effective date |
| Refund policy (`/refunds/`) | Sound on the main promise. Three gaps closed | Nothing but the effective date |
| Consumer health data notice (`/health-data/`) | Meets both statutes as read below. One inaccuracy fixed | Nothing but the effective date |
| Legal information (`/legal/`) | Not a policy, but it carries the tax wording. Unchanged | Seven registration facts, and the 501(c)(6) question |

### What was checked against the law

- **Washington, RCW 19.373** (read at app.leg.wa.gov, December 28). No exemption for
  nonprofits or small organizations. Answers are due within 45 days, with one 45-day
  extension if the person is told why in the first 45; appeals are answered within 45
  days. Backups may take up to six months to clear. The notice must list categories,
  sources, purposes, sharing and how to use the rights, and be linked from the home page.
  The notice does all of this.
- **Nevada, NRS 603A.400 to 603A.550** (read at leg.state.nv.us, December 28). The same
  45 days, extension and appeal (603A.510, 603A.520); a refused appeal must come with the
  Attorney General's contact, which `/health-data/#complain` gives. Consent before
  collection, and separate consent before sharing (603A.500). The portal's unticked
  checkbox (5.1) is that consent.
- This settles drafting choice 2.4. The periods in the notice are the statutory ones.

### What changed in the text, and why

| Where | Change | Why |
|---|---|---|
| Terms → facts, Joining | "camp leadership or the pod lead approves" became "Camp leadership approves new campers, and each pod decides who joins it" | Leadership's answer of December 5 (YEARLY.md, Settled policy) |
| Terms → facts, What you commit to | Says everyone takes at least one shift, and that every shift is worked sober | Both are settled policy and were missing from the agreement itself |
| Terms → What you commit to | "at the end of the burn" became "on the final Sunday of the burn" | Strike is not mandatory after the Sunday |
| Terms → About | The waiver placeholder became a plain statement: the risks are yours, your ticket says so, and anything camp asks you to sign about them will be a separate document | True whether or not camp ever uses a waiver, so no placeholder is needed |
| Terms → Joining | The reason-and-appeal placeholder became "We'll always tell you the decision. We can't always tell you why." | Promises nothing new. An appeal can be added later if leadership wants one |
| Terms → Disagreements | Nevada law and Clark County courts are now stated, not bracketed, with a sentence keeping any rights a person's home law says can't be signed away | Camp is registered in Las Vegas. The clause was only waiting for counsel |
| Refunds → Dues | "Full" now says camp covers Stripe's fee | A full refund with a deduction would mislead (already noted here before) |
| Refunds → Dues; Guide → Dues FAQ | Says what happens when shifts change after paying, in the same words in both places | It is what the portal does: it recalculates, takes the difference or shows a credit |
| Refunds → If your plans or membership change | Removal: a full refund until the deadline like anyone, case by case after it | Follows from the two rules already in the policy |
| Refunds → Donations | Stopping a monthly gift: write to info@ | The Donate page already promises this |
| Privacy → How long we keep it | Payment records lost "[currently N years]"; declined applications and email now have plain answers | The first needed no number. The other two describe what happens today |
| Privacy → Seeing, correcting and deleting | Answers within 45 days | The same period as the health notice |
| Privacy → Cookies, providers table | Mailchimp's own confirm and unsubscribe pages named as a second place where another company's cookies can appear | The old sentence said Stripe's page was the only one (5.12) |
| Health data → Who sees it | Pod leads see dietary and allergy notes in the portal as well as the handbook; printed handbooks are destroyed when no longer needed | The first is what the portal does (5.3). The second repeats `/terms/#directory` |
| Health data → Your rights | Backup copies take longer to clear | Both statutes allow it, and it is true |

The voice was already one voice: short sentences, "camp" and "we", no legalese. It was left
alone except where a line was changed for the reasons above. One mismatch remains across
the site: the policies and the portal itself say "member portal", the Guide says "member
app". Pick one.

### Decisions made

Thomas approved these answers on December 28, 2026, and they are now in the policies.

| Decision | Wording |
|---|---|
| Refunds: add-ons | "Add-ons are refunded on the same terms as dues, until camp has ordered what you asked for." |
| Refunds: the burn or camp's place in it is cancelled | "Camp refunds what it hasn't already spent, shared fairly between everyone who paid, and tells members what was spent." Thomas added the same day: this also applies before the August 10 deadline, in place of the full refund. |
| Refunds: when refunds are paid | "We send each refund once it's approved, usually within two weeks." The portal's refund batch date has to be cleared to match (`YEARLY.md`). |
| Refunds: donation mistakes | 60 days |
| Privacy: under-18s | "A parent or guardian arranges a young camper's shifts and dues with camp by email. Kids don't have their own portal account." |

Added after that, and merged with Thomas's approval the same day (with CSL-sign-up PR 34): a camper can keep
what camp owes them for next year's dues or ask for it back at any time; only a full refund of
dues goes back through Stripe, and anything else is paid by bank transfer or in cash at camp;
and how to claim something bought for camp (`/refunds/#balance`, `#how-to-ask`,
`/privacy/` "Money").

Approved by Thomas on December 28, 2026: leadership keeps a private
log about conduct and membership across years, and it isn't in the copy a member can ask for.
The policy now says that such notes exist, who sees them, how long they stay, and that they are
left out (`/privacy/` "The member portal", "Who in camp can see what", "How long we keep it",
"Seeing, correcting and deleting"). It keeps a door open for anybody with a legal right to them:
Washington's health data law covers any health detail in a note, and if EU law applies to a
member, opinions about them are their data too, minus what identifies others.

Reworded on 28 December 2026 at Thomas's request: after August 10 a refund takes a good reason
and is at camp leadership's discretion (all, part or nothing), in place of "exceptional
circumstances". The examples (illness, injury, family emergency) are a suggestion.

Still open: how long backups are kept. Fill it once the Cloudflare plan is chosen (30 days on
a paid plan).

Facts only camp has: the speaker form provider, the email provider, what birthday, postal
address and the Burning Man account email are used for (or remove the fields), how the
Community Care Team keeps its records, how the playa copy is protected, photo credits, the
registration details on `/legal/`, and the effective date.

### Advice that needs somebody qualified

- **501(c)(6).** Unusual for a camp, and the not-deductible wording depends on it. The
  accountant can confirm it from the IRS determination letter.
- **A liability waiver.** The terms are not one. If camp wants one, a lawyer should write it.

## 1. Placeholders: what fills each one

Placeholders render highlighted on the site, and `npm run placeholders` lists them.

| Page → section | Placeholder | What fills it |
|---|---|---|
| All four → top | `[DATE]` (effective date) | The date each policy takes effect, after counsel review and after the portal changes in section 5 are live |
| Privacy → This website | `[the speaker form provider]` | The service behind `site.json` → `forms.speak` (for example a form builder) |
| Privacy → This website, providers table | `[the camp's email provider]` | Who hosts the info@ and care@ mailboxes |
| Privacy → What the portal collects | `[What camp uses birthday and the Burning Man account email for]` | The real purpose of each field. If there isn't one, remove the field from the portal (`src/public/screens/me.js`, the "private" group) and from this table |
| Privacy → Who in camp can see what | `[How the Community Care Team keeps its records, and who can see them]` | Where care@ case notes are kept, who has access, and how long they're kept |
| Privacy → How long we keep it | `[currently within N days]` (backups) | Cloudflare D1 Time Travel keeps 30 days on paid plans (confirm the plan). Also any copies of `data/camp.sqlite` from the playa box |
| Privacy → Keeping it safe | `[How that copy is protected]` | The playa copy is served over plain HTTP on camp Wi-Fi (`src/session.js`, comment above `COOKIE_FLAGS`). Describe the protections (Wi-Fi password, local network only, and so on) |
| Privacy → Photos | `[Who took the photos on this site, their credits, and the camp's photo policy.]` | Carried over from the old "Privacy and photos" page |

Facts the camp must also supply for `/legal/` (already placeholders there): registered legal
name, Nevada business ID, EIN, year formed, registered agent, mailing address, and what the
accountant wants added about dues.

## 2. Drafting choices (written for counsel; see section 0 for what the review settled)

1. **Tax status.** The research brief questions whether a teahouse camp fits 501(c)(6) (a
   business league). The policies don't restate the tax status. They call camp "a
   nonprofit organization registered in Las Vegas, Nevada" and link to `/legal/`, which
   carries the 501(c)(6) wording. Confirm both "nonprofit" and the status before launch.
2. **Health consent by filling a field.** The health notice says that filling in a health
   field is agreeing to its use (`/health-data/#optional`). Nevada (NRS 603A.500) and
   Washington (RCW 19.373.030) want affirmative consent obtained *before* collection, with
   the disclosures. An optional field next to a notice is weaker than a checkbox.
   **Done (2026-12-05):** 5.1 is built and `/health-data/#optional` now describes the
   checkbox.
3. **Terms acceptance.** Today the only thing a member ticks is the principles checkbox
   (portal `src/public/season/app.js`, application form). Without 5.2 the terms are close
   to "browsewrap", which *Berman v. Freedom Financial* (9th Cir. 2022) did not enforce.
   The terms deliberately don't claim "by using this site you agree".
   **Done (2026-12-05):** 5.2 is built; sign-up, the application and payment each ask
   with an unticked box, and `/terms/#about` says so.
4. **Response times.** The health notice uses 45 days, plus one 45-day extension, for rights
   requests and appeals. That is from my reading of RCW 19.373 and NRS 603A.5xx, not from
   the research brief. Confirm both statutes' periods and the appeal requirement.
5. **Washington and Nevada AG complaint links** go to the AGs' home pages
   (`https://www.atg.wa.gov/`, `https://www.ag.nv.gov/`), not to deep complaint forms, so they
   stay valid. Confirm that's enough.
6. **Limitation of liability** (`/terms/#liability`) is modest: no indirect losses, and a
   cap at the current year's dues, with a carve-out for whatever the law doesn't allow.
   There's no arbitration clause, no class-action waiver and no indemnity. Add any of these
   only on counsel's advice.
7. **Removal and conduct off the playa.** The terms copy the Guide's settled position:
   removal mid-burn, and consideration of conduct at other events. Confirm it is
   enforceable as written, and decide what happens to dues (refund placeholder).
8. **"We don't sell" (Nevada 603A.345).** The policy states that camp doesn't sell and gives
   info@ as the designated address for opt-out requests anyway. Confirm whether Nevada's
   small-operator exemption (603A.340(2)) applies; the notice is harmless if it does.
9. **GDPR.** Following the brief (EDPB Example 16), the policy doesn't claim GDPR
   compliance and appoints no representative. It gives GDPR-style bases for processing in
   plain words (`/privacy/#use`) and says data is processed in the United States
   (`/privacy/#international`). Revisit this if camp recruits in Europe or prices in euros.
10. **Payment disputes.** The policy says camp shares payment records with Stripe and the
    bank to answer a dispute, and that a disputed dues payment "counts as unpaid". The
    portal has no dispute handling, so leadership would record that by hand (see 5.8).
11. **Kids.** Membership and accounts are 18 and over, while kids 12 to 15 take a shift and
    16 and over pay full dues (Guide → Dues). The policies leave how minors are registered
    as a placeholder. Settled policy flags the kids rule itself as possibly still a proposal.
12. **Reorganization transfer.** `/privacy/#sharing` reserves the right to pass information
    to a successor nonprofit "which must protect your information as this policy does".
    Confirm this is wanted.
13. **Cloudflare security cookies.** The cookie table says Cloudflare "may set one briefly"
    if it needs to challenge a visitor. That is true of Cloudflare in general; whether it
    happens depends on the zone's bot settings (see 4.1).

## 3. Each legal requirement, and where it is met

| Requirement (research brief) | Where |
|---|---|
| CalOPPA: categories of PII collected | `/privacy/#website`, `#portal` |
| CalOPPA: categories of third parties shared with | `/privacy/#sharing` (providers table, "Other times we share") |
| CalOPPA: process to review and request changes | `/privacy/#your-choices` |
| CalOPPA: how material changes are notified | `/privacy/#changes` |
| CalOPPA: effective date | Header of every policy: "Version 1 · Effective [DATE]" |
| CalOPPA: Do Not Track response | `/privacy/#cookies` → "Do Not Track, and tracking by others" |
| CalOPPA: whether third parties track across sites | Same place (only Stripe, on its own checkout page) |
| CalOPPA: conspicuous posting | "Privacy" link in the footer of every page, the home page included |
| NRS 603A.340: categories, third parties, review process, changes, third-party tracking, effective date | As for CalOPPA, plus `/privacy/#state-rights` |
| NRS 603A.345: sale opt-out address | `/privacy/#state-rights` (info@), stating that camp doesn't sell |
| NRS 603A.210: reasonable security | `/privacy/#security` (practice; see 5.6 and 5.11) |
| NRS 603A.220: breach notice | `/privacy/#security` |
| COPPA / 18+ | `/privacy/#age`, `/terms/#age` |
| International members, data in the US | `/privacy/#international` |
| Stripe: privacy policy; SSA §4.5 rights and consents | `/privacy/#payments` (Stripe's role, link to Stripe's policy) |
| Stripe: refund and dispute policy | `/refunds/` (all), `#disputes` |
| Stripe: cancellation policy where applicable | `/refunds/#donations` (monthly gifts), `/terms/#dues` (no auto-renewal) |
| Stripe: currency shown | `/terms/#dues` ("in US dollars") |
| Stripe: customer-service contact | Every policy's "Contact us"; `/legal/` |
| ROSCA (auto-renewal) | Not triggered: `/terms/#dues` states there's no automatic renewal (verified, see 4.2) |
| Cookies: information even where consent is exempt (UK ICO, EU WP29) | `/privacy/#cookies` table, with each item's purpose and lifetime |
| NV 603A.495 / WA 19.373.020: separate consumer health data policy, linked conspicuously from the home page | `/health-data/`, with its own "Health data" footer link on every page |
| Health: categories collected, and purpose | `/health-data/#what-we-ask`, `#why` |
| Health: categories of sources | `/health-data/#what-we-ask` ("All of it comes from you") |
| Health: categories shared, and third parties | `/health-data/#who-sees`, `#sharing` |
| Health: how to exercise rights (confirm, access, list of third parties, delete, withdraw) | `/health-data/#your-rights`, `#withdraw` |
| Health: consent before collection; separate consent to share | `/health-data/#optional` (see 2.2 and 5.1); `#sharing` |
| Health: never sold without authorization | `/health-data/#sharing` ("We never sell") |
| Health: appeal | `/health-data/#complain` |
| Membership terms, brief §5 list | `/terms/`: application and approval `#membership`; 18+ `#age`; commitments `#commitments`; dues, currency, what they fund and the deadline `#dues`; refunds `/refunds/`; auto-renewal `#dues`; conduct and consequences `#conduct`; accurate information and account security `#account`; member data `#directory`; as-is service `#portal`; liability `#liability`; law and venue `#law`; changes `#changes`; contact `#contact` |
| Keep the waiver separate | `/terms/#about` ("Not a liability waiver"; placeholder for a yearly acknowledgement) |
| Refund policy, brief §7 list | `/refunds/`: deadline `#dues`; not approved `#not-approved`; withdrawn, removed or cancelled `#ending`; bank timing `#bank`; how to ask and processing `#how-to-ask`; donations and the error window `#donations` |

## 4. Statements that depend on software, and where they were verified

### 4.1 This website (`softlanding-site`)

| Statement | Verified in |
|---|---|
| No analytics, advertising or tracking; nothing loaded from another domain | `scripts/check.js` (fails on external scripts and stylesheets); `src/layout.js` (self-hosted fonts); no analytics code anywhere in `public/assets/js/` |
| Only one item stored on your device: `theme` in local storage, never sent | `public/assets/js/theme.js` (reads it), `public/assets/js/site.js` line ~45 (writes it); no `document.cookie` or `sessionStorage` anywhere |
| The newsletter sign-up sends Mailchimp the email address and nothing else, as "pending" until the person confirms (double opt-in) | `src/lib/newsletter-signup.js`; `scripts/test-newsletter.js` |
| **Not verifiable in code:** double opt-in on, open and click tracking off | **Confirm** in Mailchimp (`GO-LIVE.md`, "Newsletter (Mailchimp)") |
| The speaker application is an outside form | `src/pages/palenque-norte.js` (`site.forms.speak` link) |
| Hosted on Cloudflare Pages | `README.md` → Deploy |
| **Not verifiable in code:** Cloudflare Web Analytics is off | **Confirm** in the Cloudflare dashboard, for this Pages project *and* the portal's. Turning it on makes "we haven't turned on any visitor analytics" untrue |
| **Not verifiable in code:** Cloudflare bot cookies | **Confirm** the zone's Bot Fight Mode / challenge settings. The policy already allows for `__cf_bm` / `cf_clearance` |

### 4.2 The member portal (`CSL-sign-up`, branch `2027`)

| Statement | Verified in |
|---|---|
| `csl_account` cookie keeps you signed in for 30 days, cleared at sign-out | `src/core/account-auth.js` (`accountCookie`, `Max-Age=30*86400`; session `expires_at` 30 days); `src/api-account.js` logout |
| `csl_season` cookie, up to a year, links the browser to the application | `src/api-season-flow.js` (`COOKIE`, `Max-Age=31536000`, return token); cleared in `src/api-account.js` logout |
| `csl_session` cookie on the older shift screens, up to a year | `src/session.js` (`sessionCookie`, `ONE_YEAR_SECONDS`) |
| Portal local storage holds only the theme (`csl.theme`) | `src/public/lib/theme.js`; the old read-checklist was removed (`src/public/components/learn.js` comment) |
| No analytics or third-party cookies in the portal | grep of `src/public` and `cloudflare/` |
| Passwords stored only as hashes | `src/core/account-auth.js` (`passwordRecord`, scrypt) |
| Sign-in attempts counted for minutes using a hashed IP; the raw IP is not stored | `src/core/account-auth.js` `limitAccountAttempt` (hashes `kind:key:window`); `src/api-account.js` `throttle` |
| Sign-ins record time and phone or computer | `account_session` table (`device_label`) in `src/db/schema.sql`; `mintAccountSession` |
| You can see your sign-ins and sign out everywhere | `src/public/season/accounts.js` ("Signed-in devices", "Sign out all devices"); `src/api-account.js` `readSessions`, `logoutAll` |
| Application fields: pod, sponsor, optional "how you heard" and "what drew you", the principles agreement | `src/public/season/app.js` (application form); `camper_season` in `schema.sql` (`principles_at`, `sponsor_name`, `heard_about`, `drawn_to_camp`) |
| Contact and emergency fields, and which are optional | `src/public/season/steps.js` step 1 |
| Optional profile fields (birthday, address, Burning Man account email, preferred contact) | `src/public/screens/me.js` `PROFILE_GROUPS` "private"; `src/core/person-contact.js` |
| Photo upload | `person_photo` table; `src/api-photo.js` |
| Season data: shelter, travel, build, strike, requests, services | `schema.sql` `season_shelter`, `season_travel`, `season_build_commitment`, `season_strike_commitment`, `season_request`, `season_order` |
| Camp Wi-Fi: hashed device id, times, data used | `schema.sql` `wifi_session` (`device_hash`, bytes, times), `wifi_usage_summary` |
| Other approved campers see display name, playa name, pod, photo, roles and shifts | `src/api-me.js` comment above `person()` (tier table); `src/core/dispatch.js` portal gate (approval required). **Depends on 5.7** |
| Pod lead sees full name, email, phone, emergency contact, dietary and allergies, shifts, dues and strike | `src/api-handbook.js` `podHandbook` (selects `pc.dietary, pc.allergies`, emergency fields, dues); `src/api-me.js` (pod lead `private` block and the comment above `person()`, fixed in 5.3) |
| Health answers in the application: camp leadership only; not in exports | `API.md` (Step 1 health); `src/api-season-flow.js` (review payload includes `health_*` only for leadership, ~line 1392); `src/api-admin.js` CSV exports (no health columns) |
| Accessibility and other special requests: leadership only | `src/api-season-flow.js` ~1400 (`caps.leadership ? …requests`), ~1626 ("Special requests need leadership") |
| Health fields optional, and can be cleared | `steps.js` ("Optional… Both fields can be left blank"); `API.md` ("explicit empty strings clear them"); profile fields editable in `me.js` |
| Health asked after approval | Application form has no health fields (`app.js`); step 1 is in the member area, which needs approval (`dispatch.js` portal gate) |
| Application health answers, request descriptions and the application's emergency step are cleared about 90 days after the season is archived; leadership can change it | `src/core/retention.js`; `retention_policy.sensitive_days` default 90 (0–3650) in `schema.sql` |
| Unsaved drafts cleared after about 30 days | `retention.js` (`draft_days`, default 30) |
| Wi-Fi sessions deleted about 30 days after they end; usage totals kept | `retention.js` (`network_days`, default 30); `wifi_usage_summary` isn't deleted |
| Expired sessions and used tokens deleted | `retention.js` |
| Contact, emergency contact, and profile dietary/allergies carried forward indefinitely | `retention.js` (copies to `identity_contact` and `camper_profile`; "never removes identities"). See 5.4 |
| Payment records can't be deleted | Immutability triggers on `season_ledger`, `dues_payment`, `camp_financial_entry`, `season_statement` in `schema.sql` |
| No card or bank numbers stored | `season_payment_intent` / `season_ledger` columns (amounts and provider references only) |
| You only pay after approval | `src/api-season-flow.js` `checkout` (insert guarded by approved status); UI "No payment is needed while you wait" (`app.js`) |
| Dues never renew automatically | The only charge path is a member-initiated `checkout` for the current balance; nothing schedules or repeats a charge |
| If the bill grows after paying, you pay the difference; paid prices are locked | `api-season-flow.js` (amount is the current balance; `price_lock` written on confirmation) |
| "Keep it for next year" and "Ask for it back" when the portal shows a credit; "I bought something for camp" | `src/public/season/balance.js`; `api-season-flow.js` `keepBalance`, `requestRefund`; `src/api-expenses.js` (CSL-sign-up PR 34) |
| Optional donations in the portal are non-refundable | `steps.js` donation disclosure text ("non-refundable") |
| A pending application can be withdrawn in the portal | `api-season-flow.js` action `withdraw` (pending statuses only) |
| The portal sends only account emails, through Resend | `src/core/account-mail.js` (verify_email, reset_password); `season_notification` is never delivered |
| Hosted on Cloudflare (Pages, Workers, D1); during the burn a copy runs on camp's own computer | `wrangler.toml`; `07_DEPLOYMENT_AND_OPS.md`; `src/core/writer-mode.js` |
| On the playa the portal may be read-only at times | `dispatch.js` single-writer lock (423 on the non-writer) |
| Encrypted online; plain HTTP on the playa | `account-auth.js` (`Secure` when online); `session.js` comment on the playa box |

### 4.3 Stripe (facts from the brief, not code: nothing is built yet)

Hosted Checkout only, so no card data and no Stripe cookies on camp's domains. Stripe sends
receipts. ACH takes up to 4 business days and can be returned. Refunds go back to the
original payment method, by hand. Stripe keeps its fee on a refund. Section 5.9 lists what
the payment build must do to keep these true.

## 5. What must change in the member portal (precise)

Ordered by importance. Each item names the statement it supports.

### 5.1 Health data consent (required by Nevada and Washington; supports `/health-data/#optional`)
**Done (2026-12-05), portal branch `2027`, migration 0039.** Built as specified in every
place listed, plus the season app's own profile form (`src/public/season/history.js`).
The server rule is in `src/core/health-consent.js`; consent time and notice version are
stored on `camper_season`, `camper_profile` and `person_contact`. Notes saved before the
change are kept, shown read-only with a one-line explanation until their owner ticks the
box or clears them. `/health-data/#optional` now describes the checkbox. Its version
stays at 1 because the notice has not taken effect yet (`[DATE]`); raise it, and
`HEALTH_NOTICE_VERSION` in the portal's `src/public/lib/payment-terms.js`, on the first
change after it does.

- **Where:** the step 1 "Health and accessibility" card (`src/public/season/steps.js`, the
  `card("Health and accessibility", …)` block). The profile "Contact & health" group
  (`src/public/screens/me.js` `PROFILE_GROUPS`, key `contact`: `dietary`, `allergies`). The
  build crew form (`src/public/screens/build.js` `contactFields`: `dietary`, `allergies`).
  The special request type `accessibility` (`steps.js`, step 7 request type select).
- **What:** an **unticked** checkbox before the fields can be filled, reading for example:
  "I agree to Soft Landing collecting the health information I give here, so camp can keep
  me safe and plan for my needs. Camp leadership sees answers in my application; my pod
  lead sees the dietary and allergy notes in my profile. It is never sold, and I can clear
  it or withdraw at any time. Consumer health data notice." Link to `/health-data/`. Keep
  the fields disabled until it is ticked.
- **Server:** reject non-empty `health_allergies` / `health_needs`
  (`src/core/season-flow.js` validation; `src/api-season-flow.js` save), profile
  `dietary` / `allergies` (`src/core/person-contact.js` `allowed`), build `dietary` /
  `allergies` (`src/api-strike-build.js`), and `accessibility` requests, unless consent is
  recorded.
- **Store:** consent timestamp and notice version, for example `camper_season.health_consent_at`
  and `health_consent_version`, and `camper_profile.health_consent_at` and
  `health_consent_version`.
- **Withdraw:** unticking (or a "Withdraw consent" button) clears the fields and the consent.
- **Sharing outside camp** needs separate consent (NRS 603A.500, RCW 19.373.030(1)(b)). Camp
  shares nothing today; don't add any sharing without a second, separate checkbox.
- **Then** change `/health-data/#optional` to: "Before you add any health information, the
  portal asks you to tick a box agreeing to this notice. Leaving it unticked leaves the
  fields empty." Raise the version.

### 5.2 Agreement to the terms and privacy policy (supports the `/terms/#about` placeholder)
**Done (2026-12-05), portal branch `2027`.** One unticked box at account creation, at the
application ("I am 18 or over, and I agree to…", the 5.10 age statement in the same
sentence) and at payment (with the refund policy). The server refuses each without it and
stores the time, `terms_version` and `privacy_version` on `member_account` (and on
`camper_season` for the application, and in the payment snapshot). Existing accounts are
not stopped at sign-in: their next application or payment asks. Asking again when a
version changes happens at the next application or payment, not at sign-in.
`/terms/#about` now says how the portal asks.

- **Where:** account creation (`src/api-account.js` `register` and its form), the
  application (`src/public/season/app.js`, next to the principles `check(...)`), and step 5
  "Review and pay" (`steps.js` ~504–592, before "Go to secure checkout").
- **What:** an unticked "I agree to the Membership terms and the Privacy policy" checkbox,
  with both linked (`/terms/`, `/privacy/`). Optionally add "I am 18 or over" (5.10).
- **Server:** require it in `register`, the application action and `checkout`.
- **Store:** `member_account.terms_version`, `terms_accepted_at`, `privacy_version`. Put
  `terms_version` in the `season_payment_intent.snapshot`, so each payment records which
  terms applied (useful in a chargeback).
- **When a version changes,** ask again at the next sign-in or payment.

### 5.3 Pod leads and dietary/allergy notes (supports `/privacy/#who-sees`, `/health-data/#who-sees`)
**Done (2026-12-05): kept as the policies describe.** The `src/api-me.js` comment now says
pod leads read dietary and allergy notes for members of pods they lead, and `me.js` says
"Camp admins and your pod lead see these… Your pod lead has them in the pod handbook."
Nothing about who can see what changed. Found while doing it: pod leads also see these
notes on a member's Person page (`/api/person`, the pod lead `private` block), not only in
the handbook. `/health-data/#who-sees` says the pod lead "has them in the pod's private
playa handbook", which is true but not the only place, and `/privacy/#who-sees` says the
same purpose. Decide whether to add "and on your profile in the portal" to both, or to
take the notes off the Person page (`src/api-me.js` `POD_LEAD_PROFILE_FIELDS`).

Three places disagree. `src/api-me.js` (comment above `person()`) says dietary and
allergies "stay admin-only even for a pod lead". `src/api-handbook.js` `podHandbook` gives
pod leads both for their whole pod. `src/public/screens/me.js` tells campers the "Contact &
health" group is "Shared with admins and your pod lead". The policies describe what the
code does: **pod leads see them, in the handbook**. Either keep that and fix the `api-me.js`
comment, or remove `pc.dietary, pc.allergies` from the handbook query and the handbook
render (`src/public/handbook.js`) and update both policies and `me.js`. Decide which.

### 5.4 Retention of profile health notes (supports `/privacy/#retention`, `/health-data/#retention`)
`src/core/retention.js` clears the *application's* health answers after `sensitive_days`.
But it copies `person_contact.dietary` and `allergies` into `camper_profile`, which is kept
indefinitely. The policies say so. The brief suggests deleting health notes after each
event. If camp wants that, add `UPDATE camper_profile SET dietary='', allergies=''` for
identities with no active season after `sensitive_days`, then change both policies.

### 5.5 Deleting and exporting a person (supports `/privacy/#your-choices`, `/health-data/#your-rights`)
There is no deletion or export tool. Requests are handled by hand, and the immutability
triggers (on the payment tables; `ON DELETE CASCADE` reaches only sessions, tokens, events and the photo) make a plain
`DELETE` fail. Build a leadership action that:
- anonymizes an identity: blanks the name, email, phone and contacts in `camper_identity`,
  `identity_contact`, `camper_profile`, `person_contact`, `member_account` and
  `person_photo`, and disables the account;
- keeps `season_ledger`, `camp_financial_entry`, `dues_payment` and `season_statement`
  rows, linked to the anonymized identity;
- produces an export (JSON or CSV) of one person's own data for access requests;
- logs the request and when it was done.

### 5.6 Where the portal links to the policies
Add links to `/privacy/`, `/terms/`, `/refunds/` and `/health-data/` in the portal's
footer or account screens. In the health card, change "Visible to camp leadership" to link
`/health-data/`. In the step 5 donation note and the "Request refund" dialog
(`app.js` ~1239–1265), link `/refunds/`. Use the fixed anchors listed at the top of this file.

### 5.7 Turn on the member gate in production (supports "Other approved campers" in `/privacy/#who-sees`)
`wrangler.toml` sets `CSL_MEMBER_PORTAL = "1"` only under `[env.preview.vars]`. The 2026
production deployment is the open legacy portal ("this deployment is fully open with real
campers in it": `src/api-me.js`). Until production runs with the gate, names and shifts
are visible beyond approved campers, and the policy is wrong. Set it, or retire the open
deployment, before the effective date.

### 5.8 Payment disputes (supports `/refunds/#disputes`)
Nothing in the portal handles disputes. Either record a `debit` in
`camp_financial_entry` by hand when a dispute opens (`POST /api/leadership/finances`), or
handle Stripe's `charge.dispute.created` in the payment adapter.

### 5.9 The Stripe build (supports `/privacy/#payments`, `#cookies`, `/refunds/#bank`, `#how-to-ask`)
- **Hosted Checkout only** (redirect, as the portal already does with `location.assign`).
  No Stripe.js or Elements on camp pages, or the cookie table becomes incomplete.
- **Turn on receipts** (Settings → Customer emails). **Switch off Stripe's automatic
  "donation disclosure"**, which claims 501(c)(3) deductibility.
- **ACH:** confirm seats and record payment only on
  `checkout.session.async_payment_succeeded`, not on `checkout.session.completed` with
  `payment_status: unpaid`. Handle `async_payment_failed` and later returns (reopen the
  balance). This makes "isn't final until it does" true.
- **Refunds** are issued in Stripe to the original method, then recorded in the portal
  (`recordFinance` kind `refund`) and the matching `season_refund` row moved to `paid`.
  Nothing updates `season_refund` today.
- **Refund cut-off:** the portal accepts refund requests at any time (`requestRefund`).
  The policy promises a full refund only until `{dues.deadline}`; requests after that are
  "exceptional". Either show the deadline in the dialog, or flag late requests for
  leadership. (`YEARLY.md` → TO FIX: no Aug 10 cut-off.)
- **Donations via the website** (another workstream): if donors' names or
  "thank me by name" are stored anywhere beyond Stripe, add that to `/privacy/#website`.
  If monthly gifts use a Stripe customer portal, fill the "how to stop" placeholder.

### 5.9b Asking in the portal when you can't come (supports `/refunds/#how-to-ask`)
- Built 2026-12-26: a paid member can ask from My Burn with **I can’t come any more**.
  Leadership decides each request and may refund in full or in part; the request does
  not release the member's shifts or place. The dialog gently says refunds cost camp
  money. **For the attorney and leadership:** the policy promises a full refund just by
  asking until the deadline, so before the deadline these requests must be paid in full,
  whatever the dialog's tone.

### 5.10 Age (supports `/privacy/#age`, `/terms/#age`)
There is no age check. Add "I am 18 or over" to 5.2. Consider collecting birthday as month
and day only (`me.js` `birthday` is a full date), to avoid "actual knowledge" of a minor's
age under COPPA.

### 5.11 The playa copy (supports `/privacy/#security`)
The playa box serves plain HTTP (`src/session.js`). Document the network protections for
the placeholder, and confirm whether account sign-in (`requireAccountHttps`) works there
at all.

### 5.12 Newsletter (supports "no tracking")
**For the attorney:** `/privacy/#website` and the providers table now name Mailchimp and
describe double opt-in (this replaced the provider placeholder and the "we add you by hand"
sentence). Please also confirm two things the policy doesn't say: Mailchimp's confirmation
and unsubscribe pages are its own and may set its cookies (`#cookies` says Stripe's page is
the only place another company's cookies appear), and Mailchimp itself records details such
as the time and IP address of a confirmation.

In Mailchimp, turn off open and click tracking, or add it to
`/privacy/#website` and `#cookies` as tracking in emails.

## 6. Research brief advice not followed, and why

- **"Delete health notes after each event."** Not stated, because the portal keeps profile
  dietary and allergy notes year to year. The policy describes the truth; 5.4 is how to
  change it.
- **A short reason and an appeal when membership is refused or revoked.** Left as a
  placeholder decision for leadership (`/terms/#membership`) rather than promised.
- **Refund requests to "care@ / info@".** Settled policy (YEARLY.md) sends refunds to
  info@, so only info@ is used. care@ stays for consent, harm and safety, and is offered
  for health data requests.
- **A clickwrap checkbox and stored versions.** Built in 5.1 and 5.2 (2026-12-05); the
  terms and the health notice now describe them.
- **Nevada governing law and venue.** Bracketed for counsel, as asked, not asserted.
- **Tax wording.** Kept to `/legal/` until the 501(c)(6) question is settled (2.1).
- **CalOPPA and Nevada 603A applicability** is uncertain in the brief. The policies meet
  both anyway (cheap), without saying that either applies.
- **GDPR.** No compliance programme or representative; GDPR-style practices in plain
  words only (2.9).
- **The Impressum** is not needed (brief §3); `/legal/` covers identity and contact.

## 7. Checks

`npm run check` passes in all three seasons. The policy pages have no inline styles or
scripts, only site.css design tokens, ids fixed in JSON (the build stops if an h2 has
none), and `[DATE]` and version labels on every policy. The footer links to
Privacy, Health data and Legal on every page; Legal lists all four policies. The sitemap includes the four policies (`src/pages/_platform.js`).
