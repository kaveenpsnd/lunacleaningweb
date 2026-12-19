import { business } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { FieldText } from "@/components/ui/Placeholder";
import { PhoneIcon } from "@/components/ui/icons";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <header className="on-dark bg-deep text-on-dark border-b border-white/10">
      <div className="mx-auto flex max-w-[1120px] items-center gap-3 px-5 py-3 sm:px-8">
        <a
          href={`/${locale}/`}
          className="rounded-control mr-auto flex min-h-11 items-baseline gap-2"
        >
          <span className="font-display text-[1.75rem] leading-none font-semibold">luna</span>
          <span className="text-on-dark-muted hidden text-xs font-medium tracking-[0.08em] uppercase min-[360px]:inline">
            {t.common.logoDescriptor}
          </span>
          <span className="sr-only">, {t.common.homeLink}</span>
        </a>

        <LanguageSwitcher current={locale} labels={t.language} />

        <a
          href={`tel:${business.phoneE164}`}
          className="rounded-card bg-moon text-deep ease-calm hover:bg-on-dark inline-flex min-h-11 items-center gap-2 px-4 text-base font-bold whitespace-nowrap transition-colors duration-200"
        >
          <PhoneIcon className="size-5 shrink-0" />
          <span className="md:hidden">{t.contact.call}</span>
          <span className="tabular sr-only md:not-sr-only">
            <span className="md:hidden">: </span>
            <FieldText field={business.phoneDisplay} />
          </span>
        </a>
      </div>
    </header>
  );
}
