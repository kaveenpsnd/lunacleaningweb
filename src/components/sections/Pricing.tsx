import { routes } from "@/i18n/routes";
import { business } from "@/config/business";
import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";
import { fromPrices } from "@/lib/pricing/from-prices";
import { KeepHyphens } from "@/components/ui/KeepHyphens";

export function Pricing({ locale, t }: { locale: Locale; t: Dictionary }) {
  const rows = fromPrices(pricing);
  // The minimum visit length and what's included are left out until the client confirms them.
  const showMinimum = business.confirmed.minimumVisit;
  const showSupplies = business.confirmed.supplies;
  return (
    <Section
      id="pricing"
      eyebrow={t.pricing.eyebrow}
      title={t.pricing.title}
      lead={t.pricing.lead}
      tone="plain"
    >
      <div
        role="region"
        aria-labelledby="pricing-caption"
        tabIndex={0}
        // Fits a phone without sideways scrolling, so the after-credit column is never hidden.
        className="rounded-card ring-line overflow-x-auto ring-1"
      >
        <table className="tabular w-full border-collapse text-left sm:min-w-[34rem]">
          <caption id="pricing-caption" className="sr-only">
            {t.pricing.caption}
          </caption>
          <thead className="bg-soft text-muted text-sm">
            <tr>
              <th scope="col" className="px-3 py-3 font-bold sm:px-4">
                {t.pricing.service}
              </th>
              <th scope="col" className="px-3 py-3 font-bold sm:px-4">
                {t.pricing.rate}
              </th>
              <th scope="col" className="hidden px-3 py-3 font-bold sm:table-cell sm:px-4">
                {t.pricing.afterCredit}
              </th>
              {showMinimum && (
                <th scope="col" className="px-3 py-3 font-bold sm:px-4">
                  {t.pricing.minimum}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.service} className="border-line border-t">
                <th scope="row" className="text-deep px-3 py-4 font-bold sm:px-4">
                  <a
                    href={`${routes.services[locale]}#${row.service}`}
                    className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                  >
                    <KeepHyphens text={t.services.items[row.service].title} />
                  </a>
                </th>
                <td className="text-ink px-3 py-4 text-base font-bold sm:px-4 sm:text-lg">
                  {row.service !== "windows" && (
                    <span className="text-muted block text-base font-normal sm:inline">
                      {t.pricing.from}{" "}
                    </span>
                  )}
                  {formatPrice(row.hourlyRateCents / 100, locale)}
                  {/* Phones: the after-credit price sits under the rate instead of a third column. */}
                  <span className="text-muted block text-sm font-normal sm:hidden">
                    ~{formatPrice(row.afterCreditHourlyCents / 100, locale)}{" "}
                    {t.pricing.afterCredit.toLowerCase()}
                  </span>
                </td>
                <td className="text-muted hidden px-3 py-4 sm:table-cell sm:px-4">
                  ~{formatPrice(row.afterCreditHourlyCents / 100, locale)}
                </td>
                {showMinimum && (
                  <td className="text-muted px-3 py-4 sm:px-4">
                    {t.pricing.hours.replace("{hours}", String(pricing.minHours))}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-card bg-soft p-5">
          <h3 className="text-deep font-bold">{t.pricing.addonsTitle}</h3>
          <p className="text-muted mt-1 text-base">{t.pricing.addonsBody}</p>
        </div>
        <div className="rounded-card bg-soft p-5">
          <h3 className="text-deep font-bold">
            {showSupplies ? t.pricing.suppliesTitle : t.pricing.travelTitle}
          </h3>
          <p className="text-muted mt-1 text-base">
            {showSupplies
              ? fill(t.pricing.suppliesBody, {
                  supplies: t.placeholders.supplies,
                  travel: t.about.travel,
                })
              : t.about.travel}
          </p>
        </div>
      </div>
      <p className="text-muted mt-6 max-w-[70ch] text-sm">{t.pricing.note}</p>
    </Section>
  );
}
