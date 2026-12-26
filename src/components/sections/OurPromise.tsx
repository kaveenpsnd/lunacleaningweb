import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import type { Dictionary } from "@/i18n/get-dictionary";

export function OurPromise({ t }: { t: Dictionary }) {
  return (
    <Section id="promise" eyebrow={t.promise.eyebrow} title={t.promise.title} tone="soft">
      <ul data-stagger className="grid gap-6 md:grid-cols-3">
        {t.promise.items.map((item) => (
          <li key={item.title} className="rounded-card bg-card p-6">
            <h3 className="text-ink text-lg font-bold">{item.title}</h3>
            <p className="text-muted mt-1 text-base">
              {fill(item.body, { response: t.terms.response })}
            </p>
          </li>
        ))}
      </ul>
      <p className="text-muted mt-8 text-sm">{t.promise.reviewsNote}</p>
    </Section>
  );
}
