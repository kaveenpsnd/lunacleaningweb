"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { navPages, routes } from "@/i18n/routes";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

import { MenuDisclosure } from "./MenuDisclosure";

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
  const pages = ["home", ...navPages] as const;
  return (
    <nav aria-label={t.label} className="hidden lg:block">
      <ul className="flex items-center">
        {pages.map((page) => {
          const href = routes[page][locale];
          const current = isCurrent(href);
          return (
            <li key={page}>
              <a
                href={href}
                aria-current={current ? "page" : undefined}
                className={`rounded-control inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 text-base font-semibold whitespace-nowrap xl:px-3 ${
                  current
                    ? "text-deep underline decoration-2 underline-offset-[6px]"
                    : "text-muted hover:text-deep"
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
    <MenuDisclosure className="group lg:hidden">
      <summary className="rounded-card border-line text-deep hover:border-deep inline-flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center gap-2 border-2 px-3 font-semibold max-[419px]:px-2 [&::-webkit-details-marker]:hidden">
        <MenuIcon className="size-5 group-open:hidden" />
        <CloseIcon className="hidden size-5 group-open:block" />
        {/* On the smallest phones the button shows its icon only, so the logo keeps its shape. */}
        <span className="sr-only min-[420px]:not-sr-only">{t.menu}</span>
      </summary>
      <nav
        aria-label={t.label}
        className="bg-canvas absolute inset-x-0 top-[calc(100%+0.5rem)] z-50 rounded-[18px] shadow-[0_12px_30px_rgba(10,16,12,0.2)] sm:left-auto sm:w-72"
      >
        <ul className="px-5 py-2">
          {pages.map((page) => {
            const href = routes[page][locale];
            const current = isCurrent(href);
            return (
              <li key={page} className="border-line border-b last:border-b-0">
                <a
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-12 items-center text-lg font-semibold ${
                    current
                      ? "text-trust underline decoration-2 underline-offset-[6px]"
                      : "text-ink"
                  }`}
                >
                  {t[page]}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </MenuDisclosure>
  );
}
