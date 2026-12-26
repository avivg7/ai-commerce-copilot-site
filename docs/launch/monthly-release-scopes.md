# Monthly billing: the two release scopes

Docs only. Nothing here is deployed, pushed or activated. Both scopes share one code base and one test infrastructure; they differ in which switches are on.

## Shared code and tests (no duplicate implementation)

* Catalog (`pv-2026-12-monthly-1`: Solo 9.99 / 1 store, Growth 19.99 / 2, Scale 49.99 / 10; USD, monthly) lives once in the Site `src/data/plans.ts` / `brand/content/facts.json` and the CP `AICC_LM_Plan_Catalog`; `pricing:check` and the CP bootstrap-script comparison keep them equal.
* Brand kit: Site `brand/` is canonical; the CP theme `assets/brand/` is a byte copy (`node scripts/sync-brand-kit.mjs --verify <theme> --strict`).
* Browser tests: `tests/browser/monthly-release-a.mjs` (this branch) covers Release A and also pins the Release B boundary (checkout stays disabled with no provider adapter).

## Release A: pricing, positioning and UI with commerce DISABLED

What ships: the monthly price cards and copy (Solo, Growth, Scale), the approved headline and supporting copy, "Smarter Recommendations. One Simple Monthly Price.", the 30-day free trial without a payment method and without automatic conversion, the My Account billing panel (read-only states), and the disabled checkout preview ("Purchases open soon"). No payment, no recurring billing, no entitlement transition.

Commits (CP, branch `feat/monthly-integrated` plus `feat/monthly-copy`): the Monthly UX line `0e09163`, `5496ae6`, `1ae613a`, `e531c78` (merge `c4250b5`); catalog in the bootstrap script and launch gate `6e7d05a`; kit adoption `780dfed`; catalog regeneration `78c7e20`; tests and docs `c38f08b`, `46e707e`, `9fd147f`; then the `feat/monthly-copy` commits (headline, supporting copy, pricing baselines, billing-panel honesty fix, browser tests, these docs). Site, branch `feat/monthly-site`: `02b7ed2`, `ef6f9d9`, `d5696c9`, `45a8395`, `1e084b4`, `2787161`, `47cc91b`, `88a5274`, `4f65f60`, then the `feat/monthly-site` commits of this round (hero headline, token fix, EA snapshot, docs, screenshots).

Note: the billing engine commit `50bd61f` (default OFF) is already in `feat/monthly-integrated`. It is inert unless `AICC_MONTHLY_BILLING_ENABLED === true`, so Release A may include it only with that constant absent; if the owner prefers a Release A with no engine code at all, the ancestor must be split out first (not done).

Flags and state for Release A (all must hold): `AICC_MONTHLY_BILLING_ENABLED` absent; `AICC_COMMERCE_OPEN` not true; no provider in `AICC_PAY_ENABLED_PROVIDERS`; Site built with `NEXT_PUBLIC_AICC_COMMERCE_OPEN` unset (closed build: `AICC_BASE_PATH="" SITE_URL=https://www.copilt.org npm run build`); trial sign-up mode as the owner chooses (the browser test runs open, off and paused). The Site journey page `/get-started/` is linked from the CP pricing page and is a Site-exported page served by the edge: build the Site with the self-service constant so it exists, or the "See how it works" link 404s (the CP fixture and the plain closed export both lack it).

Deploy prerequisites: (1) approved legal text for the pages that currently say 365 days, per year, manual renewal and 14 days; see `docs/launch/proposed-terms-and-refund-amendment-monthly.md` (PROPOSED, not approved). The Site `LEGAL-PENDING` counts must be 0 (or the owner accepts the exception in writing); (2) owner facts (legal name, address, support address); (3) he/es/ru: English fallbacks are flagged, machine drafts stay held; (4) explicit deployment authorization from the owner.

Deploy window: UTC minute 18-24 or 48-54 of an hour, never hours 02-03 UTC. Pre-deploy: run the focused sets (brand_kit_parity, content_consistency, monthly_ux_*, p40, launch_offer_pricing, signup_pages, launch_ux, structured_data_gate, i18n, us_english) and the browser script. Post-deploy: `curl` /pricing/ and / for the headline, confirm no purchase link, run the browser script against the public URL with a read-only subset.

Rollback: `sudo aicc-rollback-release --kind cp` on the host (restores the previous CP release; the Site is static and reverts with its previous export). No database change is part of Release A.

## Release B: paid commerce activation (BLOCKED)

What ships: a payment adapter for SUMIT + Upay that has passed the provider's acceptance, recurring monthly billing, and the entitlement transitions (paid, past due, cancelled, expired, late-capture reconciliation, upgrade proration from the contractual price snapshot, refunds).

Code, from branches not in this scope: `feat/monthly-correctness` (5 commits: late verified capture reconciled once `f72dc7a`; upgrade proration from the contracted snapshot `c810e47`; replay and concurrency tests `2f49c32`; legacy entitlement preservation `da86710`; monthly WooCommerce line pricing only when switch, commerce, allow-list and provider evidence all hold `56902b7`) and `feat/monthly-provider` (SUMIT sandbox adapter `7584b8b`; the production adapter stays unregistered). Engine base `50bd61f` is shared with Release A.

Blocked on all of: (1) provider evidence: answers to the SUMIT/Upay questionnaire (Q1-Q6, Q10-Q12, Q17-Q20), capture and refund proof fields, card-storage model; (2) the provider's acceptance sign-off (not yet obtained) and a sandbox acceptance run; (3) tax and invoicing readiness (section 5 of the legal proposal); (4) legal approvals (Terms, Refund Policy, Privacy, DPA, decision D1); (5) COM-GATE-01 satisfied (not bypassed): payment-amount authorization, provider capture proof, owner approvals; (6) explicit owner activation. Activation steps (owner-run, later): set `AICC_MONTHLY_BILLING_ENABLED = true`, register and allow-list the production adapter, open `AICC_COMMERCE_OPEN`, build the Site with the commerce flag; each with its own approval. Rollback of B: set the constants back (engine OFF restores every legacy path; no schema change), then `sudo aicc-rollback-release --kind cp` if code must go back; refund handling for charges already taken is a manual provider operation.

What is not done by this round: no push, no deploy, no secrets, no live provider call, no entitlement change.
