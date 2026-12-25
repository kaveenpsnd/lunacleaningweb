import { fill } from "@/components/ui/fill";
import {
  ClockIcon,
  PersonIcon,
  PinIcon,
  ReceiptIcon,
  ShieldIcon,
  UnlockIcon,
} from "@/components/ui/icons";
import { business } from "@/config/business";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * Up to four reasons to choose Luna. Claims the client hasn't confirmed yet (prepayment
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
    { icon: PersonIcon, title: items.sameCleaner.title, body: items.sameCleaner.body },
    { icon: ClockIcon, title: items.reply.title, body: items.reply.body },
    { icon: PinIcon, title: items.local.title, body: items.local.body },
    business.confirmed.noLockInTerms
      ? {
          icon: UnlockIcon,
          title: items.noLockIn.title,
          body: fill(items.noLockIn.body, { terms: t.placeholders.terms }),
        }
      : null,
  ];
  const list = all.filter((item) => item !== null).slice(0, 4);
  return (
    <section id="trust" aria-labelledby="trust-title" className="border-line bg-card border-b">
      <div className="mx-auto max-w-[1120px] px-5 py-10 sm:px-8">
        <h2 id="trust-title" className="sr-only">
          {t.trust.title}
        </h2>
        <ul
          className={`grid gap-6 sm:grid-cols-2 ${list.length === 3 ? "md:grid-cols-3" : "lg:grid-cols-4"}`}
        >
          {list.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-3">
              <Icon className="text-trust mt-0.5 size-7 shrink-0" />
              <div>
                <h3 className="text-deep font-bold">{title}</h3>
                <p className="text-muted mt-1 text-base">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
