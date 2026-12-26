import { ButtonLink } from "@/components/ui/ButtonLink";
import { CheckIcon } from "@/components/ui/icons";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";
import { fromPrices } from "@/lib/pricing/from-prices";
import { HeroSlides } from "./HeroSlides";

/** Home: full-width photos that change with a soft fade, with the headline, the from-price and the two main actions. */
export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const regular = fromPrices(pricing).find((p) => p.service === "regular")!;
  return (
    <section
      className="on-dark bg-night text-on-dark relative isolate overflow-hidden"
      aria-labelledby="hero-title"
    >
      <HeroSlides labels={t.hero.slides} />
      {/* Darkens the photo so the white text keeps its contrast. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[rgb(12_18_14/0.7)] md:bg-transparent md:bg-[linear-gradient(90deg,rgb(12_18_14/0.86)_0%,rgb(12_18_14/0.72)_45%,rgb(12_18_14/0.3)_100%)]"
      />
      <div className="mx-auto max-w-[1120px] px-5 pt-32 pb-20 sm:px-8 md:pt-[7.5rem] md:pb-20">
        <h1 id="hero-title">
          <span className="mb-5 inline-block rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold backdrop-blur-sm">
            {t.hero.tagline}
          </span>
          <span className="font-display block max-w-[16ch] text-[2.5rem] leading-[1.08] font-semibold md:text-[3.25rem]">
            {t.hero.headline}
          </span>
        </h1>
        <p className="tabular mt-6">
          <span className="text-2xl font-bold md:text-[1.75rem]">
            {t.hero.fromPrice} {formatPrice(regular.hourlyRateCents / 100, locale)}
            {t.hero.perHour}
          </span>{" "}
          <span className="text-on-dark-muted">{t.hero.vatNote}</span>
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#calculator" variant="primaryOnDark">
            {t.hero.calculate}
          </ButtonLink>
          <ButtonLink href="#quote" variant="secondaryOnDark">
            {t.hero.requestQuote}
          </ButtonLink>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-base font-semibold">
          {t.hero.points.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span className="bg-moon text-ink grid size-6 shrink-0 place-items-center rounded-full">
                <CheckIcon className="size-3.5" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
