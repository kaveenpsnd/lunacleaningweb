import { fill } from "@/components/ui/fill";
import { fill as cardFill } from "@/components/ui/card-fill";
import { SectionHeading } from "@/components/ui/Section";
import {
  ClockIcon,
  PinIcon,
  ReceiptIcon,
  ShieldIcon,
  SmileIcon,
  TagIcon,
  UnlockIcon,
} from "@/components/ui/icons";
import { business } from "@/config/business";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * Up to four reasons to choose Luna, as cards. Claims the client hasn't confirmed yet (prepayment
 * register, insurance, no lock-in terms) stay hidden until `business` says they're confirmed.
 */
export function TrustStrip({ t }: { t: Dictionary }) {
  const { items } = t.trust;
  const all = [
    business.prepaymentRegisterConfirmed && !business.businessId.placeholder
      ? {
          icon: ReceiptIcon,
          title: items.register.title,
          body: fill(items.register.body, { id: business.businessId.value }),
        }
      : null,
    business.confirmed.insurer
      ? {
          icon: ShieldIcon,
          title: items.insured.title,
          body: fill(items.insured.body, { insurer: t.placeholders.insurer }),
        }
      : null,
    { icon: SmileIcon, title: items.guarantee.title, body: items.guarantee.body },
    { icon: ClockIcon, title: items.reply.title, body: items.reply.body },
    { icon: PinIcon, title: items.local.title, body: items.local.body },
    business.confirmed.noLockInTerms
      ? {
          icon: UnlockIcon,
          title: items.noLockIn.title,
          body: fill(items.noLockIn.body, { terms: t.placeholders.terms }),
        }
      : null,
    { icon: TagIcon, title: items.prices.title, body: items.prices.body },
  ];
  const list = all.filter((item) => item !== null).slice(0, 4);
  return (
    <section id="trust" aria-labelledby="trust-title" className="bg-canvas">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
        <SectionHeading id="trust" eyebrow={t.trust.eyebrow} title={t.trust.title} />
        <ul data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {list.map(({ icon: Icon, title, body }) => (
            <li key={title} className={`rounded-card bg-soft p-6 ${cardFill.card}`}>
              <span
                className={`bg-card text-trust grid size-11 place-items-center rounded-[10px] shadow-[0_2px_8px_rgba(23,33,26,0.06)] ${cardFill.icon}`}
              >
                <Icon className="size-6" />
              </span>
              <h3 className={`text-ink mt-5 text-lg font-bold ${cardFill.title}`}>{title}</h3>
              <p className={`text-muted mt-1 text-base ${cardFill.body}`}>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
