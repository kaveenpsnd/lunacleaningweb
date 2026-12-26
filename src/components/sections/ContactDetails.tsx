import { Section } from "@/components/ui/Section";
import { fill as cardFill } from "@/components/ui/card-fill";
import { CalendarIcon, PinIcon, SmileIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n/get-dictionary";

/** Contact page, under the form: cancelling, the service area and the guarantee. */
export function ContactDetails({ t }: { t: Dictionary }) {
  const c = t.contactPage;
  const cards = [
    { icon: CalendarIcon, title: c.cancellationTitle, body: t.terms.cancellation },
    { icon: PinIcon, title: c.areaTitle, body: `${t.about.area} ${c.travelShort}` },
    { icon: SmileIcon, title: t.trust.items.guarantee.title, body: t.trust.items.guarantee.body },
  ];
  return (
    <Section id="contact" title={c.title} tone="soft">
      <ul data-stagger className="grid gap-3 lg:grid-cols-3 lg:gap-4">
        {cards.map(({ icon: Icon, title, body }) => (
          <li
            key={title}
            className={`rounded-card bg-card flex gap-4 p-5 lg:block lg:p-6 ${cardFill.card}`}
          >
            <span
              className={`bg-soft text-trust grid size-11 shrink-0 place-items-center rounded-[10px] ${cardFill.icon}`}
            >
              <Icon className="size-6" />
            </span>
            <div>
              <h3 className={`text-ink text-lg font-bold lg:mt-5 ${cardFill.title}`}>{title}</h3>
              <p className={`text-muted mt-1 text-base ${cardFill.body}`}>{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
