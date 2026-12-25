# Launch checklist

Everything the site still needs before it goes live. Missing details are hidden on the site, not shown as
placeholders: each one has a flag in `business.confirmed` (`src/config/business.ts`). When the client supplies a
detail, write its text in the dictionaries (`placeholders`) and flip its flag.

**Shown nowhere until supplied:** business ID, prepayment register badge, insurance badge and FAQ answer, no-lock-in
badge, supplies, key and pet answers, minimum visit column, typical hours for moving and window cleaning, and three
privacy notice details (email provider, transfer safeguards, retention period). Finnish businesses must show the
business ID on their website, and the privacy notice is incomplete without the last three, so these block launch.

## 1. From the client

Received 2026-12-25 and now on the site: phone and WhatsApp (+358 45 7735 4985), email, city (Pori),
team bio, satisfaction guarantee, cancellation terms, response time, travel fee beyond 20 km,
regular-cleaning hours per home type, and the light green, light yellow and white colours, and the logo.

### Critical (the site shouldn't launch without these)

| What                                                                                            | Where it goes                                                                                                  |
| ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Y-tunnus (business ID)                                                                          | `src/config/business.ts` → `businessId`                                                                        |
| Prepayment register (ennakkoperintärekisteri) status: customers need it to claim the tax credit | `business.ts` → set `prepaymentRegisterConfirmed: true` (trust strip and FAQ stop showing it as a placeholder) |
| Moving-cleaning hours, minutes per window, add-on minutes                                       | `src/config/pricing.ts` → moving bands, `minutesPerWindow`, add-ons. **Bump `version`.**                       |
| Do the home-type hours (1–3 h studio … 4–6 h) apply to regular cleaning only, and one cleaner?  | `pricing.ts` → regular `options`; tell us if moving should use home types too                                  |
| Minimum visit length (the calculator uses 2 h for now)                                          | `pricing.ts` → `minHours`; remove the `minimum` placeholder in the pricing table                               |
| Domain name                                                                                     | `src/config/site.ts`, or set `NEXT_PUBLIC_SITE_URL` in the build                                               |

### Important

| What                                                   | Where it goes                                                   |
| ------------------------------------------------------ | --------------------------------------------------------------- |
| Insurer and insurance details                          | Dictionaries → `placeholders.insurer`, `placeholders.insurance` |
| "No lock-in" terms (pause or stop any time?)           | Dictionaries → `placeholders.terms`                             |
| Cleaning products and vacuum: included or not?         | Dictionaries → `placeholders.supplies`                          |
| Travel fee amount beyond 20 km (optional)              | Dictionaries → `about.travel`                                   |
| Key and pet policies                                   | Dictionaries → `placeholders.keys`, `placeholders.pets`         |
| Typical hours for moving and window cleaning           | Dictionaries → `services.items.moving/windows.typical`          |
| Does cleaning include the floor drain? (icon is ready) | `src/content/included.ts`, add an item with `icon: "drain"`     |

### Privacy notice (`/fi/tietosuojaseloste/`, `/en/privacy/`)

The client must read the whole notice; it is a template, not legal advice. Fill in:

- email provider's name → dictionaries `privacy.placeholders.emailProvider`
- safeguards for data handled outside the EU/EEA → `privacy.placeholders.transfers`
- how long quote requests are kept → `privacy.placeholders.retention`
- update `privacyUpdated` in `src/content/privacy.ts` when the text changes

### Photos

The hero, the three service cards and the About team photo are illustrative images generated with
Nano Banana Pro (2026-12-25), marked as illustrative on the site. Replace them with real photos of
the client's team and work when possible: save WebP files in `public/images/` under the same names
and sizes, and remove the "Illustrative image" caption once the About photo shows the real team.

## 2. For you (site owner)

- [ ] **Cloudflare:** add the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets, so every PR gets a preview link and `main` deploys to production.
- [ ] **Web3Forms:** add the `WEB3FORMS_ACCESS_KEY` repository variable (GitHub → Settings → Secrets and variables → Actions → Variables). Then send one test request from the live site and check that it arrives.
- [ ] **Domain:** connect it in Cloudflare Pages and set it in `src/config/site.ts`.
- [ ] After launch: submit `https://<domain>/sitemap.xml` in Google Search Console.
- [ ] Optional: turn on Cloudflare Web Analytics (cookieless, so still no cookie banner).

## 3. Already checked (phase 7)

- Lighthouse, mobile: performance 92–98, accessibility, best practices and SEO 100 on all four pages; LCP 0.9 s, CLS 0. CI now fails if LCP > 2.5 s or CLS > 0.1 on any page.
- axe WCAG 2.2 AA clean on every page in both languages.
- 320 px and 200% zoom: no sideways scrolling, no clipped text. Every link and button is at least 44 × 44 px. Full keyboard journey from calculator to a sent request. Reduced motion respected.
- Without JavaScript the prices, default estimate and contact details still show, with a note about the calculator and form.

Possible later improvement: the quote form's validation library adds most of the page's JavaScript
(about 350 ms of blocking time on a slow phone). Loading it only when the form is reached would push
mobile performance closer to 100.
