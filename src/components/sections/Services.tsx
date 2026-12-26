import { Photo } from "@/components/ui/Photo";
import { fill as cardFill } from "@/components/ui/card-fill";
import { Section } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/icons";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";
import { fromPrices } from "@/lib/pricing/from-prices";
import { routes } from "@/i18n/routes";

/** Home: a short card per service, linking to its section on the Services page. */
export function Services({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <Section id="services" eyebrow={t.services.eyebrow} title={t.services.title} tone="soft">
      <ul data-stagger className="grid gap-5 lg:grid-cols-3 lg:gap-6">
        {fromPrices(pricing).map(({ service, hourlyRateCents }) => {
          const item = t.services.items[service];
          return (
            <li
              key={service}
              className={`rounded-panel bg-card relative flex flex-col overflow-hidden shadow-[0_6px_24px_rgba(23,33,26,0.06)] motion-safe:hover:-translate-y-0.5 md:max-lg:flex-row ${cardFill.card}`}
            >
              <Photo
                name={`service-${service}`}
                widths={[640, 1280]}
                ratio={[16, 10]}
                alt={item.image}
                sizes="(min-width: 768px) 352px, calc(100vw - 40px)"
                className="max-md:max-h-44 max-md:object-[50%_15%] md:max-lg:w-[42%]! md:max-lg:shrink-0"
              />
              <div className="flex flex-1 flex-col p-5 max-md:items-center max-md:text-center md:p-6">
                <h3 className={`font-display text-ink text-2xl font-semibold ${cardFill.title}`}>
                  {item.title}
                </h3>
                <p className="tabular mt-1">
                  <span className={`text-ink text-xl font-bold ${cardFill.title}`}>
                    {service !== "windows" && `${t.pricing.from} `}
                    {formatPrice(hourlyRateCents / 100, locale)}
                  </span>
                  <span className={`text-muted text-base ${cardFill.body}`}>
                    {t.services.perHourVat}
                  </span>
                </p>
                <ul
                  className={`text-ink mt-4 flex-1 space-y-2 text-base max-md:hidden ${cardFill.title}`}
                >
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <CheckIcon className={`text-trust mt-1 size-4 shrink-0 ${cardFill.check}`} />
                      {point}
                    </li>
                  ))}
                </ul>
                {/* On the green card the outline button turns yellow, so it stays the thing to press. */}
                <a
                  href={`${routes.services[locale]}#${service}`}
                  className="rounded-card border-deep text-deep ease-calm group-hover:border-moon group-hover:bg-moon group-hover:text-ink mt-4 inline-flex min-h-12 items-center justify-center gap-2 border-2 px-6 py-2 text-center text-base leading-snug font-semibold transition-colors duration-300 after:absolute after:inset-0 md:mt-6 md:max-lg:self-start lg:after:hidden"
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
    </Section>
  );
}
