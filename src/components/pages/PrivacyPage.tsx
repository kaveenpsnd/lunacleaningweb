import { FieldText, Placeholder } from "@/components/ui/Placeholder";
import { fill } from "@/components/ui/fill";
import { business } from "@/config/business";
import { privacySections, privacyUpdated } from "@/content/privacy";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function PrivacyPage({ locale, t }: { locale: Locale; t: Dictionary }) {
  const p = t.privacy.placeholders;
  const date = new Intl.DateTimeFormat(locale === "fi" ? "fi-FI" : "en-GB", {
    dateStyle: "long",
  }).format(new Date(privacyUpdated));
  const slots = {
    name: business.legalName.value,
    businessId: <FieldText field={business.businessId} />,
    email: (
      <a href={`mailto:${business.email.value}`} className="text-deep underline underline-offset-4">
        <FieldText field={business.email} />
      </a>
    ),
    phone: (
      <a href={`tel:${business.phoneE164}`} className="text-deep underline underline-offset-4">
        <FieldText field={business.phoneDisplay} />
      </a>
    ),
    emailProvider: <Placeholder>{p.emailProvider}</Placeholder>,
    transfers: <Placeholder>{p.transfers}</Placeholder>,
    retention: <Placeholder>{p.retention}</Placeholder>,
  };

  return (
    <article className="mx-auto max-w-[760px] px-5 py-14 sm:px-8 md:py-20">
      <h1 className="font-display text-deep text-4xl leading-tight font-semibold">
        {t.privacy.title}
      </h1>
      <p className="text-muted mt-3">{fill(t.privacy.lead, { date })}</p>

      <nav
        aria-labelledby="privacy-contents"
        className="rounded-card bg-card ring-line mt-8 p-5 ring-1"
      >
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
          <h2 id={`${section.id}-title`} className="font-display text-deep text-2xl font-semibold">
            {index + 1}. {section.title[locale]}
          </h2>
          {section.body.map((paragraph) => (
            <p key={paragraph.en} className="mt-3">
              {fill(paragraph[locale], slots)}
            </p>
          ))}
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
  );
}
