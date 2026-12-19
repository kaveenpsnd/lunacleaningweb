import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import type { Dictionary } from "@/i18n/get-dictionary";

export function OurPromise({ t }: { t: Dictionary }) {
  return (
    <Section id="promise" eyebrow={t.promise.eyebrow} title={t.promise.title} tone="card">
      <ul className="grid gap-6 md:grid-cols-3">
        {t.promise.items.map((item) => (
          <li key={item.title} className="border-moon border-l-2 pl-4">
            <h3 className="text-deep font-bold">{item.title}</h3>
            <p className="text-muted mt-1 text-base">
              {fill(item.body, {
                terms: <Placeholder>{t.placeholders.terms}</Placeholder>,
                response: <Placeholder>{t.placeholders.response}</Placeholder>,
              })}
            </p>
          </li>
        ))}
      </ul>
      <p className="text-muted mt-8 text-sm">{t.promise.reviewsNote}</p>
    </Section>
  );
}
