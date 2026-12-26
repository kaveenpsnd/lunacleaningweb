import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n/get-dictionary";

export function About({ t }: { t: Dictionary }) {
  return (
    <Section id="team" eyebrow={t.about.eyebrow} title={t.about.title}>
      <div className="grid gap-7 md:grid-cols-[1fr_1.3fr] md:gap-10 lg:gap-14">
        <div>
          <div className="rounded-panel overflow-hidden">
            <Photo
              name="about-team"
              widths={[480, 880]}
              ratio={[4, 5]}
              alt={t.about.image}
              sizes="(min-width: 768px) 420px, calc(100vw - 40px)"
              priority
              className="max-md:max-h-80 max-md:object-[50%_38%]"
            />
          </div>
        </div>
        <div>
          <p className="max-w-[60ch]">{t.about.body}</p>
          <ul className="mt-6 space-y-4">
            {t.about.why.map((item) => (
              <li key={item.title} className="flex gap-3">
                <CheckIcon className="text-trust mt-1 size-5 shrink-0" />
                <span>
                  <span className="text-ink block font-bold">{item.title}</span>
                  <span className="text-muted text-base">{item.body}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="rounded-card bg-soft mt-8 p-6">
            <h3 className="text-ink font-bold">{t.about.areaTitle}</h3>
            <p className="mt-1 text-base">{t.about.area}</p>
            <p className="text-muted mt-2 text-base">{t.about.travel}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
