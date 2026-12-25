/**
 * THE one place plan prices, store limits and billing terms live (monthly subscription catalog).
 * Accepted values (owner decision, final): Solo $9.99 / 1 store, Growth $19.99 / 2 stores, Scale $49.99 / 10 stores.
 * USD, billed monthly, one subscription per merchant account, the same features on every plan, no commission, no usage billing, no annual plans.
 * A 30-day free trial needs no payment details and never turns into a paid subscription without the merchant's explicit consent.
 *
 * Consumers: the pricing page and cards, Home, FAQ and comparison copy ({priceSolo} / {storesGrowth} tokens in the dictionaries), meta descriptions,
 * structured data (src/lib/jsonld.ts) and the generated brand/content/facts.json (`npm run facts:build`).
 * `npm run pricing:check` verifies these against the accepted values; the Control Plane copy is compared only when a monthly catalog fixture is supplied (see docs/monthly-site-facts.md).
 *
 * Legacy plan names (Studio, Agency) exist only in stored data of earlier merchants. They are never sold and never shown on the marketing site;
 * `legacyPlanAlias` maps an old `?plan=` link to the plan that replaced it so a bookmarked link still lands somewhere sensible.
 */
export const PLANS = [
  { id: "solo", priceCents: 999, price: 9.99, stores: 1, featured: false },
  { id: "growth", priceCents: 1999, price: 19.99, stores: 2, featured: false },
  { id: "scale", priceCents: 4999, price: 49.99, stores: 10, featured: false },
] as const;

export type PlanId = (typeof PLANS)[number]["id"];

export const CURRENCY = "USD";
/** Billing interval: monthly only. */
export const BILLING_INTERVAL = "month";
/** Free trial length in days. No payment details are asked for. */
export const TRIAL_DAYS = 30;
/** No percentage-of-revenue or order commission, and no usage-based billing. */
export const COMMISSION = "none";
/** Months the history import looks back. */
export const IMPORT_MONTHS = 24;
/** Months operational data MAY be kept after access ends (draft policy; see legalReview flags). */
export const RETENTION_MONTHS = 12;

export function planById(id: PlanId) {
  return PLANS.find((p) => p.id === id)!;
}

/** Old `?plan=` values of the previous catalog and the plan that now covers the same store count. Never rendered as a plan name. */
const LEGACY_PLAN_ALIAS: Record<string, PlanId> = { studio: "growth", agency: "scale" };
export function legacyPlanAlias(raw: string | null | undefined): PlanId | null {
  if (!raw) return null;
  if (PLANS.some((p) => p.id === raw)) return raw as PlanId;
  return LEGACY_PLAN_ALIAS[raw] ?? null;
}

/** Money, per language: "$9.99" (en, he), "US$9.99" (es), "$9.99" with "(USD)" added by the caller in ru. Always USD. Cents are shown whenever the amount has them ($9.99, never "$10"). */
export function formatPrice(amount: number, locale: string = "en"): string {
  const hasCents = Math.round(amount * 100) % 100 !== 0;
  const n = new Intl.NumberFormat("en-US", { minimumFractionDigits: hasCents ? 2 : 0, maximumFractionDigits: hasCents ? 2 : 0 }).format(amount);
  return locale === "es" ? `US$${n}` : `$${n}`;
}

/** Suffix that makes the currency explicit where the decision requires it ("$9.99 (USD)" in Russian). */
export function currencySuffix(locale: string): string {
  return locale === "ru" ? " (USD)" : "";
}
