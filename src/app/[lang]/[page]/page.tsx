import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { About } from "@/components/sections/About";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { Faq } from "@/components/sections/Faq";
import { QuoteBand } from "@/components/sections/HomeTeasers";
import { OurPromise } from "@/components/sections/OurPromise";
import { Pricing } from "@/components/sections/Pricing";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { ServiceDetails } from "@/components/sections/ServiceDetails";
import { TaxCredit } from "@/components/sections/TaxCredit";
import { PageHeader } from "@/components/ui/PageHeader";
import { fill } from "@/components/ui/fill";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { contentPages, pageForSlug, routes, slugOf, type ContentPage } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo/metadata";
import type { PagePhoto } from "@/components/ui/page-photos";

// Each language has its own slugs (/fi/palvelut/, /en/services/); anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    contentPages.map((page) => ({ lang, page: slugOf(page, lang) })),
  );
}

async function resolve(params: PageProps<"/[lang]/[page]">["params"]) {
  const { lang, page: slug } = await params;
  if (!isLocale(lang)) return null;
  const page = pageForSlug(lang, slug);
  return page ? { locale: lang, page } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[page]">): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return {};
  const t = getDictionary(found.locale);
  const text = t.pages[found.page];
  return pageMetadata(found.locale, found.page, {
    title: `${text.title} · ${t.meta.siteName}`,
    description: text.description,
    siteName: t.meta.siteName,
  });
}

// The photo behind each page's heading band.
const headerPhoto: Record<ContentPage, PagePhoto> = {
  services: "hero-vacuum",
  calculator: "header-calculator",
  about: "header-about",
  faq: "header-faq",
  contact: "header-contact",
};

function body(page: ContentPage, locale: Locale, t: Dictionary): ReactNode {
  switch (page) {
    case "services":
      return (
        <>
          <ServiceDetails locale={locale} t={t} />
          <Pricing locale={locale} t={t} />
        </>
      );
    case "calculator":
      return (
        <>
          <CalculatorSection locale={locale} t={t} standalone />
          <TaxCredit locale={locale} t={t} />
          <Faq
            id="price-faq"
            eyebrow={t.calcFaq.eyebrow}
            title={t.calcFaq.title}
            items={t.calcFaq.items}
            t={t}
            tone="soft"
          />
        </>
      );
    case "about":
      return (
        <>
          <About t={t} />
          <OurPromise t={t} />
          <QuoteBand locale={locale} t={t} />
        </>
      );
    case "faq":
      return (
        <Faq
          id="faq"
          eyebrow={t.faq.eyebrow}
          title={t.faq.title}
          items={t.faq.items}
          t={t}
          note={fill(t.faq.pricesNote, {
            link: (
              <a
                href={`${routes.calculator[locale]}#price-faq`}
                className="text-deep font-semibold underline underline-offset-4"
              >
                {t.faq.pricesLink}
              </a>
            ),
          })}
        />
      );
    case "contact":
      return (
        <>
          <QuoteSection locale={locale} t={t} />
          <ContactDetails t={t} />
        </>
      );
  }
}

export default async function ContentPageView({ params }: PageProps<"/[lang]/[page]">) {
  const found = await resolve(params);
  if (!found) notFound();
  const { locale, page } = found;
  const t = getDictionary(locale);
  return (
    <>
      <PageHeader title={t.pages[page].title} lead={t.pages[page].lead} photo={headerPhoto[page]} />
      {body(page, locale, t)}
    </>
  );
}
