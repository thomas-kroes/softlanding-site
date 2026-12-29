# Before this site goes live with donations and policies

Everything that has to happen between "built" and "the public can give money and read
our policies". Work top to bottom. Tick a box by changing `[ ]` to `[x]` in a commit.

The member portal has its own list, `GO-LIVE.md` in the `CSL-sign-up` repository. Both
sites use the same Stripe account, so do the Stripe account steps there first.

## 1. Facts and decisions the camp owes

- [ ] **Confirm the camp's IRS status** from its determination letter. Every tax
      sentence on the site assumes 501(c)(6).
- [ ] **Fill `src/content/legal.json`:** registered legal name, Nevada business ID, EIN
      (optional to publish), year formed, registered agent, mailing address, and anything
      the accountant wants said about dues.
- [ ] **Fill the policy placeholders.** `POLICY-REVIEW.md` §1 lists each one and what
      fills it; `npm run placeholders` lists what is left.
- [x] **One sentence on what the camp is for** (`src/content/donate.json` →
      `disclosure.purpose`). Nevada requires a statement of purpose wherever we ask for
      money.
- [ ] **Attorney review** of the privacy policy, health data notice, membership terms
      and refund policy (`POLICY-REVIEW.md` §2 lists the points to confirm).
- [ ] **Set each policy's effective date** (`[DATE]`) once the above is done.
- [ ] **Nevada filing:** check that the charitable solicitation registration or
      exemption statement was filed with the latest annual list of officers.

## 1b. Found in the pre-launch review (2026-12-26)

- [ ] **Facts to confirm from the copy pass (2026-12-27).** `YEARLY.md`, "Found in the copy
      pass": three safety statements for a medic, Burning Man's own rules, and the pages that
      disagree with each other.
- [ ] **Copy still to write: 162 placeholders.** `npm run placeholders` prints every one
      with its page; the check prints the count. Where they are: the Guide 120 (Contacts
      15, Build and strike 9, Joining 8; mostly "which", "whether" and "who" questions
      only leadership can answer, and the role addresses on Contacts), the donate page 13
      (what each amount pays for, how much has been raised, supporters), the
      policies and legal page 37 (`POLICY-REVIEW.md`), Palenque Norte 5, the teahouse 3,
      Camp with us 3.
- [ ] **The donate page is not finished.** Beyond its placeholders, leadership should
      read it top to bottom.
- [ ] **Take real card payments.** The live address runs on Stripe's sandbox key while the
      site is being tested, and the donate page says so. Before the domain is connected:
      put the live key in Production (section 5), remove `forms.donateIsTest` from
      `src/content/site.json`, deploy, and make one real gift.
- [ ] **The camp address** reads "Address TBD" everywhere. Fill in `address` in
      `src/content/site.json` after placement (`YEARLY.md` has the row).
- [ ] **The domain switch.** The old site answers on `www.campsoftlanding.co` and the
      bare domain redirects to it; this site uses the bare domain. On launch day: add
      both names as custom domains on the Pages project, add a redirect rule from `www`
      to the bare domain (a `_redirects` file cannot redirect by host name), and check
      the mail records (MX, SPF, DKIM, DMARC) are untouched, or info@ and care@ stop
      working. `_redirects` already covers all 50 paths of the old site's sitemap.
- [ ] **Test shared links again on the real domain.** Do this after the domain switch and
      before announcing the site.
      1. Once the new site answers on `campsoftlanding.co`, change `shareOrigin` in
         `src/content/site.json` to `https://campsoftlanding.co` and deploy. Never change it
         before: link previews would lose their pictures.
      2. In Signal, WhatsApp, iMessage and X, share the home page, `/donate/`, `/teahouse/`
         and one Guide page. Each should show its own picture, title and text.
      3. Share `www.campsoftlanding.co/donate` too: it should end up with the same picture.
      4. If an app still shows the old Squarespace preview, it has kept a copy. Add `?v=2` to
         the link to see the new one, and use Facebook's
         [Sharing Debugger](https://developers.facebook.com/tools/debug/) to clear theirs.
- [ ] **The member portal needs a camp address.** About 280 links here, including
      "Camper sign-in", point at `softlanding-camp.pages.dev`. Decide the name (for
      example `members.campsoftlanding.co`), set it up, and change the portal address
      in `src/content/site.json`. A sign-in page on an unbranded domain looks like
      phishing, and the portal's email links need the same name.
- [ ] **Photo rights and credits.** Confirm the camp may publish every photo in
      `public/assets/img`, and that people who are recognisable agreed.
- [ ] **Not yet checked:** the other two seasons (`applications-open`, `burn-is-near`)
      in a browser, a real screen reader, and the production deploy's own headers and
      404 page.

## 2. Needs the camp's Stripe login

- [ ] The Stripe account steps in the portal's `GO-LIVE.md` §1 are done.
- [ ] A **restricted key** with Checkout Sessions: Write, for the sandbox. The live one also
      needs Charges: Read and Invoices: Read, for the donation total.
- [ ] **Customer portal** switched on (Settings → Billing → Customer portal), allowing
      donors to cancel and to update their card. Copy its login link into
      `src/content/site.json` → `donorPortal`, in place of the sandbox's link (`test_` in it).
- [ ] The rest of README → "Moving from a sandbox to the camp's live account": payment
      methods, public details, customer emails, "Donation disclosure" **off**, statement
      descriptor.

## 3. Needs the camp's Cloudflare login

- [x] `STRIPE_SECRET_KEY` set as a **Secret** on the Pages project itself (the account's
      Secrets Store cannot be read by Pages): the sandbox key for Preview. Redeploy; a secret takes effect from the next deployment.
- [x] The first deployment with `functions/` in it succeeds, and `/api/donate` answers
      (a plain visit redirects to `/donate/`).
- [ ] Cloudflare Web Analytics is off on the project; the privacy policy says there is
      no analytics.

## 4. Test with the sandbox, on the preview address

**Run 2026-12-26 on a local copy against the camp's sandbox.** The browser went from the
form to Stripe's page; test cards were then submitted through Stripe's API. A ticked box
passed that run. A one-time gift was then paid the same way on
the preview itself. Still to do there: type a card in on Stripe's page once.

- [x] One-time gift with card `4242 4242 4242 4242`: Stripe's page shows the amount, the
      "not deductible" sentence above the pay button, and no bank option; paying lands on
      `/donate/thanks/`.
- [x] The same with "cover the fee" ticked: the total matches what the donate page showed.
- [x] A monthly gift: a subscription appears in the Stripe dashboard with the fund in
      its metadata.
- [ ] Apple Pay or Google Pay on a real phone.
- [x] Leaving Stripe's page without paying returns to `/donate/`.
- [x] With JavaScript switched off, the form still reaches Stripe.
- [ ] The donor portal link on the donate and thank-you pages opens, and a monthly gift can be
      cancelled there.
- [ ] **Does Stripe email a receipt for a one-time gift?** If not, the fix is one
      parameter (`customer_creation=always`); README, "Donations (Stripe)".

## Newsletter (Mailchimp)

The sign-up form is built: it posts to `/api/newsletter`, which adds the address to the
Mailchimp audience as **pending**, so Mailchimp emails a confirmation link first. Until the
two secrets below are set, signing up leads to the "didn't go through" page. These steps are
for the mail admin, who holds the Mailchimp login.

- [ ] **Create an API key:** profile icon → **Profile** → **Extras** → **API keys** →
      **Create A Key**. Name it `campsoftlanding.co sign-up` and copy it straight away; it
      is shown only once. It ends in the data centre (such as `-us21`); keep that part.
      The key can do whatever the user who made it can. **A new key expires after a year**,
      and sign-up stops working when it does: note the date in `YEARLY.md`.
- [ ] **Find the audience ID:** **Audience** (pick the right one if there are several) →
      **More options** → **Audience settings** → **Audience ID**.
- [ ] **Set the API key** on the Pages project. Paste it at the prompt, never into a file:

```sh
npx wrangler pages secret put MAILCHIMP_API_KEY --project-name softlanding-site
```

- [ ] **Set the audience ID:**

```sh
npx wrangler pages secret put MAILCHIMP_LIST_ID --project-name softlanding-site
```

      These set Production. To try it on the preview address first, run both again with
      `--env preview` added. Then redeploy; a secret takes effect from the next deployment.
- [ ] **Turn double opt-in on:** **Audience** → **Audience settings** → **Form settings** →
      **Edit** beside the email opt-in settings → double opt-in → save. (The website asks
      for "pending" either way; this covers Mailchimp's own forms.)
- [ ] **Set the audience's mailing address** (Audience settings), which the email footer uses.
- [ ] **Newsletter template:** in Mailchimp, **Content** → **Email templates** → create →
      **Paste in code**, and paste `docs/email/mailchimp.html` from the member portal
      repository (`CSL-sign-up`). Replace `[Newsletter name]` with "Soft Landing Newsletter".
- [ ] **Confirmation email:** edit it in the audience's signup **Form builder**, matching
      the template's look and wording. Check whether it accepts the pasted HTML; Mailchimp's
      help only promises changes to its text and design.
- [ ] **Authenticate the domain:** account menu → **Domains** → verify
      `campsoftlanding.co`, then **Start authentication**. Add the **CNAME** records
      Mailchimp shows in Cloudflare DNS, set to **DNS only**. Today the DNS has no Mailchimp
      DKIM records, so mail sent as `@campsoftlanding.co` fails the domain's DMARC check.
      The domain already has a DMARC record: don't add a second `_dmarc` one.
- [ ] **Switch off open and click tracking:** in each email, **Settings & Tracking** →
      **Edit** → clear **Track opens**, **Track clicks** and **Track plain-text clicks**.
      Do the same for any automated or welcome email. The privacy policy says we don't
      track. Mailchimp may still pass links through its own servers on some accounts.
- [ ] **Test:** sign up on the website with a real address. You should land on "Check your
      email", receive the confirmation, and after clicking its link see the address as
      **Subscribed** in the audience. Sign up again with it: same page, no new email.
      Send a test issue to it and check it reaches the inbox and the unsubscribe link works.

Optional: a Cloudflare rate-limiting rule on `/api/newsletter`, so nobody can use the form to
send confirmation emails in bulk. The built-in protection is light (a hidden field, a
same-site check and a size limit).


## Speaker proposals

The form at `/palenque-norte/speak/` is built and switched off. It needs the member portal to
have the Palenque Norte program (CSL-sign-up, `POST /api/program/proposal`) first.

- [ ] **Make one secret**, at least 32 random characters, and set it in both places. Paste it
      at the prompt, never into a file or a chat:
      `npx wrangler pages secret put PROGRAM_INTAKE_KEY --project-name softlanding-site` here,
      and `CSL_PROGRAM_INTAKE_KEY` on the portal's Pages project (its GO-LIVE.md).
- [ ] In the portal, somebody with the "Palenque Norte program" role opens proposals.
- [ ] Set `site.json` → `forms.speak` to `/api/speak` and fill `speakerCall` (`opens`,
      `closes`, `replyBy`, `lengths`, `days`); update `YEARLY.md`.
- [ ] Send one proposal with a photo from a phone. It must show up in the portal with the
      contact details and the picture. Delete it there with "Not a proposal".
- [ ] The privacy policy says what the form collects and how long it is kept.

## 5. Switching to live

Only after sections 1 to 4.

- [ ] "Newsletter (Mailchimp)" below is done and tested.
- [ ] The live restricted key in the **Production** secret; redeploy.
- [ ] Merge the pull request.
- [ ] `/api/raised` answers with a figure within the hour after the first live gift, and the
      lanterns on the donate page follow it (README, "The donation total"). `null` means
      neither the live Stripe key nor the 2027 portal is in place yet.
- [ ] One real gift by a member of leadership; check the receipt wording says nothing
      about tax deductibility; refund it from the Stripe dashboard.

## 6. Every year

- [ ] February: read the four policies against what the camp and the portal actually do
      (`YEARLY.md`), and raise the version of any policy that changes.
