import { Calculator } from "@/components/calculator/Calculator";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function CalculatorSection({ locale, t }: { locale: Locale; t: Dictionary }) {
  const serviceNames = {
    regular: t.services.items.regular.title,
    moving: t.services.items.moving.title,
    windows: t.services.items.windows.title,
  };
  return (
    <Section
      id="calculator"
      eyebrow={t.calculator.eyebrow}
      title={t.calculator.title}
      lead={t.calculator.lead}
      tone="card"
    >
      <Calculator locale={locale} t={t.calculator} serviceNames={serviceNames} />
    </Section>
  );
}
