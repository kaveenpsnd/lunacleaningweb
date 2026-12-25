import { routes } from "@/i18n/routes";
import { business, whatsappLink } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { ChatIcon, PhoneIcon, QuoteIcon } from "@/components/ui/icons";

const item =
  "flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-card px-2 text-center text-[0.95rem] leading-tight font-semibold";

/** Sticky thumb-zone contact bar on phones: Soita · WhatsApp · Tarjouspyyntö. */
export function MobileBar({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <nav
      aria-label={t.mobileBar.label}
      className="on-dark bg-deep/90 text-on-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/15 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto flex max-w-md gap-2">
        <li className="flex flex-1">
          <a
            href={`tel:${business.phoneE164}`}
            className={`${item} border-control-on-dark border-2`}
          >
            <PhoneIcon className="size-5 shrink-0" />
            {t.contact.call}
          </a>
        </li>
        <li className="flex flex-1">
          <a
            href={whatsappLink(t.contact.whatsappMessage)}
            className={`${item} border-control-on-dark border-2`}
            rel="noopener"
          >
            <ChatIcon className="size-5 shrink-0" />
            {t.contact.whatsapp}
          </a>
        </li>
        <li className="flex flex-1">
          <a href={`${routes.contact[locale]}#quote`} className={`${item} bg-moon text-deep`}>
            <QuoteIcon className="size-5 shrink-0" />
            {t.contact.quote}
          </a>
        </li>
      </ul>
    </nav>
  );
}
