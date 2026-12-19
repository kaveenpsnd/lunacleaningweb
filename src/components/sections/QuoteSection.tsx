import { QuoteForm } from "@/components/quote/QuoteForm";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function QuoteSection({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <Section
      id="quote"
      eyebrow={t.quote.eyebrow}
      title={t.quote.title}
      lead={t.quote.lead}
      tone="tinted"
    >
      <noscript>
        <p className="rounded-control bg-placeholder text-ink mb-6 p-4">{t.common.noScript}</p>
      </noscript>
      <QuoteForm
        locale={locale}
        t={t.quote}
        serviceNames={{
          regular: t.services.items.regular.title,
          moving: t.services.items.moving.title,
          windows: t.services.items.windows.title,
        }}
        privacyHref={t.footer.privacyHref}
        response={t.placeholders.response}
      />
    </Section>
  );
}
