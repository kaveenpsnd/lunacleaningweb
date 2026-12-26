import { business } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/i18n/routes";
import { PhoneIcon } from "@/components/ui/icons";
import { AutoHideHeader } from "./AutoHideHeader";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DesktopNav, MobileNav } from "./SiteNav";

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    // A white bar floating over the photo at the top of every page, exactly as wide as the
    // page content below it (the same 1120 px container and side padding). It stays at the top of
    // the window, hiding while the visitor scrolls down and returning when they scroll up.
    <AutoHideHeader className="text-ink ease-calm pointer-events-none fixed inset-x-0 top-0 z-30 px-5 pt-3 transition-transform duration-300 data-[hidden=true]:-translate-y-[130%] sm:px-8 sm:pt-4">
      <div className="bg-canvas pointer-events-auto relative mx-auto flex max-w-[1056px] items-center gap-2 rounded-[18px] py-2 pr-1.5 pl-3 shadow-[0_8px_30px_rgba(10,16,12,0.18)] sm:gap-3 sm:pr-2 sm:pl-5">
        <a
          href={routes.home[locale]}
          className="rounded-control mr-auto flex min-h-11 shrink-0 items-center"
        >
          {/* Static export serves images as they are, so a plain img is right here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-320.webp"
            srcSet="/images/logo-320.webp 320w, /images/logo-480.webp 480w"
            sizes="150px"
            width={150}
            height={48}
            alt={t.common.logoAlt}
            className="h-11 w-auto max-w-none max-[399px]:h-9 sm:h-12"
          />
          <span className="sr-only">, {t.common.homeLink}</span>
        </a>

        <DesktopNav locale={locale} t={t.nav} />

        <LanguageSwitcher current={locale} labels={t.language} />

        {/* Phones have the call button in the sticky bar at the bottom. */}
        <a
          href={`tel:${business.phoneE164}`}
          className="rounded-card bg-moon text-ink ease-calm hover:bg-deep hover:text-on-dark hidden min-h-11 items-center gap-2 px-4 text-base font-bold whitespace-nowrap transition-colors duration-200 md:inline-flex"
        >
          <PhoneIcon className="size-5 shrink-0" />
          <span className="xl:hidden">{t.contact.call}</span>
          <span className="sr-only xl:hidden">: </span>
          <span className="tabular sr-only xl:not-sr-only">{business.phoneDisplay.value}</span>
        </a>

        <MobileNav locale={locale} t={t.nav} />
      </div>
    </AutoHideHeader>
  );
}
