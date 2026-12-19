export const locales = ["fi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fi";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Name of the cookie that stores the visitor's own language choice. */
export const LOCALE_COOKIE = "lang";
