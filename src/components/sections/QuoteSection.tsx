import { QuoteForm } from "@/components/quote/QuoteForm";
import { fill } from "@/components/ui/fill";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * The contact form in a green band: at the end of Home and at the top of Contact. Every
 * "Request a quote" button leads here.
 */
export function QuoteSection({ locale, t }: { locale: Locale; t: Dictionary }) {
  const c = t.calculator;
  return (
    <section
      id="quote"
      aria-labelledby="quote-title"
      className="on-dark bg-deep text-on-dark quote-band"
    >
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-20">
        <h2
          id="quote-title"
          className="font-display text-[1.75rem] leading-tight font-semibold md:text-[2.5rem]"
        >
          {t.quote.title}
        </h2>
        <p className="text-on-dark-muted mt-3 mb-8 max-w-[60ch]">
          {fill(t.quote.lead, { response: t.terms.response })}
        </p>
        <noscript>
          <p className="rounded-control bg-card text-ink mb-6 p-4">{t.common.noScript}</p>
        </noscript>
        <QuoteForm
          locale={locale}
          t={t.quote}
          labels={{
            ...t.quote.summary,
            serviceNames: {
              regular: t.services.items.regular.title,
              moving: t.services.items.moving.title,
              windows: t.services.items.windows.title,
            },
            homeTypes: c.homeTypes,
            sizeUnit: { m2: c.sizeUnit.m2, windows: c.sizeUnit.windows },
            hoursUnit: c.hoursUnit,
            frequencies: c.frequencies,
            addons: c.addons,
          }}
          privacyHref={t.footer.privacyHref}
          response={t.terms.response}
        />
      </div>
    </section>
  );
}
