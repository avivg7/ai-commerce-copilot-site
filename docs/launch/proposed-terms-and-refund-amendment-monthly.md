# PROPOSED: Terms of Service and Refund and Cancellation Policy amendment for monthly subscriptions

**STATUS: PROPOSED. FOR EXTERNAL LEGAL REVIEW. NOT APPROVED. NOT PUBLISHED.**
This is a business policy proposal written in contract language so that counsel can mark it up. It is not legal text, it has not been reviewed by counsel, and it must not be published, translated for publication, or relied on by customers until counsel has approved it and the owner has explicitly authorized publication. The counsel-approved V4 texts (`scripts/legal-source/`, `scripts/legal-source-published/`, and the Site `legal.*` dictionaries) are untouched and remain the only live legal text.

Companion documents: `docs/launch/legal-amendments-monthly-billing.md` (the earlier clause-by-clause draft this file consolidates and supersedes for review purposes), `docs/launch/sumit-card-storage-analysis.md`, `docs/launch/sumit-upay-provider-questionnaire.md`.

---

## 0. Cover note for counsel: what we need you to confirm

Owner business policy (decided): USD only; monthly prepaid; no annual commitment; plans Solo USD 9.99 (1 store), Growth USD 19.99 (2 stores), Scale USD 49.99 (10 stores), all with the same features; no Copilt sales commission; 30-day free trial with no payment method and no automatic conversion to a paid plan; cancel future renewals at any time; paid access kept to the end of the paid period after ordinary cancellation; mandatory statutory refund and cancellation rights honored; billing, tax, renewal and cancellation disclosures made clearly.

Please confirm or decide:

1. **The 14-day guarantee** (section 3, decision box D1). Not decided. Options are listed; none is presented as chosen.
2. **Statutory rights**: which consumer and distance-selling rules apply to a merchant (B2B) customer in each target jurisdiction, whether any cooling-off or cancellation right cannot be excluded, and the exact statutory wording to cite instead of the generic sentence in 2.4.
3. **Automatic renewal consent**: whether the unticked consent box plus the pre-charge summary meets the renewal-disclosure laws you consider applicable (including any US state automatic renewal laws and EU/UK rules), and the lead time and form of renewal reminders.
4. **Price-change notice** (30 days) and the right to cancel before a new price applies.
5. **Tax and invoicing** (section 5): whether the seller must charge Israeli VAT, to whom, and how a USD price is invoiced; foreign VAT or sales tax registration thresholds; invoice timing.
6. **Payment processor characterization** (section 6): independent controller versus processor for SUMIT and Upay, and the privacy notice wording. The provider's card-storage model is itself unresolved (see the provider questionnaire), so section 6 must not be published until the provider answers.
7. **Failed-payment grace length** (proposed 7 days) and what happens to store connections afterwards.
8. **Chargebacks**: whether pausing an account during a dispute is acceptable.
9. **Early Access and legacy purchasers** (section 7): what happens to people who bought, or were promised, the V4 terms (annual Studio/Agency, 365 days, 14-day guarantee).
10. **Translations**: he, es, ru legal texts stay machine drafts held from publication until the English text is approved.

Open owner facts still needed (not counsel decisions): the legal entity name and address in the pages, the support address, the VAT or tax status, and the grace length. See `docs/launch/legal-facts-form.md`.

---

## 1. What the live V4 text says that this proposal would replace

| # | V4 location | V4 statement (summary) | Conflict with the monthly model | Proposed replacement |
|---|---|---|---|---|
| C1 | Terms 3.1 | Fixed term of 365 days; renewal adds 365 days | Plans are monthly | 2.1 |
| C2 | Prices in Terms 3 and 4 | Prices stated "per year" | Prices are per month | 2.1 |
| C3 | Terms 3.2 / plan table | Growth is "up to 3 stores" | Growth is 2 stores; Scale is 10 | 2.1 |
| C4 | Terms 3.3 | Manual renewal only; no recurring billing; no stored authorization to charge again | Plans renew automatically on authorization | 2.2 |
| C5 | Terms 3.4 | Expiry and renewal arithmetic on 365 days; no advance reminders promised | Monthly cycle; reminders are sent | 2.3 |
| C6 | Terms plan-change paragraph | No in-place upgrade; a change is a separate purchase with its own 365-day term | In-plan upgrade and downgrade, per month | 2.6 |
| C7 | Terms 3A.3 | "Paid plans cannot be bought yet" | Becomes untrue when commerce opens; the no-conversion sentence stays | 2.8 |
| C8 | Terms 3A.5 | Cross-references Sections 3.1 to 3.4 | Renumbered | 2.8 |
| C9 | Terms 4.2 | Payment wording for a one-off purchase | Recurring authorization, processors | 2.2, 6 |
| C10 | Terms 4.3 | Placeholder "[VAT/TAX DETAILS IF REQUIRED]" | Must be resolved before any charge | 5 |
| C11 | Terms 4.x and Refund Policy 1 | 14-day money-back guarantee on the initial purchase; later manual renewals not covered | Written for an annual purchase; **owner/counsel decision** | 3 (box D1) |
| C12 | Refund Policy, Early Access part | "Nothing is charged automatically at the end of Early Access or at any other time" | After opt-in a subscription is charged automatically | 3.3 |
| C13 | Refund Policy, "nothing else" section | "never renews automatically ... nothing to cancel" | Renewals can be cancelled | 2.4, 3 |
| C14 | `meta.pages.refund.title/description` | "Refund policy: 14-day money-back guarantee" | Must match the final policy | 3 |
| C15 | Privacy 2.1 and 5 | Trial asks for no payment method; payment data statements | Still true for the trial; paid plans involve a processor | 6 |
| C16 | Privacy 6 (recipients) | No payment processor | Add SUMIT and Upay when live | 6 |
| C17 | Privacy 9 (retention) | Product data retention only | Add billing records retention | 6.3 |
| C18 | he, es, ru legal pages | Same as the English statements | Re-translate after approval | held |
| C19 | Legacy WooCommerce order mails and checkout reassurance | "Fixed 365-day plan. Renewal is manual." and a 14-day confirmation | Tied to the annual products | engine integrator item |

---

## 2. Proposed Terms of Service amendment

**2.1 Subscription (replaces C1, C2, C3).** "A paid plan is a monthly subscription. Solo covers 1 store, Growth covers 2 stores and Scale covers 10 stores. Every plan includes the same features; the plans differ only in the number of stores. Prices are stated in US dollars per month on the pricing page and in the checkout summary, before you confirm. The subscription renews every month until you cancel it. There is no annual commitment and no sales commission."

**2.2 Authorization of recurring charges (replaces C4, part of C9).** "A subscription starts only if you choose a plan and confirm, by ticking an unticked renewal box that states the amount, the first charge date and the monthly schedule. By confirming, you authorize AICC and its payment provider to charge the payment method you provided each month, at the price of your plan then in force, until you cancel. A free trial never turns into a paid plan by itself and we never charge a trial account."

**2.3 Billing date, prepayment and reminders (replaces C5).** "Each subscription month is paid in advance. The first payment starts the first monthly period; later payments are taken on the same day of the month, or on the last day of a shorter month. We send a reminder before each renewal [COUNSEL: lead time]. All dates are in UTC."

**2.4 Cancellation (new).** "You can cancel future renewals at any time in My Account. Cancelling stops the next charge. You keep access to the plan until the end of the period you have already paid for. Cancelling does not by itself entitle you to a refund of the current period, except as the Refund and Cancellation Policy states. Nothing in these Terms limits any cancellation or refund right that the law gives you and that cannot be excluded by agreement." [COUNSEL: replace the last sentence with the specific statutory reference.]

**2.5 Failed payments (new).** "If a renewal payment fails we tell you and retry. For a grace period of [7] days [OWNER] your plan keeps working. If payment is not made by the end of the grace period, access ends and your stores are disconnected from the plan; your WooCommerce store is not affected and your data is kept as the Privacy Policy states. If the payment is confirmed late, we restore access without a new purchase [see engineering note E1]."

**2.6 Plan changes (replaces C6).** "You can move to a plan with more stores at any time; the price difference for the rest of the current period and the effective date are shown before you confirm. The price difference uses the price you have been paying, not a later list price. You can move to a plan with fewer stores; if more stores are connected than the new plan allows, we ask you to choose which to keep, and we never disconnect a store without telling you first."

**2.7 Price changes (new).** "We may change plan prices. We give at least 30 days' notice by e-mail before a new price applies to your next renewal, and you may cancel before then. A change never applies to a period you have already paid for." [COUNSEL: length, local-law minimums.]

**2.8 Free trial (amends Terms 3A; replaces C7, C8).** Keep 3A.1 to 3A.4 and the sentence that a trial does not convert into a paid plan. Delete "Paid plans cannot be bought yet" on the day commerce opens. Rewrite 3A.5: "Sections 2.1 to 2.7 and the tax and payment sections apply to paid plans only." Remove the fixed December 2026 dates once the rolling trial replaces the campaign wording [OWNER].

**2.9 Existing customers.** Early Access, trial and any historical Studio or Agency entitlements keep the terms under which they were granted until they end; they are not converted or re-priced by this amendment. See section 7.

---

## 3. Proposed Refund and Cancellation Policy amendment

**3.1 Cancellation.** As 2.4. Cancel in My Account; the cancellation takes effect for the next renewal; access runs to the end of the paid period.

**3.2 Statutory rights.** "We comply with the mandatory refund, cancellation and withdrawal rights that apply to you under the law of your country. Where such a right applies it prevails over anything in this policy, and we will process a valid request within [COUNSEL: period] to the original payment method."

**3.3 Charges, not automatic without consent.** Replace the V4 sentence "Nothing is charged automatically at the end of Early Access or at any other time" with: "Nothing is charged to a free trial or Early Access account, and nothing is charged automatically unless you have authorized a paid subscription as described in the Terms."

**3.4 Duplicate and erroneous charges.** "If we charge you twice for the same period, or charge an amount that is not the price you confirmed, we refund the excess to the original payment method." (Keep the V4 duplicate-purchase paragraph in substance.)

**3.5 Refund method and timing.** "Refunds go back to the original payment method; the time it takes to appear depends on your bank or card issuer."

**3.6 Chargebacks.** "Please contact us before starting a chargeback so we can fix the problem. A chargeback or payment dispute can pause the account while it is resolved." [COUNSEL]

### DECISION BOX D1: the 14-day money-back guarantee (OPEN, owner and counsel)

The V4 text promises a 14-day money-back guarantee on the initial purchase of a plan, written when plans were annual. Under the monthly model it is not decided whether, for how long, or for whom it applies. This document does **not** keep it, remove it, or reinterpret it. Until a decision is recorded below, the public pages, which still carry V4, are the only text in force, and paid commerce stays closed. The current pricing page and FAQ use neutral wording ("as set out in the Refund Policy") so any option below can be stated truthfully.

| Option | Wording sketch | Points to weigh |
|---|---|---|
| A | First monthly payment of a new paid subscription refundable on request within 14 days of that payment; renewals refundable only for duplicate or erroneous charges and statutory rights | Closest to V4 and to customer expectations; a monthly price makes the cost small; abuse risk is one month per customer |
| B | First monthly payment refundable within a shorter window (for example 7 days) | Lower exposure; changes a published promise, so existing wording must be retired explicitly |
| C | No guarantee; only statutory rights and duplicate or erroneous charges; the free trial is the risk-free evaluation | Cleanest with a 30-day trial; the V4 promise must be withdrawn for new purchases and counsel must say how |
| D | Keep the V4 14-day guarantee unchanged for all purchases, including a first monthly payment | Simplest to publish; confirm it was drafted to cover a monthly first payment and what happens to renewals |

Decision recorded here once made (do not fill in before approval): ______________________  Date: ________  Owner: ________  Counsel: ________

Whatever is chosen: (i) say whether it applies to customers who bought under V4 (annual plans, Early Access) and keep their terms if they bought before the change; (ii) update the page title and meta description (C14); (iii) align the FAQ answer `q56` and the pricing terms block.

---

## 4. Disclosures required at the point of purchase

Counsel to confirm the list. The checkout summary and pricing page already show: plan, store count, price in USD per month, billing frequency, first charge date and the following dates, "taxes calculated at payment if applicable", the total due, a link to Terms and Privacy, the cancellation sentence, and the unticked renewal consent box. A confirmation e-mail repeats them with the cancellation instructions. While commerce is closed the checkout preview is disabled and says "Purchases open soon".

---

## 5. Tax and invoicing notes (USD price versus Israeli obligations)

- Prices are stated in US dollars. **A USD price does not by itself remove Israeli VAT or Israeli invoicing duties** where they apply to the seller or the customer, and the provider may credit the seller in ILS (SUMIT and Upay documentation indicates USD charges are credited in ILS; unresolved in the questionnaire). Counsel and the accountant must confirm: whether and when the seller charges Israeli VAT; the treatment of customers outside Israel; the exchange rate source and date for ILS invoices; whether the invoice is issued in USD, ILS or both; and who issues it (the provider's invoicing module or AICC).
- Proposed sentence (Terms 4.3): "Prices are in US dollars. Applicable VAT or sales tax is calculated at payment where it applies and shown before you confirm; it is added to the price shown. AICC issues a tax invoice or receipt as the law requires."
- Registration for foreign VAT or sales tax (EU, UK, US states) is a separate question for counsel and the accountant; none is assumed.
- Until the seller's tax status and the invoice flow are confirmed, paid commerce must not open (it is also a Release B gate, `docs/launch/monthly-release-scopes.md`).

---

## 6. Privacy notice additions for payment processor data

6.1 **Recipients (Privacy 6).** Add SUMIT and Upay as payment service providers, purpose "taking payments and issuing invoices", status "in use" only on the day the adapter goes live. [COUNSEL: independent controller or processor; transfer mechanism if data leaves Israel or the EEA.]

6.2 **What we hold (Privacy 2 and 5).** "AICC does not receive or store full card numbers. We keep the provider's reference for the transaction and subscription, the card brand, last four digits and expiry shown in My Account, the amount, the date and the status." [OWNER and provider: confirm this against the provider's tokenization model; card storage is unresolved.] The sentence that the free trial asks for no payment method stays.

6.3 **Retention (Privacy 9).** "Invoices, payment references and refund records are kept as long as accounting, tax and legal duties require, separately from the product data retention described above." [COUNSEL: period under Israeli bookkeeping rules.]

6.4 **Legal basis and purpose.** Contract performance and legal obligation for billing; fraud prevention. [COUNSEL]

6.5 Update the data processing addendum schedule of sub-processors consistently.

---

## 7. Customers on earlier terms

| Group | Position proposed | For counsel |
|---|---|---|
| Free trial (30 days, rolling) | No change; not asked to accept paid terms | Confirm no re-acceptance needed |
| Early Access | Keeps its terms and end date; no conversion | Confirm |
| Historical Studio or Agency purchasers (annual) | Keep the V4 terms they bought under until their term ends; not converted, not re-priced | Confirm and say how renewal of an annual plan is handled (none is offered) |
| New paid customers | These amended terms | Acceptance record version id must change; existing merchants are asked to accept at their next paid action |

---

## 8. Application checklist after approval (not done)

1. Counsel approves English text and decision D1 is recorded.
2. Edit `scripts/legal-source/*.md`, run the legal build, re-baseline `scripts/legal-source-published/` through the normal publication gate (never by hand).
3. Update Site `legal.*` and `meta.pages.refund.*`, regenerate the Site; the `LEGAL-PENDING` counts in `pricing:check` (20) and `content:check` (61) must drop to 0.
4. Re-translate he, es, ru; machine drafts stay held until reviewed.
5. Update `AICC_LM_Legal_Config` version ids and acceptance records.
6. Remove the neutral refund wording keys in `facts.json` only when D1 is chosen, and mirror on the Site.
7. Owner gives explicit publication authorization.

Engineering note E1 (late payments): the billing engine must reconcile a payment confirmed after the grace period so a paying customer is not left disabled; the Terms sentence in 2.5 depends on that behavior and must be re-checked against the shipped engine before publication.
