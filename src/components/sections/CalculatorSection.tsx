import { Calculator } from "@/components/calculator/Calculator";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function CalculatorSection({
  locale,
  t,
  standalone = false,
}: {
  locale: Locale;
  t: Dictionary;
  /** On its own page the page heading already says "Price calculator". */
  standalone?: boolean;
}) {
  const serviceNames = {
    regular: t.services.items.regular.title,
    moving: t.services.items.moving.title,
    windows: t.services.items.windows.title,
  };
  return (
    <Section
      id="calculator"
      eyebrow={standalone ? undefined : t.calculator.eyebrow}
      title={t.calculator.title}
      lead={t.calculator.lead}
      tone="card"
    >
      <noscript>
        <p className="rounded-control bg-placeholder text-ink mb-6 p-4">{t.common.noScript}</p>
      </noscript>
      <Calculator locale={locale} t={t.calculator} serviceNames={serviceNames} />
    </Section>
  );
}
