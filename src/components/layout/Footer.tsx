import { business } from "@/config/business";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { navPages, routes } from "@/i18n/routes";
import { FieldText } from "@/components/ui/Placeholder";
import { FacebookIcon, InstagramIcon, LinkedInIcon, TikTokIcon } from "@/components/ui/icons";

const socials = [
  { key: "facebook", label: "Facebook", icon: FacebookIcon },
  { key: "instagram", label: "Instagram", icon: InstagramIcon },
  { key: "tiktok", label: "TikTok", icon: TikTokIcon },
  { key: "linkedin", label: "LinkedIn", icon: LinkedInIcon },
] as const;

const anySocial = Object.values(business.social).some(Boolean);

const socialClass =
  "grid size-11 place-items-center rounded-full bg-white/10 text-on-dark transition-colors duration-200 ease-calm";

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center text-on-dark-muted transition-colors duration-200 ease-calm hover:text-moon hover:underline hover:underline-offset-4";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="on-dark bg-night text-on-dark pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-base md:pb-0">
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-x-4 gap-y-8 px-5 py-10 sm:px-8 md:gap-10 md:py-16 md:max-lg:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-full flex flex-col items-center text-center lg:col-span-1 lg:block lg:text-left">
          {/* Static export serves images as they are, so a plain img is right here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-320.webp"
            srcSet="/images/logo-320.webp 320w, /images/logo-480.webp 480w"
            sizes="176px"
            width={176}
            height={56}
            alt={t.common.logoAlt}
            loading="lazy"
            className="rounded-card box-content h-auto w-44 bg-white px-4 py-3"
          />
          <p className="text-on-dark-muted mt-5 max-w-[30ch]">{t.footer.tagline}</p>
          <ul
            className="mt-5 flex gap-2.5"
            aria-label={anySocial ? t.footer.socialLabel : undefined}
            aria-hidden={anySocial ? undefined : true}
          >
            {socials.map(({ key, label, icon: Icon }) => {
              const url = business.social[key];
              return (
                <li key={key}>
                  {url ? (
                    <a
                      href={url}
                      rel="noopener"
                      aria-label={label}
                      className={`${socialClass} hover:bg-moon hover:text-ink`}
                    >
                      <Icon className="size-5" />
                    </a>
                  ) : (
                    // No address yet: the icon shows, but there is nothing to follow.
                    <span className={socialClass} aria-hidden="true">
                      <Icon className="size-5" />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <nav aria-labelledby="footer-pages">
          <h2 id="footer-pages" className="mb-3 text-lg font-bold">
            {t.nav.footerTitle}
          </h2>
          <ul className="space-y-1">
            {(["home", ...navPages] as const).map((page) => (
              <li key={page}>
                <a href={routes[page][locale]} className={linkClass}>
                  {t.nav[page]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section
          aria-labelledby="footer-contact"
          className="max-md:col-span-2 max-md:row-start-2 max-md:text-center"
        >
          <h2 id="footer-contact" className="mb-3 text-lg font-bold">
            {t.footer.contactTitle}
          </h2>
          <ul className="space-y-1">
            <li>
              <a href={`tel:${business.phoneE164}`} className={`${linkClass} tabular font-bold`}>
                <FieldText field={business.phoneDisplay} />
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email.value}`} className={linkClass}>
                <FieldText field={business.email} />
              </a>
            </li>
            <li className="text-on-dark-muted flex min-h-11 items-center max-md:justify-center">
              <span>
                {t.footer.serviceArea}: <FieldText field={business.city} />
              </span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="footer-company">
          <h2 id="footer-company" className="mb-3 text-lg font-bold">
            {t.footer.companyTitle}
          </h2>
          <ul className="space-y-1">
            <li className="text-on-dark-muted flex min-h-11 items-center">
              <FieldText field={business.legalName} />
            </li>
            {!business.businessId.placeholder && (
              <>
                <li>
                  {t.footer.businessId}: {business.businessId.value}
                </li>
                <li>
                  <a href={business.ytjUrl} className={linkClass} rel="noopener">
                    {t.footer.checkBusinessId}
                  </a>
                </li>
              </>
            )}
            <li>
              <a href={t.footer.privacyHref} className={linkClass}>
                {t.footer.privacy}
              </a>
            </li>
            <li>
              <a href={t.footer.accessibilityHref} className={linkClass}>
                {t.footer.accessibility}
              </a>
            </li>
          </ul>
        </section>

        <p className="text-on-dark-muted col-span-full border-t border-white/15 pt-6 text-sm max-lg:text-center">
          © {new Date().getFullYear()} {business.legalName.value}. {t.footer.rights}
          <span className="mt-1 block">* {t.footer.vatNote}</span>
        </p>
      </div>
    </footer>
  );
}
