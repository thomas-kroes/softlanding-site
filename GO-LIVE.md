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
- [ ] **One sentence on what the camp is for** (`src/content/donate.json` →
      `disclosure.purpose`). Nevada requires a statement of purpose wherever we ask for
      money.
- [ ] **Attorney review** of the privacy policy, health data notice, membership terms
      and refund policy (`POLICY-REVIEW.md` §2 lists the points to confirm).
- [ ] **Set each policy's effective date** (`[DATE]`) once the above is done.
- [ ] **Nevada filing:** check that the charitable solicitation registration or
      exemption statement was filed with the latest annual list of officers.

## 2. Needs the camp's Stripe login

- [ ] The Stripe account steps in the portal's `GO-LIVE.md` §1 are done.
- [ ] A **restricted key** with Checkout Sessions: Write, for the sandbox.
- [ ] **Customer portal** switched on (Settings → Billing → Customer portal), allowing
      donors to cancel and to update their card. Copy its login link into
      `src/content/site.json` → `donorPortal`.
- [ ] The rest of README → "Moving from a sandbox to the camp's live account": payment
      methods, public details, customer emails, "Donation disclosure" **off**, statement
      descriptor.

## 3. Needs the camp's Cloudflare login

- [ ] `STRIPE_SECRET_KEY` set as a **Secret** on the Pages project: the sandbox key for
      Preview. Redeploy; a secret takes effect from the next deployment.
- [ ] The first deployment with `functions/` in it succeeds, and `/api/donate` answers
      (a plain visit redirects to `/donate/`).
- [ ] Cloudflare Web Analytics is off on the project; the privacy policy says there is
      no analytics.

## 4. Test with the sandbox, on the preview address

None of these has been done in a browser yet.

- [ ] One-time gift with card `4242 4242 4242 4242`: Stripe's page shows the amount, the
      "not deductible" sentence above the pay button, and no bank option; paying lands on
      `/donate/thanks/`.
- [ ] The same with "cover the fee" ticked: the total matches what the donate page showed.
- [ ] A monthly gift: a subscription appears in the Stripe dashboard with the fund in
      its metadata.
- [ ] Apple Pay or Google Pay on a real phone.
- [ ] Leaving Stripe's page without paying returns to `/donate/`.
- [ ] With JavaScript switched off, the form still reaches Stripe.
- [ ] The donor portal link on the thank-you page opens, and a monthly gift can be
      cancelled there.
- [ ] **Does Stripe email a receipt for a one-time gift?** If not, the fix is one
      parameter (`customer_creation=always`); README, "Donations (Stripe)".

## 5. Switching to live

Only after sections 1 to 4.

- [ ] Newsletter provider chosen, with open and click tracking switched **off**; named
      in the privacy policy.
- [ ] The live restricted key in the **Production** secret; redeploy.
- [ ] Merge the pull request.
- [ ] One real gift by a member of leadership; check the receipt wording says nothing
      about tax deductibility; refund it from the Stripe dashboard.

## 6. Every year

- [ ] February: read the four policies against what the camp and the portal actually do
      (`YEARLY.md`), and raise the version of any policy that changes.
