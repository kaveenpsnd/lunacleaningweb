export type Locale = "fi" | "en";

const LOCALE_TAGS: Record<Locale, string> = {
  fi: "fi-FI", // 33,50 €
  en: "en-IE", // €33.50 (euro-area English)
};

/** Formats a euro amount for display, e.g. 33.5 → "33,50 €" (fi) or "€33.50" (en). */
export function formatPrice(amount: number, locale: Locale): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError(`Invalid price: ${amount}`);
  }
  return new Intl.NumberFormat(LOCALE_TAGS[locale], {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
