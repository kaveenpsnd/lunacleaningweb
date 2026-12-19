import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FieldText } from "@/components/ui/Placeholder";
import { MoonIcon } from "@/components/ui/icons";
import { business } from "@/config/business";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";

// Phase 1 placeholder: the real sections arrive in phases 3 to 5.
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <section className="on-dark bg-deep text-on-dark">
        <div className="relative mx-auto max-w-[1120px] px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pb-24">
          <MoonIcon className="text-moon/70 absolute top-10 right-6 size-10 md:size-14" />
          <h1 className="font-display max-w-[18ch] text-4xl leading-[1.1] font-semibold md:text-[3.25rem]">
            {t.hero.title} <FieldText field={business.city} />
          </h1>
          <p className="text-on-dark-muted mt-5 max-w-[34ch] md:text-xl">{t.hero.lead}</p>
          <p className="tabular mt-7">
            <span className="text-3xl font-bold">
              {t.hero.fromPrice} {formatPrice(33.5, lang)}
              {t.hero.perHour}
            </span>
            <span className="text-on-dark-muted mt-1 block text-base">{t.hero.vatNote}</span>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#calculator" variant="primaryOnDark">
              {t.hero.calculate}
            </ButtonLink>
            <ButtonLink href="#quote" variant="secondaryOnDark">
              {t.hero.requestQuote}
            </ButtonLink>
          </div>
        </div>
      </section>

      {(
        [
          ["calculator", t.sections.calculatorTitle],
          ["quote", t.sections.quoteTitle],
        ] as const
      ).map(([id, title]) => (
        <section key={id} id={id} aria-labelledby={`${id}-title`} className="border-line border-b">
          <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
            <h2
              id={`${id}-title`}
              className="font-display text-deep text-[1.75rem] font-semibold md:text-[2.375rem]"
            >
              {title}
            </h2>
            <p className="text-muted mt-3">{t.sections.comingSoon}</p>
          </div>
        </section>
      ))}
    </>
  );
}
