import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { fill } from "@/components/ui/fill";
import { business } from "@/config/business";
import type { Dictionary } from "@/i18n/get-dictionary";

type Item = { q: string; a: string };

/**
 * The values FAQ answers can use. `null` means the client hasn't confirmed it yet:
 * a question whose answer rests on it is left out, and an optional extra sentence is dropped.
 */
function answerSlots(t: Dictionary): Record<string, string | null> {
  const p = t.placeholders;
  const c = business.confirmed;
  return {
    supplies: c.supplies ? p.supplies : null,
    keys: c.keyPolicy ? p.keys : "",
    pets: c.petPolicy ? p.pets : null,
    cancellation: t.terms.cancellation,
    register: business.prepaymentRegisterConfirmed ? t.terms.register : "",
    insurance: c.insurer ? p.insurance : null,
    travel: t.about.travel,
  };
}

/** Questions whose answers depend on something not confirmed yet are hidden. */
export function visibleItems<T extends Item>(items: T[], slots: Record<string, string | null>) {
  return items.filter(
    (item) => ![...item.a.matchAll(/\{(\w+)\}/g)].some(([, name]) => slots[name] === null),
  );
}

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  items: Item[];
  t: Dictionary;
  note?: ReactNode;
  tone?: "plain" | "soft";
};

/** Questions as native disclosures, so they open without JavaScript. */
export function Faq({ id, eyebrow, title, items, t, note, tone }: Props) {
  const slots = answerSlots(t);
  return (
    <Section id={id} eyebrow={eyebrow} title={title} tone={tone}>
      <div className="mx-auto max-w-[760px] space-y-3">
        {visibleItems(items, slots).map((item) => (
          <details key={item.q} className="group rounded-card bg-card ring-line ring-1">
            <summary className="rounded-card text-ink hover:text-deep flex min-h-12 cursor-pointer list-none items-center gap-3 px-5 py-3 font-bold [&::-webkit-details-marker]:hidden">
              <span className="flex-1">{item.q}</span>
              <span
                aria-hidden="true"
                className="text-muted text-2xl leading-none font-normal group-open:rotate-45 motion-safe:transition-transform"
              >
                +
              </span>
            </summary>
            <p className="faq-answer text-ink px-5 pb-5 text-base">{fill(item.a, slots)}</p>
          </details>
        ))}
        {note && <p className="text-muted pt-4 text-base">{note}</p>}
      </div>
    </Section>
  );
}
