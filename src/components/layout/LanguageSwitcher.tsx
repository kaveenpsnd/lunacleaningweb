"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";
import { counterpart } from "@/i18n/routes";

type Props = {
  current: Locale;
  labels: { label: string; fi: string; en: string };
};

const ONE_YEAR = 60 * 60 * 24 * 365;

function saveChoice(locale: Locale) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  // A preference cookie the visitor sets themselves. It is not used for tracking.
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax${secure}`;
}

/** FI | EN text switch. Saves the choice and keeps the current section (#anchor). */
export function LanguageSwitcher({ current, labels }: Props) {
  // Known at build time too, so the links point at the right page without JavaScript.
  const pathname = usePathname();
  function onSwitch(event: MouseEvent<HTMLAnchorElement>, target: Locale) {
    saveChoice(target);
    // Keep the visitor on the same page and section: /fi/#quote → /en/#quote,
    // /fi/tietosuojaseloste/ → /en/privacy/.
    event.currentTarget.href = `${counterpart(window.location.pathname, target)}${window.location.hash}`;
  }

  return (
    <nav aria-label={labels.label}>
      <ul className="flex items-center">
        {(["fi", "en"] as const).map((locale, index) => (
          <li key={locale} className="flex items-center">
            {index > 0 && (
              <span aria-hidden="true" className="text-on-dark-muted">
                |
              </span>
            )}
            <a
              href={counterpart(pathname, locale)}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              onClick={(event) => onSwitch(event, locale)}
              className={`rounded-control inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-base font-semibold uppercase ${
                locale === current
                  ? "underline decoration-2 underline-offset-[6px]"
                  : "text-on-dark-muted hover:text-on-dark"
              }`}
            >
              {locale}
              <span className="sr-only">, {labels[locale]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
