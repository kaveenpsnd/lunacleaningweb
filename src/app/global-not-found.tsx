import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { en } from "@/i18n/dictionaries/en";
import { fi } from "@/i18n/dictionaries/fi";
import { fraunces, jakarta } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  // Next.js adds `noindex` to this page by itself.
  title: `${fi.notFound.title} · ${en.notFound.title}`,
};

// One bilingual 404 for the whole site (there are two root layouts, so no shared not-found).
export default function GlobalNotFound() {
  return (
    <html lang="fi" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        <main className="mx-auto grid min-h-dvh max-w-[1120px] content-center gap-12 px-5 sm:grid-cols-2 sm:px-8">
          {[
            { t: fi, lang: "fi", href: "/fi/" },
            { t: en, lang: "en", href: "/en/" },
          ].map(({ t, lang, href }, index) => (
            <section key={lang} lang={lang}>
              {index === 0 ? (
                <h1 className="font-display text-deep text-3xl font-semibold">
                  {t.notFound.title}
                </h1>
              ) : (
                <h2 className="font-display text-deep text-3xl font-semibold">
                  {t.notFound.title}
                </h2>
              )}
              <p className="text-muted mt-3 mb-6">{t.notFound.body}</p>
              <ButtonLink href={href}>{t.notFound.back}</ButtonLink>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
