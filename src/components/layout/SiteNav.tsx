"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { navPages, routes } from "@/i18n/routes";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

type Props = { locale: Locale; t: Dictionary["nav"] };

function useCurrent() {
  // Known at build time too, so the current page is marked without JavaScript.
  const pathname = usePathname();
  const normalised = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return (href: string) => normalised === href;
}

/** Page links in the header from 1024px up. */
export function DesktopNav({ locale, t }: Props) {
  const isCurrent = useCurrent();
  return (
    <nav aria-label={t.label} className="hidden lg:block">
      <ul className="flex items-center">
        {navPages.map((page) => {
          const href = routes[page][locale];
          const current = isCurrent(href);
          return (
            <li key={page}>
              <a
                href={href}
                aria-current={current ? "page" : undefined}
                className={`rounded-control inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 text-base font-semibold whitespace-nowrap xl:px-3 ${
                  current
                    ? "underline decoration-2 underline-offset-[6px]"
                    : "text-on-dark-muted hover:text-on-dark"
                }`}
              >
                {page === "faq" ? (
                  <abbr title={t.faq} className="no-underline">
                    {t.faqShort}
                  </abbr>
                ) : (
                  t[page]
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * The same links behind a menu button below 1024px. A native disclosure, so it opens
 * and closes without JavaScript.
 */
export function MobileNav({ locale, t }: Props) {
  const isCurrent = useCurrent();
  const pages = ["home", ...navPages] as const;
  return (
    <details className="group lg:hidden">
      <summary className="rounded-card border-control-on-dark inline-flex min-h-11 cursor-pointer list-none items-center gap-2 border-2 px-3 font-semibold [&::-webkit-details-marker]:hidden">
        <MenuIcon className="size-5 group-open:hidden" />
        <CloseIcon className="hidden size-5 group-open:block" />
        {t.menu}
      </summary>
      <nav
        aria-label={t.label}
        className="bg-deep absolute inset-x-0 top-full z-50 border-t border-white/10 shadow-lg"
      >
        <ul className="mx-auto max-w-[1120px] px-5 py-3 sm:px-8">
          {pages.map((page) => {
            const href = routes[page][locale];
            const current = isCurrent(href);
            return (
              <li key={page} className="border-b border-white/10 last:border-b-0">
                <a
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-12 items-center text-lg font-semibold ${
                    current ? "text-moon" : "text-on-dark"
                  }`}
                >
                  {t[page]}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </details>
  );
}
