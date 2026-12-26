import { Section } from "@/components/ui/Section";
import { fill as cardFill } from "@/components/ui/card-fill";
import { fill } from "@/components/ui/fill";
import type { Dictionary } from "@/i18n/get-dictionary";

export function OurPromise({ t }: { t: Dictionary }) {
  return (
    <Section id="promise" eyebrow={t.promise.eyebrow} title={t.promise.title} tone="soft">
      <ul data-stagger className="grid gap-3 md:grid-cols-3 md:gap-4 lg:gap-6">
        {t.promise.items.map((item) => (
          <li key={item.title} className={`rounded-card bg-card p-5 lg:p-6 ${cardFill.card}`}>
            <h3 className={`text-ink text-lg font-bold ${cardFill.title}`}>{item.title}</h3>
            <p className={`text-muted mt-1 text-base ${cardFill.body}`}>
              {fill(item.body, { response: t.terms.response })}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
