# Monthly site facts (mirror for the Control Plane UX agent)

Source of truth: `src/data/plans.ts` generates the plan-derived keys (`currency`, `plans[]`, `billingInterval`, `trialDays`, `commission`) of `brand/content/facts.json` via `scripts/build-facts.mjs` (`npm run facts:build`; `--check` verifies; `brand:build` and `brand:check` run it first). The other keys are hand-edited. `brand/content/faq.en.json` is shared byte-for-byte with the CP theme.

## Plan ids and flags
- Plan ids are `solo`, `growth`, `scale` (legacy `studio`/`agency` are aliases only: `legacyPlanAlias` in plans.ts; they no longer appear in public copy). Prices are integer USD cents: 999 / 1999 / 4999. Stores 1 / 2 / 10.
- Build flags: `NEXT_PUBLIC_AICC_TRIAL_SIGNUP=open` shows the free-trial sign-up CTA (default OFF); `NEXT_PUBLIC_AICC_COMMERCE_OPEN=true` replaces "Purchases open soon" with "Choose plan" (default OFF); `NEXT_PUBLIC_AICC_STRUCTURED_OFFERS=on` emits Offer JSON-LD (default OFF; when on: 9.99/19.99/49.99 USD, `UnitPriceSpecification` unitCode MON, availability PreOrder unless commerce is open).
- New FAQ ids: q65 (how billing works), q66 (cancel), q67 (after trial), q68 (upgrade/downgrade), q69 (taxes), q70 (commission), q71 (price change). Rewritten: q09, q12, q17, q18, q19, q22, q26, q29, q53, q55, q56, q62, q63. Retired: q20 (-> q66), q27/q28/q54 (-> q26). he/es/ru translations of changed ids were removed (they fall back to English, flagged).

## CP bootstrap / pricing-check
`scripts/pricing-check.mjs` compares the site catalog with `brand/content/facts.json` always. It compares with the Control Plane catalog only when `AICC_BOOTSTRAP_PHP` points at the CP bootstrap file; by default it prints "not compared" (the CP still holds the legacy annual catalog until the CP agent lands the monthly one). Expected CP source: a catalog with ids solo/growth/scale, USD, `price` 9.99/19.99/49.99 (or cents 999/1999/4999) and store limits 1/2/10. Enable the comparison once the CP bootstrap carries it.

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
  "taxes": "may apply depending on location; shown before payment",
  "refundPolicy": "described in the Terms and the refund policy; this file states no refund window",
  "planChange": "an upgrade shows its effective date and the charge before confirmation; a downgrade never silently removes a connected store",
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
