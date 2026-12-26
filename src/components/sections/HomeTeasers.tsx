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
      <div className="mx-auto grid max-w-[1120px] items-center gap-7 px-5 py-12 sm:px-8 md:grid-cols-2 md:gap-10 md:py-16 lg:gap-14 lg:py-24">
        <div className="rounded-panel overflow-hidden">
          <Photo
            name="about-team"
            widths={[480, 880]}
            ratio={[4, 5]}
            alt={t.about.image}
            sizes="(min-width: 768px) 500px, calc(100vw - 40px)"
            className="max-h-[560px] max-md:max-h-72 max-md:object-[50%_38%]"
          />
        </div>
        <div className="max-md:text-center">
          <p className="text-trust mb-2 text-base font-semibold">{t.about.eyebrow}</p>
          <h2
            id="about-title"
            className="font-display text-ink text-[2rem] leading-tight font-semibold md:text-[2.625rem]"
          >
            {t.home.aboutTitle}
          </h2>
          <p className="text-muted mt-4 max-w-[48ch] max-md:mx-auto">{t.home.aboutBody}</p>
          <ul className="mt-6 grid gap-3 max-md:mx-auto max-md:w-fit max-md:text-left sm:grid-cols-2 md:max-lg:grid-cols-1">
            {t.home.aboutPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5 font-semibold">
                <CheckIcon className="text-trust size-5 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-6 lg:mt-8">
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
      <div className="mx-auto max-w-[1120px] px-5 py-12 text-center sm:px-8 md:py-16 lg:py-20">
        <h2
          id="quote-band-title"
          className="font-display text-ink text-[2rem] leading-tight font-semibold md:text-[2.5rem]"
        >
          {t.home.quoteTitle}
        </h2>
        <p className="text-muted mx-auto mt-3 max-w-[48ch]">
          {fill(t.home.quoteBody, { response: t.terms.response })}
        </p>
        {/* Two equal buttons side by side, stacked on phones. */}
        <div className="mx-auto mt-6 grid max-w-[17rem] gap-3 sm:max-w-[32rem] sm:grid-cols-2 lg:mt-8">
          <ButtonLink variant="primary" href={`${routes.contact[locale]}#quote`}>
            {t.home.quoteButton}
          </ButtonLink>
          <ButtonLink variant="secondary" href={`tel:${business.phoneE164}`}>
            <PhoneIcon className="size-5 shrink-0" />
            {t.contact.callNow}
            <span className="sr-only">: {business.phoneDisplay.value}</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
