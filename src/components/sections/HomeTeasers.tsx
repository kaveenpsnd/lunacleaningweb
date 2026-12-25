import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { fill } from "@/components/ui/fill";
import { PhoneIcon } from "@/components/ui/icons";
import { business } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/i18n/routes";

/** Home: the team in one line and a photo, linking to About. */
export function AboutTeaser({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-sage">
      <div className="mx-auto grid max-w-[1120px] items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1.3fr] md:py-24">
        <figure>
          <div className="rounded-card overflow-hidden">
            <Photo
              name="about-team"
              widths={[480, 880]}
              ratio={[4, 5]}
              alt={t.about.image}
              sizes="(min-width: 768px) 400px, calc(100vw - 40px)"
            />
          </div>
          <figcaption className="text-muted mt-2 text-sm">{t.about.imageCaption}</figcaption>
        </figure>
        <div>
          <p className="text-trust mb-2 text-sm font-bold tracking-[0.08em] uppercase">
            {t.about.eyebrow}
          </p>
          <h2
            id="about-title"
            className="font-display text-deep text-[1.75rem] leading-tight font-semibold md:text-[2.375rem]"
          >
            {t.home.aboutTitle}
          </h2>
          <p className="mt-4 max-w-[55ch]">{t.home.aboutBody}</p>
          <p className="mt-6">
            <ButtonLink variant="secondary" href={routes.about[locale]}>
              {t.home.aboutLink}
            </ButtonLink>
          </p>
        </div>
      </div>
    </section>
  );
}

/** The closing call to action on Home and About: to the quote form, or call. */
export function QuoteBand({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section aria-labelledby="quote-band-title" className="on-dark bg-deep text-on-dark">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2
            id="quote-band-title"
            className="font-display text-[1.75rem] leading-tight font-semibold md:text-[2.25rem]"
          >
            {t.home.quoteTitle}
          </h2>
          <p className="text-on-dark-muted mt-2">
            {fill(t.home.quoteBody, { response: t.terms.response })}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <ButtonLink variant="primaryOnDark" href={`${routes.contact[locale]}#quote`}>
            {t.home.quoteButton}
          </ButtonLink>
          <a
            href={`tel:${business.phoneE164}`}
            className="tabular inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"
          >
            <PhoneIcon className="size-5 shrink-0" />
            {t.home.quoteOr} {business.phoneDisplay.value}
          </a>
        </div>
      </div>
    </section>
  );
}
