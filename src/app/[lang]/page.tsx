import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { business } from "@/config/business";
import { pricing } from "@/config/pricing";
import { site } from "@/config/site";
import { routes } from "@/i18n/routes";
import { cleaningServiceJsonLd, jsonLdScript } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { Hero } from "@/components/sections/Hero";
import { AboutTeaser } from "@/components/sections/HomeTeasers";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { Services } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";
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

/** Home: a short tour that sends visitors on to the page they need. */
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
      <Steps t={t} />
      <AboutTeaser locale={lang} t={t} />
      <QuoteSection locale={lang} t={t} />
    </>
  );
}
