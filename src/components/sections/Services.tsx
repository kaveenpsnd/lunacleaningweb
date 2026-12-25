import { Photo } from "@/components/ui/Photo";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";
import { roomOptions } from "@/lib/pricing/calculator-state";
import { fromPrices } from "@/lib/pricing/from-prices";

export function Services({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <Section
      id="services"
      eyebrow={t.services.eyebrow}
      title={t.services.title}
      lead={t.services.lead}
      tone="tinted"
    >
      <ul className="grid gap-6 md:grid-cols-3">
        {fromPrices(pricing).map(({ service, hourlyRateCents }) => {
          const item = t.services.items[service];
          // The client gave hours per home type for regular cleaning; the rest are still estimates.
          const rooms = roomOptions(service, pricing);
          const typical = rooms ? (
            `${rooms[0].typicalMin}–${rooms[rooms.length - 1].typicalMax} h`
          ) : (
            <Placeholder>{item.typical}</Placeholder>
          );
          return (
            <li
              key={service}
              className="rounded-card border-line bg-card flex flex-col overflow-hidden border"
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
                <p className="text-muted text-base">
                  {fill(t.services.typical, { hours: typical })}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5">
                  <a
                    href={`#included-${service}`}
                    className="text-deep inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
                  >
                    {t.services.seeIncluded}
                  </a>
                  <a
                    href={`?service=${service}#calculator`}
                    className="text-deep inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
                  >
                    {t.services.calculate}
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
