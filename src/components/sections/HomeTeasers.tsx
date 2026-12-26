import { ButtonLink } from "@/components/ui/ButtonLink";
import { Photo } from "@/components/ui/Photo";
import { CheckIcon, PhoneIcon } from "@/components/ui/icons";
import { business } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/i18n/routes";
import { fill } from "@/components/ui/fill";

/** Home: the team photo beside a short text, linking to About. */
export function AboutTeaser({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-soft">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-14 md:py-24">
        <div className="rounded-panel overflow-hidden">
          <Photo
            name="about-team"
            widths={[480, 880]}
            ratio={[4, 5]}
            alt={t.about.image}
            sizes="(min-width: 768px) 500px, calc(100vw - 40px)"
            className="max-h-[560px]"
          />
        </div>
        <div>
          <p className="text-trust mb-2 text-base font-semibold">{t.about.eyebrow}</p>
          <h2
            id="about-title"
            className="font-display text-ink text-[2rem] leading-tight font-semibold md:text-[2.625rem]"
          >
            {t.home.aboutTitle}
          </h2>
          <p className="text-muted mt-4 max-w-[48ch]">{t.home.aboutBody}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {t.home.aboutPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5 font-semibold">
                <CheckIcon className="text-trust size-5 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <ButtonLink variant="secondary" href={routes.about[locale]} className="group">
              {t.home.aboutLink}
              <span
                aria-hidden="true"
                className="ease-calm transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </ButtonLink>
          </p>
        </div>
      </div>
    </section>
  );
}

/** The closing call to action on About: to the quote form, or call. */
export function QuoteBand({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section aria-labelledby="quote-band-title" className="bg-soft">
      <div className="mx-auto max-w-[1120px] px-5 py-16 text-center sm:px-8 md:py-20">
        <h2
          id="quote-band-title"
          className="font-display text-ink text-[2rem] leading-tight font-semibold md:text-[2.5rem]"
        >
          {t.home.quoteTitle}
        </h2>
        <p className="text-muted mx-auto mt-3 max-w-[48ch]">
          {fill(t.home.quoteBody, { response: t.terms.response })}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <ButtonLink variant="primary" href={`${routes.contact[locale]}#quote`}>
            {t.home.quoteButton}
          </ButtonLink>
          <a
            href={`tel:${business.phoneE164}`}
            className="tabular text-deep inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"
          >
            <PhoneIcon className="size-5 shrink-0" />
            {t.home.quoteOr} {business.phoneDisplay.value}
          </a>
        </div>
      </div>
    </section>
  );
}
