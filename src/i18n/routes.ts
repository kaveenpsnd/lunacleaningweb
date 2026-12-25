import type { Locale } from "./config";

/** Every page, by language. The menu, the language switcher, hreflang and the sitemap use this map. */
export const routes = {
  home: { fi: "/fi/", en: "/en/" },
  services: { fi: "/fi/palvelut/", en: "/en/services/" },
  calculator: { fi: "/fi/hintalaskuri/", en: "/en/price-calculator/" },
  about: { fi: "/fi/meista/", en: "/en/about/" },
  faq: { fi: "/fi/usein-kysyttya/", en: "/en/faq/" },
  contact: { fi: "/fi/yhteystiedot/", en: "/en/contact/" },
  privacy: { fi: "/fi/tietosuojaseloste/", en: "/en/privacy/" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

/** Pages built by src/app/[lang]/[page]/page.tsx (home and privacy have their own files). */
export const contentPages = ["services", "calculator", "about", "faq", "contact"] as const;
export type ContentPage = (typeof contentPages)[number];

/** The menu, in order. */
export const navPages = ["services", "calculator", "about", "faq", "contact"] as const;

/** The page's last path segment, e.g. "palvelut" for /fi/palvelut/. */
export function slugOf(page: RouteKey, locale: Locale): string {
  return routes[page][locale].split("/").filter(Boolean)[1] ?? "";
}

/** Which content page a [page] slug belongs to in a language, if any. */
export function pageForSlug(locale: Locale, slug: string): ContentPage | undefined {
  return contentPages.find((page) => slugOf(page, locale) === slug);
}

/** The same page in another language; unknown paths fall back to that language's home page. */
export function counterpart(pathname: string, target: Locale): string {
  const normalised = pathname.endsWith("/") ? pathname : `${pathname}/`;
  for (const paths of Object.values(routes)) {
    if (Object.values(paths).includes(normalised as never)) return paths[target];
  }
  return routes.home[target];
}
