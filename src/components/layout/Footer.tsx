import { business } from "@/config/business";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { navPages, routes } from "@/i18n/routes";
import { FieldText } from "@/components/ui/Placeholder";

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="on-dark bg-night text-on-dark pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-base md:pb-0">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-3">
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

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="mb-3 text-lg font-bold">
            {t.footer.contactTitle}
          </h2>
          <ul className="space-y-1">
            <li>
              <a
                href={`tel:${business.phoneE164}`}
                className={`${linkClass} tabular text-xl font-bold`}
              >
                <FieldText field={business.phoneDisplay} />
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email.value}`} className={linkClass}>
                <FieldText field={business.email} />
              </a>
            </li>
            <li className="text-on-dark-muted">
              {t.footer.serviceArea}: <FieldText field={business.city} />
            </li>
          </ul>
        </section>

        <section aria-labelledby="footer-company">
          <h2 id="footer-company" className="mb-3 text-lg font-bold">
            {t.footer.companyTitle}
          </h2>
          <ul className="space-y-1">
            <li>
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

        <p className="text-on-dark-muted text-sm sm:col-span-2 lg:col-span-3">
          © {new Date().getFullYear()} {business.legalName.value}. {t.footer.rights}{" "}
          {t.footer.illustrative}
        </p>
      </div>
    </footer>
  );
}
