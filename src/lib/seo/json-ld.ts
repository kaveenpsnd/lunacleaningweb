// schema.org CleaningService data for the home page. Only real details go in: a value that is
// still a placeholder is left out, so search engines never see made-up contact details.
import type { PricingConfig } from "@/lib/pricing/types";

type Field = { value: string; placeholder: boolean };

type Input = {
  url: string;
  description: string;
  locale: "fi" | "en";
  business: {
    legalName: Field;
    businessId: Field;
    phoneDisplay: Field;
    phoneE164: string;
    email: Field;
    city: Field;
  };
  pricing: PricingConfig;
};

const real = (field: Field) => (field.placeholder ? undefined : field.value);

export function cleaningServiceJsonLd({ url, description, locale, business, pricing }: Input) {
  const rates = Object.values(pricing.services).map((s) => s.hourlyRateCents / 100);
  const fmt = (n: number) => n.toFixed(2);
  const city = real(business.city);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CleaningService",
    name: business.legalName.value,
    url,
    description,
    inLanguage: locale,
    currenciesAccepted: "EUR",
    priceRange: `${fmt(Math.min(...rates))}–${fmt(Math.max(...rates))} EUR/h`,
    telephone: business.phoneDisplay.placeholder ? undefined : business.phoneE164,
    email: real(business.email),
    taxID: real(business.businessId),
    areaServed: city ? { "@type": "City", name: city } : undefined,
    address: city
      ? { "@type": "PostalAddress", addressLocality: city, addressCountry: "FI" }
      : undefined,
  };
  return Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined));
}

/** Safe to put inside a <script> tag: "<" can never close the tag early. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
