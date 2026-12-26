import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { QuietBar } from "@/components/layout/QuietBar";
import { MobileBar, WhatsAppButton } from "@/components/layout/MobileBar";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { site } from "@/config/site";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fraunces, jakarta } from "../fonts";
import "../globals.css";

// Only /fi/ and /en/ exist; anything else is a 404 in the static export.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Pages set their own title, description, canonical and hreflang (src/lib/seo/metadata.ts).
export const metadata: Metadata = { metadataBase: new URL(site.url) };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="rounded-card bg-card text-deep sr-only z-50 px-4 py-3 font-semibold focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          {t.common.skipToContent}
        </a>
        <Header locale={lang} t={t} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={lang} t={t} />
        <MobileBar locale={lang} t={t} />
        <WhatsAppButton t={t} />
        <QuietBar />
        <ScrollReveal />
      </body>
    </html>
  );
}
