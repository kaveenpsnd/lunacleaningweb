import { FieldText } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import { ChatIcon, MailIcon, PhoneIcon } from "@/components/ui/icons";
import { business, whatsappLink } from "@/config/business";
import type { Dictionary } from "@/i18n/get-dictionary";

const card = "rounded-card bg-card ring-line flex gap-4 p-5 ring-1";
const link =
  "text-deep inline-flex min-h-11 items-center font-semibold underline underline-offset-4";

/** Contact page: phone, WhatsApp, email, reply time and cancellation terms. */
export function ContactDetails({ t }: { t: Dictionary }) {
  const c = t.contactPage;
  return (
    <Section id="contact" eyebrow={c.eyebrow} title={c.title}>
      <ul className="grid gap-4 md:grid-cols-3">
        <li className={card}>
          <PhoneIcon className="text-trust mt-1 size-6 shrink-0" />
          <div>
            <h3 className="text-muted text-sm font-bold">{c.phone}</h3>
            <a href={`tel:${business.phoneE164}`} className={`${link} tabular text-lg`}>
              <FieldText field={business.phoneDisplay} />
            </a>
          </div>
        </li>
        <li className={card}>
          <ChatIcon className="text-trust mt-1 size-6 shrink-0" />
          <div>
            <h3 className="text-muted text-sm font-bold">{c.whatsapp}</h3>
            <a href={whatsappLink(t.contact.whatsappMessage)} className={link} rel="noopener">
              {c.whatsappAction}
            </a>
          </div>
        </li>
        <li className={card}>
          <MailIcon className="text-trust mt-1 size-6 shrink-0" />
          <div className="min-w-0">
            <h3 className="text-muted text-sm font-bold">{c.email}</h3>
            <a
              href={`mailto:${business.email.value}`}
              className={`${link} [overflow-wrap:anywhere]`}
            >
              <FieldText field={business.email} />
            </a>
          </div>
        </li>
      </ul>
      <dl className="mt-10 grid max-w-[900px] gap-6 md:grid-cols-3">
        <div>
          <dt className="text-deep font-bold">{c.responseTitle}</dt>
          <dd className="text-muted mt-1 text-base">
            {fill(c.response, { response: t.terms.response })}
          </dd>
        </div>
        <div>
          <dt className="text-deep font-bold">{c.cancellationTitle}</dt>
          <dd className="text-muted mt-1 text-base">{t.terms.cancellation}</dd>
        </div>
        <div>
          <dt className="text-deep font-bold">{c.areaTitle}</dt>
          <dd className="text-muted mt-1 text-base">{t.about.area}</dd>
        </div>
      </dl>
    </Section>
  );
}
