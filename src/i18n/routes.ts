import type { Locale } from "./config";

/** Every page, by language. The language switcher and hreflang links use this map. */
export const routes = {
  home: { fi: "/fi/", en: "/en/" },
  privacy: { fi: "/fi/tietosuojaseloste/", en: "/en/privacy/" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

/** The same page in another language; unknown paths fall back to that language's home page. */
export function counterpart(pathname: string, target: Locale): string {
  const normalised = pathname.endsWith("/") ? pathname : `${pathname}/`;
  for (const paths of Object.values(routes)) {
    if (Object.values(paths).includes(normalised as never)) return paths[target];
  }
  return routes.home[target];
}
