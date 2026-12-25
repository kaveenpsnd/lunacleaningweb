import { business } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/i18n/routes";
import { PhoneIcon } from "@/components/ui/icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DesktopNav, MobileNav } from "./SiteNav";

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <header className="bg-canvas text-ink border-line relative border-b">
      <div className="mx-auto flex max-w-[1120px] items-center gap-2 px-5 py-3 sm:gap-3 sm:px-8">
        <a
          href={routes.home[locale]}
          className="rounded-control mr-auto flex min-h-11 items-baseline gap-2"
        >
          <span className="font-display text-deep text-[1.75rem] leading-none font-semibold">
            luna
          </span>
          <span className="text-muted hidden text-xs font-medium tracking-[0.08em] uppercase min-[400px]:inline lg:hidden xl:inline">
            {t.common.logoDescriptor}
          </span>
          <span className="sr-only">, {t.common.homeLink}</span>
        </a>

        <DesktopNav locale={locale} t={t.nav} />

        <LanguageSwitcher current={locale} labels={t.language} />

        {/* Phones have the call button in the sticky bar at the bottom. */}
        <a
          href={`tel:${business.phoneE164}`}
          className="rounded-card bg-moon text-ink ease-calm hidden min-h-11 items-center gap-2 px-4 text-base font-bold whitespace-nowrap transition-colors duration-200 hover:bg-[#ffd43b] md:inline-flex"
        >
          <PhoneIcon className="size-5 shrink-0" />
          <span className="xl:hidden">{t.contact.call}</span>
          <span className="sr-only xl:hidden">: </span>
          <span className="tabular sr-only xl:not-sr-only">{business.phoneDisplay.value}</span>
        </a>

        <MobileNav locale={locale} t={t.nav} />
      </div>
    </header>
  );
}
