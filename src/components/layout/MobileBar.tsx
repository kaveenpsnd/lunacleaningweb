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
      className="bg-canvas/95 border-line fixed inset-x-0 bottom-0 z-40 border-t px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(23,33,26,0.08)] backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto flex max-w-md gap-2">
        <li className="flex flex-1">
          <a
            href={`tel:${business.phoneE164}`}
            className={`${item} border-line text-deep border-2`}
          >
            <PhoneIcon className="size-5 shrink-0" />
            {t.contact.call}
          </a>
        </li>
        <li className="flex flex-1">
          <a
            href={whatsappLink(t.contact.whatsappMessage)}
            className={`${item} border-line text-deep border-2`}
            rel="noopener"
          >
            <ChatIcon className="size-5 shrink-0" />
            {t.contact.whatsapp}
          </a>
        </li>
        <li className="flex flex-1">
          <a href={`${routes.contact[locale]}#quote`} className={`${item} bg-moon text-ink`}>
            <QuoteIcon className="size-5 shrink-0" />
            {t.contact.quote}
          </a>
        </li>
      </ul>
    </nav>
  );
}

/** From 768px up the phone bar is gone: a round WhatsApp button stays in the corner instead. */
export function WhatsAppButton({ t }: { t: Dictionary }) {
  return (
    <a
      href={whatsappLink(t.contact.whatsappMessage)}
      rel="noopener"
      aria-label={t.contact.whatsapp}
      className="bg-deep text-on-dark hover:bg-moon hover:text-ink ease-calm fixed right-5 bottom-5 z-40 hidden size-14 place-items-center rounded-full shadow-[0_10px_28px_rgba(23,33,26,0.3)] transition-colors duration-200 md:grid"
    >
      <ChatIcon className="size-7" />
    </a>
  );
}
