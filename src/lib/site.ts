import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";
import { localePath, type RouteId } from "./routes";
import { BASE_PATH, withBase } from "./basePath";

/**
 * Build-time site origin for canonical URLs, hreflang, sitemap and Open Graph. No trailing slash.
 * The canonical public host is https://www.copilt.org (owner decision 2026-10-19); the apex copilt.org only redirects to it.
 * `npm run seo:check` fails if a build uses any other origin.
 */
export const SITE_URL = (process.env.SITE_URL || "https://www.copilt.org").replace(/\/+$/, "");

export { BASE_PATH, withBase };

export function absoluteUrl(locale: Locale, route: RouteId = "home"): string {
  return `${SITE_URL}${localePath(locale, route)}`;
}

/**
 * Absolute URL of a page that exists only on the commerce origin (WordPress), in the page language: `${SITE_URL}[/<locale>]<path>`. Same host as the site
 * (the edge routes the path to WordPress), so it is never an apex hop and never resolved inside this build (link-check treats it as external, seo:check as
 * handed to WordPress). English unprefixed.
 */
export function wordpressUrl(locale: Locale, path: string): string {
  return `${SITE_URL}${locale === DEFAULT_LOCALE ? "" : `/${locale}`}${path}`;
}

/**
 * The English account URL: the single "Get started" / "Sign in" destination (the account area on the commerce site, WordPress).
 * Overridable at build time (NEXT_PUBLIC_AICC_ACCOUNT_URL stays the ENGLISH base). Same canonical host as the site, so the link is
 * never an apex-to-www redirect hop. Do not link to this constant directly: use getStartedUrl(locale) / planUrl(plan, locale).
 * The default is `${SITE_URL}/my-account/`, NOT a hard-coded production host: a stage build (SITE_URL=https://stage.copilt.org) must keep its visitors on the staging
 * host (found on the real staging host: every Sign in / Get started / plan button of the stage build pointed at https://www.copilt.org/my-account/). For the production build
 * (SITE_URL unset or https://www.copilt.org) the value is unchanged: https://www.copilt.org/my-account/.
 */
const ACCOUNT_URL_EN = process.env.NEXT_PUBLIC_AICC_ACCOUNT_URL || `${SITE_URL}/my-account/`;

/**
 * The account area is language-prefixed on the Control Plane (/he/my-account/, handled by AICC_LM_I18n), and the prefix wins over the
 * aicc_lang cookie, so a Hebrew visitor lands on the Hebrew account pages. English stays unprefixed (there is no /en/).
 * The prefix goes after the origin and any base path of the account URL, i.e. directly before its last path segment (the account page):
 *   https://www.copilt.org/my-account/            -> https://www.copilt.org/he/my-account/
 *   https://shop.example.com/wp/my-account/?x=1   -> https://shop.example.com/wp/he/my-account/?x=1
 * An account URL with no path segment gets the prefix as its only segment. Query and hash are kept.
 */
export function localizeAccountUrl(base: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return base;
  const m = /^((?:[a-z][a-z0-9+.-]*:)?\/\/[^/?#]*)?([^?#]*)([?#].*)?$/i.exec(base)!;
  const [, origin = "", path = "", tail = ""] = m;
  const segs = path.split("/"); // "/wp/my-account/" -> ["", "wp", "my-account", ""]
  let last = segs.length - 1;
  while (last > 0 && segs[last] === "") last--;
  if (last <= 0) return `${origin}/${locale}/${tail}`; // no path segment: "https://x" or "https://x/"
  segs.splice(last, 0, locale);
  return `${origin}${segs.join("/")}${tail}`;
}

/** The "Get started" / "Sign in" / "Account" destination for a page language. */
export function getStartedUrl(locale: Locale): string {
  return localizeAccountUrl(ACCOUNT_URL_EN, locale);
}

export type PlanId = "solo" | "growth" | "scale";

/** Account URL (in the page language) with the chosen plan as a query hint. */
export function planUrl(plan: PlanId, locale: Locale): string {
  const url = getStartedUrl(locale);
  const hash = url.indexOf("#");
  const head = hash === -1 ? url : url.slice(0, hash);
  const frag = hash === -1 ? "" : url.slice(hash);
  return `${head}${head.includes("?") ? "&" : "?"}plan=${plan}${frag}`;
}

/**
 * Purchasable-price structured data switch (OWNER DECISION, final). schema.org Offer / AggregateOffer / price / priceCurrency / `offers` on
 * SoftwareApplication must NOT be published until real public checkout and a real payment gateway are live. Default OFF: JSON-LD carries no
 * plan prices (the visible pricing is untouched). Turn on at build time ONLY when checkout is live: NEXT_PUBLIC_AICC_STRUCTURED_OFFERS=on.
 * `npm run seo:check` fails on any Offer/price schema in a built page while this is off; `npm run launch:check` prints the state.
 * The Control Plane has the matching switch (constant AICC_STRUCTURED_DATA_OFFERS, theme inc/seo.php). Documented in docs/cutover/runbook.md.
 */
export const STRUCTURED_OFFERS = process.env.NEXT_PUBLIC_AICC_STRUCTURED_OFFERS === "on";

/**
 * COMMERCIAL CHECKOUT OPEN switch (round 3, "pre-commercial truth"). The public website goes live BEFORE anything can be bought: no payment gateway, no mail provider, no legal and business facts yet.
 * "The site is live" and "checkout is open" are different states. This is the Site build's mirror of the Control Plane owner fact AICC_COMMERCE_OPEN (the CP decides at run time and fails closed; this static
 * build cannot ask it, so the two are set together at launch, see docs/cutover/pre-commercial.md). Default CLOSED: unset or anything but exactly "true".
 * Closed: no plan button, band or suggestion on this site promises a purchase ("Purchases open soon" instead), and a contact address is offered for questions. Open: the buttons that choose a plan.
 * `npm run launch:check` prints the state; `npm run test:public-truth` proves the closed build is clean.
 */
export const COMMERCE_OPEN = process.env.NEXT_PUBLIC_AICC_COMMERCE_OPEN === "true";
/**
 * FREE-TRIAL SIGN-UP OPEN switch (monthly model). The 30-day free trial needs no payment details, so "the trial can be started" and "purchases are open" are different states.
 * NEXT_PUBLIC_AICC_TRIAL_SIGNUP exactly "open" = the plan cards, hero and closing bands carry a real "Start free trial" link to the Control Plane sign-up ({CP}/start/?plan=<id>, language-prefixed).
 * Anything else (unset, "on", "true") = the default: no sign-up link is published; the page says the trial sign-up opens soon. The Control Plane decides at run time and fails closed, so set this only together
 * with its sign-up switch (docs/cutover/pre-commercial.md). It never opens paid checkout: that stays NEXT_PUBLIC_AICC_COMMERCE_OPEN.
 */
export const TRIAL_SIGNUP_OPEN = process.env.NEXT_PUBLIC_AICC_TRIAL_SIGNUP === "open";
/** The address offered for questions while purchases are not open (the mailbox the owner named for this period; the same string as the Control Plane's AICC_LM_Commerce_State::PRE_COMMERCIAL_CONTACT). */
export const PRE_COMMERCIAL_CONTACT = "support@copilt.org";

/**
 * Legal review gate. Draft notices on the legal pages stay visible until a person with legal authority has approved the
 * text AND the build sets NEXT_PUBLIC_LEGAL_REVIEW_APPROVED=true. Supplying the company values does NOT hide them.
 * NEXT_PUBLIC_LEGAL_DRAFT_NOTICE=off only hides the pills (for screenshots); `npm run launch:check` still fails without approval.
 */
export const LEGAL_REVIEW_APPROVED = process.env.NEXT_PUBLIC_LEGAL_REVIEW_APPROVED === "true";
export const LEGAL_DRAFT_NOTICE = !LEGAL_REVIEW_APPROVED && process.env.NEXT_PUBLIC_LEGAL_DRAFT_NOTICE !== "off";

/**
 * Machine-translation disclosure on the he / es / ru legal pages ("this is a draft translation, not reviewed by native speakers, English prevails").
 * It is a SEPARATE statement from the English legal approval: counsel approving the English text says nothing about the Hebrew, Spanish and Russian drafts,
 * so approving the English text must NOT remove it (it used to disappear with LEGAL_DRAFT_NOTICE). It goes away only when a native-speaking legal reviewer has
 * approved the translations AND the build says so: NEXT_PUBLIC_LEGAL_TRANSLATIONS_REVIEWED=true. NEXT_PUBLIC_LEGAL_DRAFT_NOTICE=off (screenshots) does not hide it.
 * `npm run launch:check` reports it, `npm run test:approved` asserts it is still published on an approved build.
 */
export const LEGAL_TRANSLATIONS_REVIEWED = process.env.NEXT_PUBLIC_LEGAL_TRANSLATIONS_REVIEWED === "true";

/** Owner-supplied values. Unset means the page renders one plain muted line (pending.line). Never invent these. */
export const COMPANY = {
  legalName: process.env.NEXT_PUBLIC_AICC_LEGAL_NAME || "",
  address: process.env.NEXT_PUBLIC_AICC_ADDRESS || "",
  supportEmail: process.env.NEXT_PUBLIC_AICC_SUPPORT_EMAIL || "",
  governingLaw: process.env.NEXT_PUBLIC_AICC_GOVERNING_LAW || "",
  paymentProcessor: process.env.NEXT_PUBLIC_AICC_PAYMENT_PROCESSOR || "",
  hostingRegion: process.env.NEXT_PUBLIC_AICC_HOSTING_REGION || "",
} as const;

export type CompanyKey = keyof typeof COMPANY;

/** When the legal drafts were last updated (shown as "Draft last updated"). */
export const DRAFT_UPDATED_ON = "2026-10-18";
/** When the accessibility statement was last reviewed (a separate review, separate date). */
export const ACCESSIBILITY_REVIEWED_ON = "2026-10-20";
