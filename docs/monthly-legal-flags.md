# Legal flags for the monthly model

> **UPDATE 2026-12-26 (Release A legal, owner approval of `docs/launch/LEGAL-REVIEW-PACKAGE-release-a.md` as written, D1 = Option A):** the English `legal.terms` (plans, fees, refunds), `legal.refund.*`, `legal.privacy` (account, retention) and `meta.pages.refund.*` were rewritten to the approved monthly text; the he/es/ru versions of exactly those units were removed so they fall back to the English text (marked `lang="en"`, no unreviewed translation is published). `LEGAL-PENDING` for `legal.*` / `meta.pages.refund.*` and the per-year routing in `pricing:check` are gone (0, and a regression now FAILS the gate). Only the legacy launch-offer pack `ea.*` still reports (12 English findings, not shown on a rolling-trial build). The table below is kept as the record of what was replaced.

Counsel-approved text was NOT edited (`src/data/legal.ts` text, `legal.*` and `meta.pages.refund.*` in every locale). The statements below contradict the approved monthly model and need counsel-approved replacements BEFORE this site is deployed. The only `legal.ts` change is the `LEGAL_REVIEW_KEYS` pointer list (new keys: `home.final.billing`, `home.pricing.confidence.trial`, `common.plan.trial`, `common.plan.renews`, `common.plan.billing`, `pricing.plansSection.note`).

## Release blocker (rendered today on /terms and /refund-policy)
| Key (en.ts) | Current statement | Needed change |
|---|---|---|
| `legal.terms.s.plans.a` / `.b` / `.c` | "A plan lasts 365 days"; prices "per year"; "Growth: up to 3 stores"; "no in-place upgrade ... separate purchase with its own 365-day term" | Monthly term, USD monthly prices ($9.99 / $19.99 / $49.99), Growth = 2 stores, upgrade/downgrade rules (effective date, no silent store removal) |
| `legal.terms.s.fees.a` / `.b` | "per year"; "Renewal is manual. Nothing is charged automatically ... no authorization to charge you again is stored" | Recurring monthly billing authorized by explicit consent, cancel future renewals, taxes shown before payment, failed-payment/grace handling |
| `legal.terms` refund section (`...refunds.a`) | 14-day money-back guarantee | Refund wording the owner approves (the site states no refund window) |
| `legal.refund.*` (title, intro, `s.guarantee`, `s.start`, `s.renewals`, `s.duplicate`, `s.howTo`) | Whole page is the 14-day guarantee on the initial purchase; "later manual renewals aren't covered" | Rewrite for monthly subscriptions, chargebacks, refunds |
| `legal.refund.s.nothingElse` (plans/renewal) | "no in-place upgrade ... 365-day term"; "never renews automatically ... nothing to cancel" | Replace with cancellation of future renewals |
| `meta.pages.refund.title/description` | "Refund policy: 14-day money-back guarantee" | Match the new refund policy |
| `legal.*` he/es/ru | Translations still say per year / 365 days / 14 days | Re-translate after the English text is approved |
| Privacy/payments statements mentioning storing no payment authorization | Check: recurring billing needs the provider to hold a payment token | Counsel to confirm the processor and data-retention wording |

## Public copy with commitments counsel should confirm (FAQ `legalReview: true`)
`q56` (refund policy pointer, "described in the Terms"), `q19`, `q26` (connected store limits), `q29`, `q63`, `q65` (billing), `q66` (cancel keeps access to the end of the paid month), `q68` (upgrade effective date shown before confirming; downgrade never silently removes a store), `q69` (taxes "may apply depending on your location; shown before you pay"), `q71` (price change notice). The upgrade/downgrade UX promises and the price-change notice are product commitments the Control Plane must actually implement.

## Legacy campaign pack (not shown when the rolling trial is the offer)
`src/i18n/ea/*` (Early Access / self-service launch offer) was converted to monthly wording mechanically; it still contains "14-day guarantee" and "manual renewal" style statements in places. Legal review is needed only if a launch-offer build is ever produced again (registration closed 2026-12-24T00:00:00Z; builds at or after 2026-12-31T22:00:00Z ignore the flags).

## Checks
`pricing:check` and `content:check` print LEGAL-PENDING counts (20 and 62) for these strings instead of failing; those lines must drop to 0 once counsel text lands (then remove the PENDING routing).
