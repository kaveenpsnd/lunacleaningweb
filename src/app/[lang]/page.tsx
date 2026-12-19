import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { business } from "@/config/business";
import { pricing } from "@/config/pricing";
import { site } from "@/config/site";
import { routes } from "@/i18n/routes";
import { cleaningServiceJsonLd, jsonLdScript } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { About } from "@/components/sections/About";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Included } from "@/components/sections/Included";
import { Pricing } from "@/components/sections/Pricing";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { OurPromise } from "@/components/sections/OurPromise";
import { Services } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";
import { TaxCredit } from "@/components/sections/TaxCredit";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, "home", {
    title: t.meta.title,
    description: t.meta.description,
    siteName: t.meta.siteName,
  });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  const jsonLd = cleaningServiceJsonLd({
    url: `${site.url}${routes.home[lang]}`,
    description: t.meta.description,
    locale: lang,
    business,
    pricing,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <Hero locale={lang} t={t} />
      <CalculatorSection locale={lang} t={t} />
      <TrustStrip t={t} />
      <Services locale={lang} t={t} />
      <Included locale={lang} t={t} />
      <Pricing locale={lang} t={t} />
      <Steps t={t} />
      <TaxCredit locale={lang} t={t} />
      <About t={t} />
      <OurPromise t={t} />
      <QuoteSection locale={lang} t={t} />
      <Faq t={t} />
    </>
  );
}
