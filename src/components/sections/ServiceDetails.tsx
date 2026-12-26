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
      {fromPrices(pricing).map(({ service, hourlyRateCents }, index) => {
        const item = t.services.items[service];
        return (
          <section
            key={service}
            id={service}
            aria-labelledby={`${service}-title`}
            className={index % 2 === 0 ? "bg-card" : "bg-soft"}
          >
            <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-20">
              <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
                <div>
                  <h2
                    id={`${service}-title`}
                    className="font-display text-deep text-[1.75rem] leading-tight font-semibold md:text-[2.375rem]"
                  >
                    <KeepHyphens text={item.title} />
                  </h2>
                  <p className="mt-4 max-w-[60ch]">{item.body}</p>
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
                  <div className="mt-6 grid gap-3 xl:flex xl:flex-wrap">
                    <ButtonLink href={`${routes.calculator[locale]}?service=${service}#calculator`}>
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
                <div className="rounded-card overflow-hidden">
                  <Photo
                    name={`service-${service}`}
                    widths={[640, 1280]}
                    ratio={[16, 10]}
                    alt={item.image}
                    sizes="(min-width: 768px) 500px, calc(100vw - 40px)"
                  />
                </div>
              </div>
              <h3 className="text-deep mt-12 mb-5 text-xl font-bold">{t.serviceDetail.included}</h3>
              <ServiceChecklist service={service} locale={locale} t={t} />
            </div>
          </section>
        );
      })}
    </>
  );
}
