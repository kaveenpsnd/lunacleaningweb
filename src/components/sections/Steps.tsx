import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Steps({ t }: { t: Dictionary }) {
  return (
    <Section id="how" eyebrow={t.steps.eyebrow} title={t.steps.title}>
      <ol className="grid gap-6 md:grid-cols-4">
        {t.steps.items.map((step, index) => (
          <li key={step.title} className="rounded-card bg-card ring-line p-5 ring-1">
            <span
              aria-hidden="true"
              className="bg-deep font-display text-on-dark grid size-10 place-items-center rounded-full text-lg font-semibold"
            >
              {index + 1}
            </span>
            <h3 className="text-deep mt-4 font-bold">{step.title}</h3>
            <p className="text-muted mt-1 text-base">
              {fill(step.body, { response: <Placeholder>{t.placeholders.response}</Placeholder> })}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
