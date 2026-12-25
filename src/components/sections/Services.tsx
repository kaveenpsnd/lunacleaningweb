import { Photo } from "@/components/ui/Photo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";
import { fromPrices } from "@/lib/pricing/from-prices";
import { routes } from "@/i18n/routes";
import { typicalHours } from "./ServiceDetails";

/** Home: a short card per service, linking to its section on the Services page. */
export function Services({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <Section
      id="services"
      eyebrow={t.services.eyebrow}
      title={t.services.title}
      lead={t.services.lead}
      tone="tinted"
    >
      <ul data-stagger className="grid gap-6 md:grid-cols-3">
        {fromPrices(pricing).map(({ service, hourlyRateCents }) => {
          const item = t.services.items[service];
          return (
            <li
              key={service}
              className="rounded-card border-line bg-card ease-calm group flex flex-col overflow-hidden border transition-[box-shadow,translate] duration-300 hover:shadow-[0_12px_28px_rgba(23,33,26,0.12)] motion-safe:hover:-translate-y-0.5"
            >
              <Photo
                name={`service-${service}`}
                widths={[640, 1280]}
                ratio={[16, 10]}
                alt={item.image}
                sizes="(min-width: 768px) 352px, calc(100vw - 40px)"
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-deep text-2xl font-semibold">{item.title}</h3>
                <p className="text-muted mt-2 flex-1 text-base">{item.body}</p>
                <p className="tabular mt-4">
                  <span className="text-ink text-xl font-bold">
                    {service !== "windows" && `${t.pricing.from} `}
                    {formatPrice(hourlyRateCents / 100, locale)}
                  </span>
                  <span className="text-muted text-base">{t.services.perHourVat}</span>
                </p>
                {typicalHours(service) && (
                  <p className="text-muted text-base">
                    {fill(t.services.typical, { hours: typicalHours(service) })}
                  </p>
                )}
                <a
                  href={`${routes.services[locale]}#${service}`}
                  className="text-deep mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  {t.home.readMore}
                  <span
                    aria-hidden="true"
                    className="ease-calm transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                  <span className="sr-only">: {item.title}</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-8">
        <ButtonLink variant="secondary" href={routes.services[locale]}>
          {t.home.allServices}
        </ButtonLink>
      </p>
    </Section>
  );
}
