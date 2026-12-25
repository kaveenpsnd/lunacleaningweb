import { routes } from "@/i18n/routes";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { fill } from "@/components/ui/fill";
import { MoonIcon } from "@/components/ui/icons";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";
import { fromPrices } from "@/lib/pricing/from-prices";

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const regular = fromPrices(pricing).find((p) => p.service === "regular")!;
  return (
    <section className="on-dark bg-deep text-on-dark" aria-labelledby="hero-title">
      <div className="relative mx-auto grid max-w-[1120px] items-center gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[1.15fr_1fr] md:pt-20 md:pb-24">
        <MoonIcon className="text-moon/70 absolute top-8 right-6 size-10 md:hidden" />
        <div>
          <h1
            id="hero-title"
            className="font-display max-w-[18ch] pr-12 text-4xl leading-[1.1] font-semibold md:pr-0 md:text-[3.25rem]"
          >
            {t.hero.title} {t.hero.inCity}
          </h1>
          <p className="text-on-dark-muted mt-5 max-w-[36ch] md:text-xl">{t.hero.lead}</p>
          <p className="tabular mt-7">
            <span className="block text-3xl font-bold">
              {t.hero.fromPrice} {formatPrice(regular.hourlyRateCents / 100, locale)}
              {t.hero.perHour}
            </span>
            <span className="text-on-dark-muted mt-1 block text-base">
              {t.hero.vatNote} ·{" "}
              {fill(t.hero.afterCredit, {
                price: formatPrice(regular.afterCreditHourlyCents / 100, locale),
              })}
            </span>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#calculator" variant="primaryOnDark">
              {t.hero.calculate}
            </ButtonLink>
            <ButtonLink href={`${routes.contact[locale]}#quote`} variant="secondaryOnDark">
              {t.hero.requestQuote}
            </ButtonLink>
          </div>
          <p className="text-on-dark-muted mt-6 max-w-[52ch] text-sm leading-relaxed">
            {t.hero.afterCreditNote}
          </p>
        </div>
        <div className="rounded-card hidden overflow-hidden md:block">
          <Photo
            name="hero-kitchen"
            widths={[480, 960]}
            ratio={[4, 5]}
            alt={t.hero.image}
            sizes="(min-width: 1120px) 520px, 45vw"
            media="(min-width: 768px)"
            priority
          />
        </div>
      </div>
    </section>
  );
}
