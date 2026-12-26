import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, LOCALE_META, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { allStaticParams, parseSlug, type RouteId } from "@/lib/routes";
import { isRequestRoute, isSsRoute, parseRequestSlug, parseJourneySlug, requestStaticParams, ssStaticParams } from "@/lib/requestRoutes";
import { journeyPath } from "@/lib/ssJourney";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { EA_ON } from "@/lib/earlyAccess";
import { SS_ON } from "@/lib/selfService";
import { kitAsset } from "@/lib/brand";
import { formatPlain } from "@/lib/rich";
import { HomePage } from "@/components/pages/HomePage";
import { ProductPage } from "@/components/pages/ProductPage";
import { PricingPage } from "@/components/pages/PricingPage";
import { QuestionsPage } from "@/components/pages/QuestionsPage";
import { LegalPage } from "@/components/pages/LegalPage";
import { JourneyRedirect } from "@/components/pages/JourneyRedirect";

type Params = { slug?: string[] };

export const dynamicParams = false;
export function generateStaticParams() {
  return [...allStaticParams(), ...requestStaticParams(), ...ssStaticParams()];
}

const META_KEY: Record<RouteId, "home" | "product" | "pricing" | "dataTrust" | "privacy" | "terms" | "refund" | "accessibility" | "questions"> = {
  home: "home",
  product: "product",
  pricing: "pricing",
  "data-and-trust": "dataTrust",
  privacy: "privacy",
  terms: "terms",
  "refund-policy": "refund",
  accessibility: "accessibility",
  questions: "questions",
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const slugParts = (await params).slug;
  const parsed = parseSlug(slugParts) ?? parseRequestSlug(slugParts) ?? parseJourneySlug(slugParts);
  if (!parsed) return {};
  const { locale, route } = parsed;
  const t = getDictionary(locale);
  if (isSsRoute(route) && !SS_ON) {
    // Release A: in a build without the self-service journey page /get-started/ is only a redirect to the sign-up page (the Control Plane links to it): never indexed, no card, no hreflang cluster
    return {
      title: { absolute: `${t.ea.journey.meta.title}` },
      metadataBase: new URL(SITE_URL),
      icons: {
        icon: [
          { url: kitAsset("favicon.svg"), type: "image/svg+xml" },
          { url: kitAsset("icon-192.png"), sizes: "192x192", type: "image/png" },
        ],
        apple: [{ url: kitAsset("icon-180.png"), sizes: "180x180" }],
      },
      robots: "noindex,follow",
    };
  }
  if (isSsRoute(route)) {
    // P41: the journey page: indexable, four languages with hreflang, canonical on the www origin; its social card is the Home card of the same language
    const jm = t.ea.journey.meta;
    const url = `${SITE_URL}${journeyPath(locale)}`;
    const languages: Record<string, string> = {};
    for (const l of LOCALES) languages[LOCALE_META[l].htmlLang] = `${SITE_URL}${journeyPath(l)}`;
    languages["x-default"] = `${SITE_URL}${journeyPath("en")}`;
    const ogImage = `${SITE_URL}/og/${locale}-home.jpg`;
    return {
      title: { absolute: jm.title },
      description: jm.description,
      metadataBase: new URL(SITE_URL),
      alternates: { canonical: url, languages },
      icons: {
        icon: [
          { url: kitAsset("favicon.svg"), type: "image/svg+xml" },
          { url: kitAsset("icon-192.png"), sizes: "192x192", type: "image/png" },
        ],
        apple: [{ url: kitAsset("icon-180.png"), sizes: "180x180" }],
      },
      openGraph: {
        type: "website",
        siteName: t.meta.siteName,
        title: jm.title,
        description: jm.description,
        url,
        locale: LOCALE_META[locale].ogLocale,
        alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_META[l].ogLocale),
        images: [{ url: ogImage, width: 1200, height: 630, alt: t.meta.ogImageAlt }],
      },
      twitter: { card: "summary_large_image", title: jm.title, description: jm.description, images: [ogImage] },
      robots: { index: true, follow: true },
    };
  }
  if (isRequestRoute(route)) {
    // the launch-offer request pages (OPEN builds only): a plain title, never indexed or followed, no Open Graph card, and the confirm link must not leak anywhere (no referrer)
    const rt = route === "request-access" ? t.ea.request.pageTitle : t.ea.request.confirm.pageTitle;
    return {
      title: { absolute: `${rt} | ${t.meta.siteName}` },
      metadataBase: new URL(SITE_URL),
      icons: {
        icon: [
          { url: kitAsset("favicon.svg"), type: "image/svg+xml" },
          { url: kitAsset("icon-192.png"), sizes: "192x192", type: "image/png" },
        ],
        apple: [{ url: kitAsset("icon-180.png"), sizes: "180x180" }],
      },
      referrer: "no-referrer",
      robots: "noindex,nofollow",
    };
  }
  const m = t.meta.pages[META_KEY[route as RouteId]];
  const ctx = { locale, t };
  const title = formatPlain(m.title, ctx);
  // a launch-offer build leaves the 14-day guarantee out of the Pricing description (no payment is taken, the cards say nothing about it); the text names no offer and no date, so it never goes stale
  const description = formatPlain(SS_ON && route === "pricing" ? t.ea.ss.meta.pricingDescription : EA_ON && route === "pricing" ? t.ea.meta.pricingDescription : m.description, ctx);
  const url = absoluteUrl(locale, route);
  const ogImage = `${SITE_URL}/og/${locale}-${route === "home" ? "home" : route}.jpg`;
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[LOCALE_META[l].htmlLang] = absoluteUrl(l, route);
  languages["x-default"] = absoluteUrl("en", route);

  return {
    title: { absolute: title },
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url, languages },
    icons: {
      icon: [
        { url: kitAsset("favicon.svg"), type: "image/svg+xml" },
        { url: kitAsset("icon-192.png"), sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: kitAsset("icon-180.png"), sizes: "180x180" }],
    },
    openGraph: {
      type: "website",
      siteName: t.meta.siteName,
      title,
      description,
      url,
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_META[l].ogLocale),
      images: [{ url: ogImage, width: 1200, height: 630, alt: t.meta.ogImageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const slugParts = (await params).slug;
  const parsed = parseSlug(slugParts) ?? parseRequestSlug(slugParts) ?? parseJourneySlug(slugParts);
  if (!parsed) notFound();
  const { locale, route } = parsed;
  const t = getDictionary(locale as Locale);
  switch (route) {
    // P41: the journey page (self-service builds only: parseJourneySlug is null in every other build, so this branch is never reached there)
    // The import sits behind the compile-time constant of a self-service build (next.config.ts), like the request pages: every other build folds it away and carries none of the page or of its client islands.
    case "get-started": {
      if (process.env.NEXT_PUBLIC_AICC_SS_CODE === "1" && SS_ON) {
        const { GetStartedPage } = await import("@/components/pages/GetStartedPage");
        return <GetStartedPage locale={locale} t={t} />;
      }
      // Release A: every other build serves the same URL as a redirect to the Control Plane sign-up (which shows the truthful state)
      return <JourneyRedirect locale={locale} t={t} />;
    }
    // The request pages: the import sits behind a compile-time constant (next.config.ts) so that every build but an OPEN one folds it away and carries none of their code.
    case "request-access": {
      if (process.env.NEXT_PUBLIC_AICC_EA_REQUEST_PAGES === "1") {
        const { RequestAccessPage } = await import("@/components/request/RequestPages");
        return <RequestAccessPage locale={locale} t={t} />;
      }
      notFound();
    }
    case "request-access-confirm": {
      if (process.env.NEXT_PUBLIC_AICC_EA_REQUEST_PAGES === "1") {
        const { RequestConfirmPage } = await import("@/components/request/RequestPages");
        return <RequestConfirmPage locale={locale} t={t} />;
      }
      notFound();
    }
    case "home":
      return <HomePage locale={locale} t={t} />;
    case "product":
      return <ProductPage locale={locale} t={t} />;
    case "pricing":
      return <PricingPage locale={locale} t={t} />;
    case "questions":
      return <QuestionsPage locale={locale} t={t} />;
    case "privacy":
      return <LegalPage locale={locale} t={t} doc="privacy" />;
    case "terms":
      return <LegalPage locale={locale} t={t} doc="terms" />;
    case "refund-policy":
      return <LegalPage locale={locale} t={t} doc="refund" />;
    case "data-and-trust":
      return <LegalPage locale={locale} t={t} doc="dataTrust" />;
    case "accessibility":
      return <LegalPage locale={locale} t={t} doc="accessibility" />;
    default:
      notFound();
  }
}

