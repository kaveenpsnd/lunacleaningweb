import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * Four numbered steps in a row. As the row scrolls into view each bubble fills with green in
 * turn, and the line to the next step fills after it (globals.css, `.step`). Without
 * JavaScript, or for reduced motion, the bubbles are simply filled.
 */
export function Steps({ t }: { t: Dictionary }) {
  return (
    <Section id="how" eyebrow={t.steps.eyebrow} title={t.steps.title}>
      <ol data-stagger className="grid gap-10 md:grid-cols-4 md:gap-6">
        {t.steps.items.map((step, index) => (
          <li
            key={step.title}
            className="step relative flex flex-col items-center text-center lg:block lg:text-left"
            style={{ "--step": index } as CSSProperties}
          >
            <span aria-hidden="true" className="step-bubble font-display text-xl font-semibold">
              {index + 1}
            </span>
            {index < t.steps.items.length - 1 && <span aria-hidden="true" className="step-line" />}
            <h3 className="text-ink mt-4 text-lg font-bold lg:mt-5">{step.title}</h3>
            <p className="text-muted mt-1 max-w-[30ch] text-base lg:max-w-none">
              {fill(step.body, { response: t.terms.response })}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
