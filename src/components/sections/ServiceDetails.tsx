import { ButtonLink } from "@/components/ui/ButtonLink";
import { KeepHyphens } from "@/components/ui/KeepHyphens";
import { Photo } from "@/components/ui/Photo";
import { fill } from "@/components/ui/fill";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/i18n/routes";
import { formatPrice } from "@/lib/format";
import { roomOptions } from "@/lib/pricing/calculator-state";
import { fromPrices } from "@/lib/pricing/from-prices";
import { ServiceChecklist } from "./ServiceChecklist";

/** Typical length of one visit, from the client's home types; null until the client gives one. */
export function typicalHours(service: keyof typeof pricing.services): string | null {
  const rooms = roomOptions(service, pricing);
  return rooms ? `${rooms[0].typicalMin}–${rooms[rooms.length - 1].typicalMax} h` : null;
}

/** Services page: one section per service with its price, photo and checklist. */
export function ServiceDetails({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <>
      {/* Phones and tablets: jump straight to a service or the price table on this long page. */}
      <nav aria-labelledby="jump-title" className="bg-canvas px-5 pt-8 sm:px-8 lg:hidden">
        <h2 id="jump-title" className="sr-only">
          {t.services.title}
        </h2>
        <ul className="mx-auto flex max-w-[1120px] flex-wrap justify-center gap-2">
          {[
            ...fromPrices(pricing).map(({ service }) => ({
              id: service as string,
              label: t.services.items[service].title,
            })),
            { id: "pricing", label: t.pricing.eyebrow },
          ].map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="border-line text-deep inline-flex min-h-11 items-center rounded-full border-2 px-4 text-base font-semibold"
              >
                <KeepHyphens text={label} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {fromPrices(pricing).map(({ service, hourlyRateCents }, index) => {
        const item = t.services.items[service];
        return (
          <section
            key={service}
            id={service}
            aria-labelledby={`${service}-title`}
            className={index % 2 === 0 ? "bg-card" : "bg-soft"}
          >
            <div className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8 md:py-16 lg:py-20">
              <div className="grid items-center gap-6 md:grid-cols-[1.1fr_1fr] md:gap-8">
                <div className="max-md:text-center">
                  <h2
                    id={`${service}-title`}
                    className="font-display text-deep text-[1.75rem] leading-tight font-semibold md:text-[2.375rem]"
                  >
                    <KeepHyphens text={item.title} />
                  </h2>
                  <p className="mt-3 max-w-[60ch] max-md:mx-auto md:mt-4">{item.body}</p>
                  <p className="tabular mt-5">
                    <span className="text-ink text-2xl font-bold">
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
                  {/* Equal full-width buttons until they fit side by side. */}
                  <div className="mt-6 grid gap-3 max-md:mx-auto max-md:max-w-[20.5rem] xl:flex xl:flex-wrap">
                    <ButtonLink
                      className="max-md:px-3"
                      href={`${routes.calculator[locale]}?service=${service}#calculator`}
                    >
                      {t.serviceDetail.calculate}
                    </ButtonLink>
                    <ButtonLink
                      variant="secondary"
                      href={`${routes.contact[locale]}?service=${service}#quote`}
                    >
                      {t.serviceDetail.quote}
                    </ButtonLink>
                  </div>
                </div>
                <div className="rounded-card overflow-hidden max-md:order-first">
                  <Photo
                    name={`service-${service}`}
                    widths={[640, 1280]}
                    ratio={[16, 10]}
                    alt={item.image}
                    sizes="(min-width: 768px) 500px, calc(100vw - 40px)"
                  />
                </div>
              </div>
              <h3 className="text-deep mt-8 mb-4 text-xl font-bold max-md:text-center lg:mt-12 lg:mb-5">
                {t.serviceDetail.included}
              </h3>
              <ServiceChecklist service={service} locale={locale} t={t} />
            </div>
          </section>
        );
      })}
    </>
  );
}
