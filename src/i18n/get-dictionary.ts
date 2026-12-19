import type { Locale } from "./config";
import { en } from "./dictionaries/en";
import { fi, type Dictionary } from "./dictionaries/fi";

const dictionaries: Record<Locale, Dictionary> = { fi, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
