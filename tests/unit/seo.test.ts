import { describe, expect, it } from "vitest";
import { pricing } from "@/config/pricing";
import { counterpart } from "@/i18n/routes";
import { cleaningServiceJsonLd, jsonLdScript } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const ph = (value: string) => ({ value, placeholder: true });
const real = (value: string) => ({ value, placeholder: false });

describe("language counterparts", () => {
  it("maps each page to the same page in the other language", () => {
    expect(counterpart("/fi/", "en")).toBe("/en/");
    expect(counterpart("/fi/tietosuojaseloste/", "en")).toBe("/en/privacy/");
    expect(counterpart("/en/privacy", "fi")).toBe("/fi/tietosuojaseloste/");
    expect(counterpart("/somewhere/else/", "fi")).toBe("/fi/");
  });
});

describe("page metadata", () => {
  it("sets canonical, hreflang with x-default, and Open Graph", () => {
    const m = pageMetadata("en", "home", { title: "T", description: "D", siteName: "S" });
    expect(m.alternates).toEqual({
      canonical: "/en/",
      languages: { fi: "/fi/", en: "/en/", "x-default": "/" },
    });
    expect(m.openGraph).toMatchObject({ url: "/en/", locale: "en_IE", alternateLocale: "fi_FI" });
  });

  it("points x-default of other pages at the Finnish version", () => {
    const m = pageMetadata("fi", "privacy", { title: "T", description: "D", siteName: "S" });
    expect(m.alternates?.languages).toMatchObject({ "x-default": "/fi/tietosuojaseloste/" });
    expect(m.openGraph).toMatchObject({ locale: "fi_FI", alternateLocale: "en_IE" });
  });
});

describe("structured data", () => {
  const base = {
    url: "https://example.fi/fi/",
    description: "D",
    locale: "fi" as const,
    pricing,
  };

  it("leaves placeholder details out", () => {
    const data = cleaningServiceJsonLd({
      ...base,
      business: {
        legalName: real("Luna-siivouspalvelu"),
        businessId: ph("0000000-0"),
        phoneDisplay: ph("040 000 0000"),
        phoneE164: "+358400000000",
        email: ph("info@example.fi"),
        city: ph("Kaupunki"),
      },
    });
    expect(data).toEqual({
      "@context": "https://schema.org",
      "@type": "CleaningService",
      name: "Luna-siivouspalvelu",
      url: "https://example.fi/fi/",
      description: "D",
      inLanguage: "fi",
      currenciesAccepted: "EUR",
      priceRange: "33.50–43.50 EUR/h",
    });
  });

  it("includes real contact details and the area", () => {
    const data = cleaningServiceJsonLd({
      ...base,
      business: {
        legalName: real("Luna-siivouspalvelu"),
        businessId: real("1234567-8"),
        phoneDisplay: real("040 123 4567"),
        phoneE164: "+358401234567",
        email: real("info@luna.fi"),
        city: real("Tampere"),
      },
    });
    expect(data).toMatchObject({
      telephone: "+358401234567",
      email: "info@luna.fi",
      taxID: "1234567-8",
      areaServed: { "@type": "City", name: "Tampere" },
      address: { addressLocality: "Tampere", addressCountry: "FI" },
    });
  });

  it("escapes < so the script tag can't be closed early", () => {
    expect(jsonLdScript({ a: "</script>" })).toBe('{"a":"\\u003c/script>"}');
  });
});
