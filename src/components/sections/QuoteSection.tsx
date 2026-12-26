import type { ReactNode } from "react";
import { fill as cardFill } from "@/components/ui/card-fill";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { SectionHeading } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import { ChatIcon, ClockIcon, MailIcon, PhoneIcon } from "@/components/ui/icons";
import { business, whatsappLink } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/**
 * The ways to reach us beside the contact form on a white card: at the end of Home and at the
 * top of Contact. Every "Request a quote" button leads here.
 */
export function QuoteSection({ locale, t }: { locale: Locale; t: Dictionary }) {
  const c = t.calculator;
  const p = t.contactPage;
  const ways: { icon: typeof PhoneIcon; title: string; body: ReactNode; href?: string }[] = [
    {
      icon: PhoneIcon,
      title: p.phone,
      body: <span className="tabular">{business.phoneDisplay.value}</span>,
      href: `tel:${business.phoneE164}`,
    },
    {
      icon: ChatIcon,
      title: p.whatsapp,
      body: p.whatsappHint,
      href: whatsappLink(t.contact.whatsappMessage),
    },
    {
      icon: MailIcon,
      title: p.email,
      body: <span className="[overflow-wrap:anywhere]">{business.email.value}</span>,
      href: `mailto:${business.email.value}`,
    },
    { icon: ClockIcon, title: p.responseTitle, body: capitalise(t.terms.response) },
  ];

  return (
    <section id="quote" aria-labelledby="quote-title" className="bg-canvas quote-band">
      <div className="mx-auto grid max-w-[1120px] gap-x-14 gap-y-8 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:py-24">
        <div className="max-lg:text-center">
          <SectionHeading
            id="quote"
            eyebrow={t.quote.eyebrow}
            title={t.quote.blockTitle}
            lead={t.quote.blockLead}
            centered={false}
            leadCentered="belowLg"
          />
        </div>

        <div
          className="rounded-panel bg-card ring-line self-start p-5 shadow-[0_12px_36px_rgba(23,33,26,0.08)] ring-1 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          data-quiet-bar-zone
        >
          <h3 className="font-display text-ink text-[1.75rem] leading-tight font-semibold">
            {t.quote.title}
          </h3>
          <p className="text-muted mt-2 mb-6 text-base">
            {fill(t.quote.lead, { response: t.terms.response })}
          </p>
          <noscript>
            <p className="rounded-control bg-butter text-ink mb-6 p-4">{t.common.noScript}</p>
          </noscript>
          <QuoteForm
            locale={locale}
            t={t.quote}
            labels={{
              ...t.quote.summary,
              serviceNames: {
                regular: t.services.items.regular.title,
                moving: t.services.items.moving.title,
                windows: t.services.items.windows.title,
              },
              homeTypes: c.homeTypes,
              sizeUnit: { m2: c.sizeUnit.m2, windows: c.sizeUnit.windows },
              hoursUnit: c.hoursUnit,
              frequencies: c.frequencies,
              addons: c.addons,
            }}
            privacyHref={t.footer.privacyHref}
            response={t.terms.response}
          />
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {ways.map(({ icon: Icon, title, body, href }) => {
              const inner = (
                <>
                  <span
                    className={`bg-butter text-deep grid size-11 shrink-0 place-items-center rounded-full ${cardFill.icon}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className={`text-ink block font-bold ${cardFill.title}`}>{title}</span>
                    <span className={`text-muted block text-base ${cardFill.body}`}>{body}</span>
                  </span>
                </>
              );
              const box = `rounded-card ring-line flex h-full items-center gap-4 p-4 ring-1 hover:ring-deep ${cardFill.card}`;
              return (
                <li key={title}>
                  {href ? (
                    <a
                      href={href}
                      rel={href.startsWith("http") ? "noopener" : undefined}
                      className={box}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={box}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
