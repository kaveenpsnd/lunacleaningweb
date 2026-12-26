import { PageHeader } from "@/components/ui/PageHeader";
import { fill } from "@/components/ui/fill";
import { business } from "@/config/business";
import { privacySections, privacyUpdated, type PrivacyText } from "@/content/privacy";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function PrivacyPage({ locale, t }: { locale: Locale; t: Dictionary }) {
  const p = t.privacy.placeholders;
  const date = new Intl.DateTimeFormat(locale === "fi" ? "fi-FI" : "en-GB", {
    dateStyle: "long",
  }).format(new Date(privacyUpdated));
  const c = business.confirmed;
  const link = "text-deep underline underline-offset-4";
  // null: not confirmed yet, so the paragraph's fallback wording is used instead.
  const slots: Record<string, React.ReactNode | null> = {
    name: business.legalName.value,
    businessId: business.businessId.placeholder ? null : business.businessId.value,
    email: (
      <a href={`mailto:${business.email.value}`} className={link}>
        {business.email.value}
      </a>
    ),
    phone: (
      <a href={`tel:${business.phoneE164}`} className={link}>
        {business.phoneDisplay.value}
      </a>
    ),
    emailProvider: c.privacyEmailProvider ? p.emailProvider : null,
    transfers: c.privacyTransfers ? p.transfers : null,
    retention: c.privacyRetention ? p.retention : null,
  };
  const textFor = (text: PrivacyText): string | null => {
    const missing = [...text[locale].matchAll(/\{(\w+)\}/g)].some(([, n]) => slots[n] === null);
    if (!missing) return text[locale];
    return text.fallback ? text.fallback[locale] : null;
  };

  return (
    <>
      <PageHeader
        title={t.privacy.title}
        lead={fill(t.privacy.lead, { date })}
        photo="service-moving"
      />
      <article className="mx-auto max-w-[760px] px-5 py-14 sm:px-8 md:py-20">
        <nav aria-labelledby="privacy-contents" className="rounded-card bg-soft p-5">
          <h2 id="privacy-contents" className="text-deep font-bold">
            {t.privacy.contents}
          </h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {privacySections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-deep inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {section.title[locale]}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {privacySections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="mt-10 scroll-mt-6"
          >
            <h2
              id={`${section.id}-title`}
              className="font-display text-deep text-2xl font-semibold"
            >
              {index + 1}. {section.title[locale]}
            </h2>
            {section.body.map((paragraph) => {
              const text = textFor(paragraph);
              return (
                text && (
                  <p key={paragraph.en} className="mt-3">
                    {fill(text, slots)}
                  </p>
                )
              );
            })}
            {section.list && (
              <ul className="mt-3 list-disc space-y-1 pl-6">
                {section.list.map((item) => (
                  <li key={item.en}>{item[locale]}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </>
  );
}
