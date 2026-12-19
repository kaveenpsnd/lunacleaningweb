import { Section } from "@/components/ui/Section";
import type { Dictionary } from "@/i18n/get-dictionary";

/** Holds the calculator and quote form anchors until phases 4 and 5 build them. */
export function ComingSoon({
  id,
  title,
  t,
}: {
  id: "calculator" | "quote";
  title: string;
  t: Dictionary;
}) {
  return (
    <Section id={id} title={title} tone="card">
      <p className="rounded-card border-control text-muted border border-dashed p-6">
        {t.sections.comingSoon}
      </p>
    </Section>
  );
}
