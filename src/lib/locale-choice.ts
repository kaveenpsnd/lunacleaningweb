// Decides which language a visitor to the bare domain `/` is sent to.
// Shared by the Cloudflare Pages Function in functions/index.ts and the unit tests.
// Order: the visitor's saved choice, then Finland as the country they visit from, then their
// browser language, then English. The country step is the client's request (2026-12-29): many
// phones in Finland are set to English, and those visitors should still get the Finnish site.

export type ChosenLocale = "fi" | "en";

const COOKIE_NAME = "lang";

function readCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=").trim();
  }
  return null;
}

/** Returns the primary language subtags from an Accept-Language header, best first. */
export function parseAcceptLanguage(header: string | null): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((entry, index) => {
      const [tag, ...params] = entry.trim().split(";");
      const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const q = qParam ? Number(qParam.slice(2)) : 1;
      return { lang: tag.trim().toLowerCase().split("-")[0], q: Number.isFinite(q) ? q : 0, index };
    })
    .filter((entry) => entry.lang !== "" && entry.lang !== "*" && entry.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index)
    .map((entry) => entry.lang);
}

export function pickLocale(input: {
  cookie: string | null;
  acceptLanguage: string | null;
  /** Two-letter country code from Cloudflare, if known. */
  country?: string | null;
}): ChosenLocale {
  const saved = readCookie(input.cookie, COOKIE_NAME);
  if (saved === "fi" || saved === "en") return saved;

  if (input.country?.toUpperCase() === "FI") return "fi";

  for (const lang of parseAcceptLanguage(input.acceptLanguage)) {
    if (lang === "fi") return "fi";
    if (lang === "en") return "en";
  }
  return "en";
}
