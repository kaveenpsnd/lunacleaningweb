import type { ReactNode } from "react";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import { business } from "@/config/business";
import type { Dictionary } from "@/i18n/get-dictionary";

type Item = { q: string; a: string };

/** The values FAQ answers can use: placeholders until the client confirms them. */
function answerSlots(t: Dictionary) {
  const p = t.placeholders;
  return {
    supplies: <Placeholder>{p.supplies}</Placeholder>,
    keys: <Placeholder>{p.keys}</Placeholder>,
    pets: <Placeholder>{p.pets}</Placeholder>,
    cancellation: t.terms.cancellation,
    register: business.prepaymentRegisterConfirmed ? (
      t.terms.register
    ) : (
      <Placeholder>{t.terms.register}</Placeholder>
    ),
    insurance: <Placeholder>{p.insurance}</Placeholder>,
    travel: t.about.travel,
  };
}

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  items: Item[];
  t: Dictionary;
  note?: ReactNode;
  tone?: "plain" | "card";
};

/** Questions as native disclosures, so they open without JavaScript. */
export function Faq({ id, eyebrow, title, items, t, note, tone }: Props) {
  const slots = answerSlots(t);
  return (
    <Section id={id} eyebrow={eyebrow} title={title} tone={tone}>
      <div className="max-w-[760px] space-y-3">
        {items.map((item) => (
          <details key={item.q} className="group rounded-card bg-card ring-line ring-1">
            <summary className="rounded-card text-deep flex min-h-12 cursor-pointer list-none items-center gap-3 px-5 py-3 font-bold [&::-webkit-details-marker]:hidden">
              <span className="flex-1">{item.q}</span>
              <span
                aria-hidden="true"
                className="text-muted text-2xl leading-none font-normal group-open:rotate-45 motion-safe:transition-transform"
              >
                +
              </span>
            </summary>
            <p className="text-ink px-5 pb-5 text-base">{fill(item.a, slots)}</p>
          </details>
        ))}
        {note && <p className="text-muted pt-4 text-base">{note}</p>}
      </div>
    </Section>
  );
}
