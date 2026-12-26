# Monthly site facts (mirror for the Control Plane UX agent)

Source of truth: `src/data/plans.ts` generates the plan-derived keys (`currency`, `plans[]`, `billingInterval`, `trialDays`, `commission`) of `brand/content/facts.json` via `scripts/build-facts.mjs` (`npm run facts:build`; `--check` verifies; `brand:build` and `brand:check` run it first). The other keys are hand-edited. `brand/content/faq.en.json` is shared byte-for-byte with the CP theme.

## Plan ids and flags
- Plan ids are `solo`, `growth`, `scale` (legacy `studio`/`agency` are aliases only: `legacyPlanAlias` in plans.ts; they no longer appear in public copy). Prices are integer USD cents: 999 / 1999 / 4999. Stores 1 / 2 / 10.
- Build flags: `NEXT_PUBLIC_AICC_TRIAL_SIGNUP=open` shows the free-trial sign-up CTA (default OFF); `NEXT_PUBLIC_AICC_COMMERCE_OPEN=true` replaces "Purchases open soon" with "Choose plan" (default OFF); `NEXT_PUBLIC_AICC_STRUCTURED_OFFERS=on` emits Offer JSON-LD (default OFF; when on: 9.99/19.99/49.99 USD, `UnitPriceSpecification` unitCode MON, availability PreOrder unless commerce is open).
- New FAQ ids: q65 (how billing works), q66 (cancel), q67 (after trial), q68 (upgrade/downgrade), q69 (taxes), q70 (commission), q71 (price change). Rewritten: q09, q12, q17, q18, q19, q22, q26, q29, q53, q55, q56, q62, q63. Retired: q20 (-> q66), q27/q28/q54 (-> q26). he/es/ru translations of changed ids were removed (they fall back to English, flagged).

## CP bootstrap / pricing-check
`scripts/pricing-check.mjs` compares the site catalog with `brand/content/facts.json` always. It compares with the Control Plane catalog when `AICC_BOOTSTRAP_PHP` points at the CP bootstrap file (`scripts/bootstrap-commercial-products.php` on `feat/monthly-integrated`): it reads ONLY the `$monthly_catalog = array( ... );` block (plan codes solo/growth/scale, `price` 9.99/19.99/49.99, `activation_limit` 1/2/10); the legacy annual block (solo/studio/agency 99/199/499, kept for historical orders) is ignored. Without the variable it prints "not compared".

## Brand kit reconciliation (monthly integration)
`brand/` of this repo is canonical and is copied byte-for-byte into the CP theme (`node scripts/sync-brand-kit.mjs --to <theme>`). Reconciled facts: first paid month starts when the free trial ends; payment grace 7 days (`paymentGraceDays`); upgrade takes effect immediately with a prorated charge; downgrade at the next paid-month boundary; cancel keeps access to the end of the paid month and can be resumed before it ends; taxes are calculated at payment, if applicable; refunds are only "described in the Terms and the refund policy" (no `moneyBackDays`, no window stated). `bannedClaims` are unchanged from the base plus the monthly additions, including `ai-powered` and `no subscription`.
OWNER DECISION PENDING: the positioning line "AI-Powered Product Recommendations That Help eCommerce Businesses Sell More." conflicts with `bannedClaims` ("ai-powered") and `noGenerativeAi`; the home hero eyebrow therefore stays "Available for WooCommerce" and `content:check` enforces that.

## facts.json (exact content used; bannedClaims elided because the copy gates scan this directory)

```json
{
  "schema": 1,
  "notes": "Canonical product facts shared by the marketing site and the Control Plane. Any copy that states one of these must match. Tests compare rendered copy and PHP/TS data against this file. Changing a value here needs owner approval.",
  "currency": "USD",
  "plans": [
    {
      "id": "solo",
      "name": "Solo",
      "price": 9.99,
      "priceCents": 999,
      "stores": 1
    },
    {
      "id": "growth",
      "name": "Growth",
      "price": 19.99,
      "priceCents": 1999,
      "stores": 2
    },
    {
      "id": "scale",
      "name": "Scale",
      "price": 49.99,
      "priceCents": 4999,
      "stores": 10
    }
  ],
  "sameFeaturesOnEveryPlan": true,
  "billing": "monthly",
  "billingInterval": "month",
  "subscriptionsPerAccount": 1,
  "trialDays": 30,
  "trialRequiresPaymentDetails": false,
  "trialAutoConvertsToPaid": false,
  "recurringBilling": true,
  "renewal": "every month until the merchant cancels",
  "cancellation": "future renewals can be cancelled; the plan stays active until the end of the paid month",
  "commission": "none",
  "usageBilling": false,
  "annualPlans": false,
  "taxes": "calculated at payment, if applicable",
  "refundPolicy": "described in the Terms and the refund policy; this file states no refund window",
  "planChange": "an upgrade takes effect immediately with the prorated amount and effective date shown before confirmation; a downgrade takes effect at the next paid-month boundary and never silently removes a connected store",
  "paymentGraceDays": 7,
  "firstPaidMonthStarts": "when the free trial ends",
  "importMonths": 24,
  "attributionWindowHours": 24,
  "attributionCredit": "full order total",
  "insightsMinOrders": 10,
  "dashboardPeriodDays": 30,
  "retentionMonthsPolicy": 12,
  "retentionAutoDeleteToday": false,
  "widgetMaxItems": 5,
  "widgetSurfaces": [
    "product page",
    "cart page"
  ],
  "expiringSoonDays": 30,
  "languages": {
    "website": [
      "en",
      "he",
      "es",
      "ru"
    ],
    "pluginAdmin": [
      "en",
      "he"
    ],
    "askReco": [
      "en",
      "he"
    ],
    "widgetFull": [
      "en",
      "he"
    ],
    "widgetCore": [
      "es",
      "ru",
      "fr",
      "de",
      "ar"
    ]
  },
  "ranking": [
    "co-purchase from completed and processing orders",
    "same category (in stock)",
    "newest in stock",
    "merchant rules applied afterwards"
  ],
  "rules": [
    "pin",
    "exclude",
    "prefer",
    "deprioritize"
  ],
  "ruleSemantics": {
    "pin": "keeps the product near the top",
    "exclude": "never shown; always wins",
    "prefer": "nudges up one place",
    "deprioritize": "nudges down one place"
  },
  "noGenerativeAi": true,
  "noPersonalization": true,
  "askRecoCanChangeSettings": false,
  "askRecoShopperFacing": false,
  "failSoft": "widget hides; WooCommerce related products and cross-sells reappear (default setting, JavaScript needed)",
  "checkoutDependsOnAicc": false,
  "bannedClaims": "[omitted here: the banned-claim regex list lives in brand/content/facts.json; copy that file, not this excerpt]",
  "ukSpellings": [
    "licence",
    "authoris",
    "deprioritis",
    "personalis",
    "organis",
    "recognis",
    "anonymis",
    "customis",
    "behaviour",
    "favour",
    "colour",
    "centre",
    "catalogue"
  ],
  "historicalImport": "optional; explicit merchant opt-in; nothing sent before opt-in; start later from the dashboard",
  "historicalImportOptIn": true,
  "apologeticAllowOnPages": [
    "privacy",
    "terms",
    "refund-policy",
    "data-and-trust",
    "accessibility",
    "dpa"
  ]
}
```
