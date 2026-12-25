import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { routes, type RouteKey } from "@/i18n/routes";

const OG_LOCALE: Record<Locale, string> = { fi: "fi_FI", en: "en_IE" };

/**
 * Title, description, canonical, hreflang (with x-default → /) and Open Graph for one page.
 * URLs are relative: the root layout's metadataBase makes them absolute.
 */
export function pageMetadata(
  locale: Locale,
  page: RouteKey,
  text: { title: string; description: string; siteName: string },
): Metadata {
  const paths = routes[page];
  return {
    title: text.title,
    description: text.description,
    alternates: {
      canonical: paths[locale],
      languages: { fi: paths.fi, en: paths.en, "x-default": page === "home" ? "/" : paths.fi },
    },
    openGraph: {
      type: "website",
      title: text.title,
      description: text.description,
      url: paths[locale],
      siteName: text.siteName,
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[locale === "fi" ? "en" : "fi"],
      images: [{ url: "/images/og-share.jpg", width: 1200, height: 630, alt: text.title }],
    },
  };
}
