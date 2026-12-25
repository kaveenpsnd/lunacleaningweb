import { FieldText, Placeholder } from "@/components/ui/Placeholder";
import { fill } from "@/components/ui/fill";
import { PersonIcon, ReceiptIcon, ShieldIcon, UnlockIcon } from "@/components/ui/icons";
import { business } from "@/config/business";
import type { Dictionary } from "@/i18n/get-dictionary";

export function TrustStrip({ t }: { t: Dictionary }) {
  const { items } = t.trust;
  const list = [
    {
      icon: ReceiptIcon,
      ...items.register,
      title: business.prepaymentRegisterConfirmed ? (
        items.register.title
      ) : (
        <Placeholder>{items.register.title}</Placeholder>
      ),
      body: fill(items.register.body, { id: <FieldText field={business.businessId} /> }),
    },
    {
      icon: ShieldIcon,
      ...items.insured,
      body: fill(items.insured.body, {
        insurer: <Placeholder>{t.placeholders.insurer}</Placeholder>,
      }),
    },
    { icon: PersonIcon, ...items.sameCleaner, body: items.sameCleaner.body },
    {
      icon: UnlockIcon,
      ...items.noLockIn,
      body: fill(items.noLockIn.body, { terms: <Placeholder>{t.placeholders.terms}</Placeholder> }),
    },
  ];
  return (
    <section id="trust" aria-labelledby="trust-title" className="border-line bg-card border-b">
      <div className="mx-auto max-w-[1120px] px-5 py-10 sm:px-8">
        <h2 id="trust-title" className="sr-only">
          {t.trust.title}
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map(({ icon: Icon, title, body }, i) => (
            <li key={i} className="flex gap-3">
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
