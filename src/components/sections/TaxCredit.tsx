import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import { ReceiptIcon } from "@/components/ui/icons";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";
import { calculateEstimate } from "@/lib/pricing/calculate";

// A two-room home (kaksio), the most common size in the client's range.
const EXAMPLE = { service: "regular", size: 2, frequency: "biweekly" } as const;

export function TaxCredit({ locale, t }: { locale: Locale; t: Dictionary }) {
  const result = calculateEstimate(EXAMPLE, pricing);
  if (!result.ok) throw new Error("Tax credit example does not fit the price list");
  const e = result.estimate;
  const c = e.taxCredit;
  const eur = (cents: number) => formatPrice(cents / 100, locale);
  const gross = Math.round((c.annualLabourCents * pricing.taxCredit.rateBp) / 10000);
  const rows: [string, string, boolean?][] = [
    [t.tax.rows.perVisit, eur(e.totalCents)],
    [t.tax.rows.annual, eur(c.annualLabourCents)],
    [t.tax.rows.credit40, eur(gross)],
    [t.tax.rows.deductible, `− ${eur(pricing.taxCredit.annualDeductibleCents)}`],
    [t.tax.rows.result, eur(c.annualCreditCents), true],
    [t.tax.rows.afterPerVisit, `~${eur(c.afterCreditPerVisitCents)}`, true],
  ];
  const hours = new Intl.NumberFormat(locale === "fi" ? "fi-FI" : "en-GB").format(e.hours);

  return (
    <Section
      id="tax-credit"
      eyebrow={t.tax.eyebrow.replace("{years}", pricing.taxCredit.years)}
      title={t.tax.title}
      lead={<span className="block max-md:text-left">{t.tax.lead}</span>}
      tone="plain"
    >
      <div className="grid gap-8 md:grid-cols-2">
        <figure className="rounded-card bg-card ring-line p-5 ring-1 md:p-6">
          <figcaption>
            <span className="text-deep flex items-center gap-2 font-bold">
              <ReceiptIcon className="text-trust size-6" />
              {t.tax.exampleTitle.replace("{date}", pricing.taxCredit.years)}
            </span>
            <span className="text-muted mt-1 block text-base">
              {fill(t.tax.exampleSetup, { hours, visits: c.visitsPerYear })}
            </span>
          </figcaption>
          <dl className="tabular mt-4">
            {rows.map(([label, value, strong]) => (
              <div
                key={label}
                className={`border-line flex justify-between gap-4 border-t py-2 text-base ${strong ? "text-deep font-bold" : "text-ink"}`}
              >
                <dt>{label}</dt>
                <dd className="text-right whitespace-nowrap">{value}</dd>
              </div>
            ))}
          </dl>
        </figure>
        <ul className="space-y-3">
          {t.tax.points.map((point) => (
            <li key={point} className="flex gap-3 text-base">
              <span aria-hidden="true" className="bg-trust mt-2.5 size-1.5 shrink-0 rounded-full" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
