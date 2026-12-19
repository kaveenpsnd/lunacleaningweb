import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "plain" | "tinted" | "card";
  children?: ReactNode;
};

const tones = {
  plain: "",
  tinted: "bg-[color-mix(in_srgb,var(--color-mist)_22%,var(--color-canvas))]",
  card: "bg-card",
};

/** A page section with an eyebrow, a heading and an optional lead paragraph. */
export function Section({ id, eyebrow, title, lead, tone = "plain", children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tones[tone]}>
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
        {eyebrow && (
          <p className="text-trust mb-2 text-sm font-bold tracking-[0.08em] uppercase">{eyebrow}</p>
        )}
        <h2
          id={`${id}-title`}
          className="font-display text-deep text-[1.75rem] leading-tight font-semibold md:text-[2.375rem]"
        >
          {title}
        </h2>
        {lead && <p className="text-muted mt-3 max-w-[60ch]">{lead}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
