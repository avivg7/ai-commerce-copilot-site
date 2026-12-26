# Copilt (AICC) monthly billing: legal review package for Release A

**STATUS: APPROVED BY THE OWNER AS WRITTEN (2026-12-26), D1 = OPTION A. APPLIED TO THE LOCAL SOURCES; NOT PUBLISHED, NOT DEPLOYED.** (Original status: proposed, for external legal review.)
Business proposals written in contract language so counsel can mark them up. Nothing here is legal advice or approved text. The counsel-approved V4 texts (`scripts/legal-source/`, `scripts/legal-source-published/`, Site `legal.*` dictionaries) are untouched and remain the only text in force. Do not publish, translate for publication, or rely on any clause below until counsel approves it and the owner authorizes publication in writing.

Prepared 2026-12-26 from branch `feat/monthly-rc` (head c1ef3d3). Full clause drafts this package condenses: `docs/launch/proposed-terms-and-refund-amendment-monthly.md` (C1-C19, clauses 2.x/3.x), `docs/launch/legal-amendments-monthly-billing.md`, `docs/payments-refund-policy-matrix.md`, `docs/launch/monthly-release-scopes.md`.

**Owner business policy (decided):** USD only, monthly prepaid, no annual plan, no sales commission. Solo USD 9.99 / 1 store; Growth USD 19.99 / 2 stores; Scale USD 49.99 / 10 stores; same features in every plan. 30-day free trial, no payment method, never converts to paid automatically. Cancel future renewals any time; paid access kept to the end of the paid period. Mandatory statutory refund and cancellation rights honored. Billing, tax, renewal and cancellation terms disclosed clearly.
**Current technical state:** paid commerce is closed (`AICC_MONTHLY_BILLING_ENABLED` false, `AICC_COMMERCE_OPEN` false, no payment adapter registered). Release A publishes pricing and the free trial only; no charge is possible.

---

## 1. Existing contradictory clauses (published V4 versus monthly pricing)

| # | Page | Current V4 text / claim | Why it conflicts |
|---|---|---|---|
| C1 | Terms 3.1 | "fixed term of 365 days ... a renewal adds 365 days" | Plans are monthly. |
| C2 | Terms 3, 4 (prices) | Prices stated per year | Prices are USD per month. |
| C3 | Terms plan table | Growth "up to 3 stores" | Growth is 2 stores, Scale 10. |
| C4 | Terms 3.3 | "Manual renewal only ... no recurring or automatic billing, and no stored authorization to charge the Merchant again" | Monthly plans renew automatically on authorization. |
| C5 | Terms 3.4 | Expiry arithmetic on 365 days; "AICC does not currently promise advance renewal reminders" | Monthly cycle; renewal reminders are sent. |
| C6 | Terms (plan change) | Change is a separate purchase "with its own 365-day term and its own store slots" | In-plan upgrade/downgrade, billed monthly. |
| C7 | Terms 3A.3 | "Paid plans cannot be bought yet" | Becomes untrue when commerce opens (the no-conversion sentence stays true). |
| C8 | Terms 3A.5 | Cross-refers "Sections 3.1 to 3.4 (the 365-day term and renewal)" | Sections rewritten and renumbered. |
| C9 | Terms 4.2 | Payment wording for a one-off purchase; processor "subject to that processor's own terms" | Needs recurring-authorization clause and named processors. |
| C10 | Terms 4.3 | Placeholder "[VAT/TAX DETAILS IF REQUIRED]" | Must be resolved before any charge. |
| C11 | Terms 4.4 and Refund Policy 1 | "the initial purchase of a plan carries a 14-day money-back guarantee"; later manual renewals not covered | Written for an annual purchase; scope under monthly is the open decision D1. |
| C12 | Refund Policy (Early Access) | "Nothing is charged automatically at the end of Early Access or at any other time" | After opt-in a subscription is charged automatically. |
| C13 | Refund Policy ("Plans and renewal") | "Plans do not renew automatically. Renewal is manual ... nothing to cancel" | Renewals are automatic and cancellable. Also repeats "own 365-day term". |
| C14 | Refund Policy meta title/description | "Refund policy: 14-day money-back guarantee" | Must match the final D1 outcome. |
| C15 | Privacy 2.1, 5 | Trial asks for no payment method; payment-data statements | Still true for trial; paid plans involve a processor. |
| C16 | Privacy 6 and DPA subprocessor table | `[PAYMENT PROCESSOR]` "Not active" | Must name SUMIT and Upay and state status. |
| C17 | Privacy 9 | Retention covers product data only | Add billing/invoice records. |
| C18 | he / es / ru legal pages | Same statements (machine drafts, held) | Re-translate after English approval. |
| C19 | Legacy WooCommerce order mails/checkout reassurance | "Fixed 365-day plan. Renewal is manual." and a 14-day confirmation | Annual-product copy; engine item, not a public page. |

---

## 2. Proposed monthly billing language (Terms)

Bracketed items need counsel [C] or owner [O] input.

**2.1 Subscription.** "A paid plan is a monthly subscription. Solo covers 1 store, Growth covers 2 stores and Scale covers 10 stores. Every plan includes the same features. Prices are in US dollars per month, shown on the pricing page and in the checkout summary before you confirm. The subscription renews every month until you cancel. There is no annual commitment."

**2.2 Authorization of recurring charges.** "A subscription starts only if you choose a plan and confirm by ticking an unticked renewal box that states the amount, the first charge date and the monthly schedule. By confirming, you authorize AICC and its payment provider to charge your payment method each month at the price of your plan then in force until you cancel. A free trial never turns into a paid plan by itself and a trial account is never charged." [C: sufficiency for US state automatic-renewal laws, EU/UK rules, Israeli law.]

**2.3 Billing date and reminders.** "Each month is paid in advance. Later payments are taken on the same day of the month, or the last day of a shorter month. We send a reminder before each renewal [C: lead time and form]. All dates are UTC."

**2.4 Cancellation.** "You can cancel future renewals at any time in My Account. Cancelling stops the next charge. You keep access until the end of the period you have paid for. Cancelling does not by itself entitle you to a refund of the current period, except as the Refund Policy states. Nothing in these Terms limits a cancellation or refund right that the law gives you and that cannot be excluded." [C: replace the last sentence with the specific statutory reference.]

**2.5 Failed payments.** "If a renewal payment fails we tell you and retry. For a grace period of [7 days, O] your plan keeps working. If payment is not made by then, access ends and your stores are disconnected from the plan; your WooCommerce store is not affected and your data is kept as the Privacy Policy states. A payment confirmed late restores access without a new purchase." (Engine behavior to be re-verified before publication.)

**2.6 Plan changes.** "You can move to a plan with more stores at any time; the price difference for the rest of the period and the effective date are shown before you confirm, using the price you have been paying. You can move to fewer stores; if more stores are connected than the new plan allows, we ask you to choose which to keep and never disconnect a store without telling you first."

**2.7 Price changes.** "We may change plan prices. We give at least 30 days' notice by e-mail before a new price applies to your next renewal, and you may cancel before then. A change never applies to a period you have already paid for." [C: notice length, local-law minimums.]

**2.8 Free trial (Terms 3A amended).** Keep 3A.1 to 3A.4 and the sentence that a trial does not convert to a paid plan. Delete "Paid plans cannot be bought yet" only on the day commerce opens. Rewrite 3A.5: "Sections 2.1 to 2.7 and the tax and payment sections apply to paid plans only." Remove fixed December 2026 campaign dates once the rolling trial replaces them [O].

**2.9 Taxes (replaces 4.3 placeholder).** "Prices are in US dollars. Applicable VAT or sales tax is calculated at payment where it applies and shown before you confirm. AICC issues a tax invoice or receipt as the law requires." See section 4.

**2.10 Chargebacks.** "Please contact us before starting a chargeback. A chargeback can pause the account while it is resolved." [C: acceptability of pausing.]

---

## 3. Refund policy alternatives

### 3.1 Common to every option
- Refunds go to the original payment method; timing depends on the bank or card issuer.
- Duplicate or erroneous charges (more than the confirmed price, or two charges for one period) are refunded in full, outside any window. Keep the V4 duplicate-purchase paragraph in substance.
- Mandatory statutory refund, cancellation and withdrawal rights prevail over this policy [C: which apply to a B2B merchant customer in each target jurisdiction; period for processing a valid request].
- Replace the V4 sentence "Nothing is charged automatically at the end of Early Access or at any other time" with: "Nothing is charged to a free trial or Early Access account, and nothing is charged automatically unless you have authorized a paid subscription as described in the Terms."
- Page title and meta description (C14), FAQ answer q56 and the pricing terms block must be aligned to the chosen option.

### 3.2 D1 PREFERRED BUSINESS PROPOSAL (owner): Option A, scoped 14-day first-subscription money-back guarantee
**Subject to legal approval. Not approved. Not decided by counsel.**

| Element | Proposed |
|---|---|
| Who | A merchant account's FIRST paid subscription period, ever. One guarantee per merchant account (not per store, not per plan change, not per re-subscription after cancelling). |
| What is covered | The first monthly payment (the amount actually charged for that first period, including any tax charged on it). |
| Not covered | Renewals (second month onward); upgrade or plan-change payments; re-subscription after a lapse; later paid periods; amounts already refunded. Duplicate/erroneous charges and statutory rights remain refundable under 3.1. |
| Trial | The 30-day free trial does NOT count toward and does NOT start the 14 days. The window starts only when the first paid payment is received and the plan is issued. |
| Window | 14 calendar days from the first payment, counted in UTC. |
| Trigger / how requested | Written request by e-mail to the published support address from the account e-mail, naming the account and payment, sent within the window (a request sent on day 14 UTC is timely even if processed later). |
| Effect | On approval the paid period is ended, access to the paid plan ends on refund (the trial, if still running, is untouched and the account returns to its free state), and no further renewal is charged. |
| Refund method | Full refund of the first payment to the original payment method. |
| Exclusions (carried from V4 Section 5, counsel to retain or revise) | Abuse (for example repeated first-subscription refunds across accounts, or use of the paid plan then refund), chargeback on the same payment, tax and processor limits. |
| Interaction with statutory rights | The guarantee is additional to, and never reduces, any mandatory right. If a statutory right gives more, the statutory right applies. |
| Customers who bought under V4 | Keep V4 terms (see section 5). |
| Price | At USD 9.99 to 49.99 the maximum exposure per customer is one month. |

**Operational honesty counsel must know (provider capability).** SUMIT, the selected provider, has no refund API endpoint: a refund is a manual negative charge (credit) or credit document created by a person in SUMIT/Upay. Whether the provider can report back the refunded amount for a payment, and whether partial or manually made refunds can be read, is unresolved (provider questionnaire Q-refund-readback, BLOCKING). Upay chargebacks may be invisible to AICC (Q11). Consequences: (a) the guarantee must be honored by a documented MANUAL process, not an automatic one; (b) the publicly stated processing time must allow for that; (c) the "automatic" language in the code's refund path is not a promise to customers. The provider is selected, not certified. Commerce will not open before the provider's refund and reconciliation behavior is proven, so Option A cannot be operated until then. Engine behavior today (matrix): a full refund of the first paid term voids the term and ends the entitlement; a partial refund changes nothing; a refund of a later period is flagged for a person.

### 3.3 Remaining alternatives (kept for counsel's decision)
| Option | Sketch | Points to weigh |
|---|---|---|
| A (preferred) | As 3.2 | Closest to V4 and customer expectation; one-month exposure per account; manual refund process. |
| B | First payment refundable within a shorter window (for example 7 days) | Lower exposure; changes a published promise, V4 wording must be retired explicitly. |
| C | No guarantee; statutory rights plus duplicate/erroneous charges only; the free trial is the risk-free evaluation | Cleanest with a 30-day trial; V4 promise withdrawn for new purchases, counsel to say how; weakest conversion message. |
| D | Keep V4 14-day guarantee unchanged for all purchases including a first monthly payment | Simplest to publish; counsel to confirm V4 was drafted to cover a monthly first payment and what happens to renewals. |

**Counsel decision box D1 (leave blank until decided):** Option chosen: ______  Date: ______  Counsel: ______  Owner: ______

---

## 4. Required privacy and payment disclosures

**Payment processors.** SUMIT and Upay named as payment service providers, purpose "taking payments and issuing invoices", status "in use" only on the day the adapter goes live (currently "Not active"). [C: independent controllers or processors; transfer mechanism if data leaves Israel or the EEA.] The provider is selected but NOT certified; its card-storage and tokenization model is unresolved, so the sentences below must not be published until the provider answers.

**Data categories (Privacy 2, 5, 6, 9; DPA schedule).**
- Held by AICC: provider transaction and subscription reference, card brand, last four digits and expiry shown in My Account, amount, currency, date, status, refund and dispute records, invoice references, billing contact and tax details supplied by the merchant.
- Not held by AICC: full card numbers, CVV. Proposed sentence: "AICC does not receive or store full card numbers; card details are entered with the payment provider." [O + provider: verify against the provider's actual tokenization and hosted-page model.]
- Free trial: asks for no payment method (stays true; keep).
- Purpose and basis: contract performance, legal obligation (accounting and tax), fraud prevention [C].
- Retention: "Invoices, payment references and refund records are kept as long as accounting, tax and legal duties require, separately from product data retention." [C: period under Israeli bookkeeping rules and other applicable law.]
- Update the DPA subprocessor schedule and the Privacy recipients table consistently; he/es/ru stay held.

**Tax and invoicing (USD price versus Israeli obligations; flagged for counsel and accountant).**
- A USD price does not by itself remove Israeli VAT or invoicing duties where they apply to the seller or customer. SUMIT/Upay documentation indicates USD charges may be credited in ILS (unresolved).
- Confirm: whether and when VAT is charged and on which customers (Israeli vs non-Israeli); invoice currency (USD, ILS or both) and exchange-rate source and date; who issues the invoice (provider module or AICC) and when; foreign VAT or sales tax registration thresholds (EU, UK, US states); Upay conditions (place of business in Israel, merchant is an Israeli taxpayer).
- Owner facts still open: legal entity name and address, support address, VAT/tax status.
- Checkout already shows plan, stores, USD per month, first charge date and schedule, "taxes calculated at payment if applicable", total, Terms and Privacy links, cancellation sentence and the unticked renewal box; confirmation e-mail repeats them. Counsel to confirm the list is sufficient.

---

## 5. Existing-customer transition provisions

| Group | Proposed position | For counsel |
|---|---|---|
| Free trial (30 days, rolling) | Unchanged; not asked to accept paid terms; no conversion | Confirm no re-acceptance needed. |
| Early Access | Keeps the terms and end date it was granted under; not converted, not re-priced, not charged | Confirm; confirm the Early Access first-paid-purchase guarantee wording (V4 starts the 14 days at first payment, not at Early Access start). |
| Legacy Studio / Agency annual purchasers (365-day) | Keep V4 terms (365 days, manual renewal, 14-day guarantee on that purchase) until their term ends; not converted; no silent conversion to monthly; no annual renewal offered | Confirm and state what happens at term end. |
| New paid customers | The amended terms; acceptance record carries a new legal version id | Existing merchants asked to accept at their next paid action only. |
| Price changes | At least 30 days' e-mail notice before a new price applies to the next renewal; right to cancel before then; never retroactive to a paid period | Confirm minimum notice and form. |
| Silent conversion | None. No plan, price, billing cycle or entitlement of an existing merchant changes without that merchant's explicit action or the notice above | Confirm. |

---

## 6. Publication gating

**Rule: Release A pricing publication stays blocked until the listed legal text is approved.** Public pricing shows monthly USD prices; the following live pages still say 365 days, per year, manual renewal, "no automatic renewal" or an unscoped 14-day guarantee and contradict it. Each must carry approved text before the Release A pricing goes live (or the owner accepts the exception in writing).

| Page (public) | Source | Statement that conflicts with Release A pricing | Needs (section) |
|---|---|---|---|
| /terms/ (Terms of Service) | `terms-of-service.md` 3.1-3.4, 3A.3, 3A.5, 4.2-4.4, plan table | 365-day term, per-year prices, "up to 3 stores", manual renewal only, "Paid plans cannot be bought yet", placeholder VAT text, 14-day guarantee on "initial purchase" | 2.1-2.9, C1-C11 |
| /refund-policy/ | `refund-policy.md` | 14-day guarantee scope, "Nothing is charged automatically ...", "Plans do not renew automatically ... nothing to cancel", 365-day term; meta title | 3, C11-C14 |
| /privacy/ | `privacy-policy.md` 2.1, 5, 6, 9 | No payment processor; no billing-records retention | 4, C15-C17 |
| /data-and-trust/ and DPA | `data-processing-addendum.md` subprocessor table | `[PAYMENT PROCESSOR]` placeholder / "Not active" | 4, C16 |
| /pricing/ and /questions/ (FAQ q56 and refund/renewal answers) | Site `facts.json`, `faq.*.json` | Currently use neutral refund wording ("as set out in the Refund Policy"); "final prices" and "Purchases open soon" wording; must not promise a refund window until D1 is decided | 3, owner re-check of "final" |
| /he/, /es/, /ru/ legal and pricing pages | machine drafts | Mirror the English V4; stay held | C18 |
| CP pricing page, checkout preview, My Account billing panel | Control Plane theme | Link to Terms/Privacy/Refund; checkout stays disabled ("Purchases open soon") | follows the above |

Technical gate: Site `LEGAL-PENDING` counts (`pricing:check` 20, `content:check` 61) must reach 0, or the owner accepts the exception in writing. Publication path after approval: edit `scripts/legal-source/*.md`, run the legal build, re-baseline `scripts/legal-source-published/` through the publication gate (never by hand), update Site dictionaries and `AICC_LM_Legal_Config` version ids, regenerate, then explicit owner authorization. Paid commerce additionally stays closed until the provider's approval is on record, tax readiness and COM-GATE-01 are satisfied (Release B).

---

## 7. Counsel checklist (one page)

Please confirm or decide, in writing:

1. D1: choose Option A (preferred, scoped as in 3.2), B, C or D; confirm the scope fields (first period only, per account, trial not counted, 14 days UTC, e-mail request, exclusions).
2. Statutory rights: which consumer/distance-selling/cooling-off rights apply to merchants in each target jurisdiction and cannot be excluded; exact citation for 2.4 and 3.1; processing period.
3. Automatic renewal: is the unticked box plus pre-charge summary and reminder sufficient (US state ARL, EU/UK, Israel); reminder lead time and form.
4. Price-change notice: 30 days acceptable? right to cancel before the new price.
5. Tax and invoicing: Israeli VAT position, customers outside Israel, USD vs ILS invoice, exchange-rate source, foreign VAT/sales tax thresholds.
6. Processor characterization (SUMIT, Upay): controller or processor, transfer mechanism, privacy and DPA wording; confirm "no card data stored by AICC" only after the provider's model is known.
7. Failed-payment grace (proposed 7 days) and disconnection of stores afterwards; late-payment restoration.
8. Chargebacks: is pausing an account during a dispute acceptable.
9. Manual refund operation (no SUMIT refund API): acceptable disclosed processing time; no automatic-refund promise.
10. Existing customers: Early Access, trial, Legacy Studio/Agency annual terms preserved; no silent conversion; re-acceptance only at next paid action.
11. Retention period for billing records.
12. Remove or replace the fixed December 2026 campaign dates in 3A; keep the no-conversion sentence.
13. Translations (he, es, ru) stay held until English is approved.
14. Approve that "Release A pricing publication stays blocked until the listed legal text is approved" and confirm which pages in section 6 must carry approved text first.

Open owner facts (not counsel decisions): legal entity name and address, support address, VAT/tax status, grace length, and whether "prices are final" may stay on the public page.
