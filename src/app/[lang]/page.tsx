import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Included } from "@/components/sections/Included";
import { Pricing } from "@/components/sections/Pricing";
import { OurPromise } from "@/components/sections/OurPromise";
import { Services } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";
import { TaxCredit } from "@/components/sections/TaxCredit";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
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
      <ComingSoon id="quote" title={t.sections.quoteTitle} t={t} />
      <Faq t={t} />
    </>
  );
}
