import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "plain" | "soft";
  /** Headings sit centred above the content; long reading pages can keep them on the left. */
  align?: "center" | "start";
  children?: ReactNode;
};

const tones = {
  plain: "bg-canvas",
  soft: "bg-soft",
};

/** A page section with an eyebrow, a heading and an optional short lead. */
export function Section({
  id,
  eyebrow,
  title,
  lead,
  tone = "plain",
  align = "center",
  children,
}: Props) {
  const centered = align === "center";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tones[tone]}>
      <div className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8 md:py-16 lg:py-24">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} lead={lead} centered={centered} />
        {children && <div className="mt-8 lg:mt-12">{children}</div>}
      </div>
    </section>
  );
}

/** Eyebrow, h2 and lead: shared by sections that lay out their own content. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  centered = true,
  leadCentered,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  centered?: boolean;
  leadCentered?: "belowLg";
}) {
  return (
    <div className={centered ? "mx-auto max-w-[44rem] text-center" : ""}>
      {eyebrow && <p className="text-trust mb-2 text-base font-semibold">{eyebrow}</p>}
      <h2
        id={`${id}-title`}
        className="font-display text-ink text-[2rem] leading-tight font-semibold md:text-[2.625rem]"
      >
        {title}
      </h2>
      {lead && (
        <p
          className={`text-muted mt-3 max-w-[52ch] ${centered ? "mx-auto" : leadCentered ? "max-lg:mx-auto" : ""}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
