# Launch checklist

Everything the site still needs before it goes live. Yellow `[…]` text and striped photo boxes on the
site are the same items, so a quick look at `/fi/` shows what is left.

## 1. From the client

### Critical (the site shouldn't launch without these)

| What                                                                                            | Where it goes                                                                          |
| ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Y-tunnus (business ID)                                                                          | `src/config/business.ts` → `businessId`                                                |
| Prepayment register (ennakkoperintärekisteri) status: customers need it to claim the tax credit | Trust strip text in `src/i18n/dictionaries/fi.ts` and `en.ts` → `trust.items.register` |
| Phone number                                                                                    | `business.ts` → `phoneDisplay` **and** `phoneE164`                                     |
| WhatsApp number                                                                                 | `business.ts` → `whatsappNumber` (digits only)                                         |
| Email address                                                                                   | `business.ts` → `email`                                                                |
| City / service area                                                                             | `business.ts` → `city`; municipalities in the dictionaries → `about.area`              |
| Postal codes served                                                                             | `src/config/service-area.ts` → `postalPrefixes` (e.g. `["33", "34"]`)                  |
| Hours per home size (regular and moving cleaning), minutes per window, add-on minutes           | `src/config/pricing.ts` → bands, `minutesPerWindow`, add-ons. **Bump `version`.**      |
| Minimum visit length                                                                            | `pricing.ts` → `minHours`; remove the `minimum` placeholder in the pricing table       |
| Domain name                                                                                     | `src/config/site.ts`, or set `NEXT_PUBLIC_SITE_URL` in the build                       |

### Important

| What                                                   | Where it goes                                                    |
| ------------------------------------------------------ | ---------------------------------------------------------------- |
| Insurer and insurance details                          | Dictionaries → `placeholders.insurer`, `placeholders.insurance`  |
| Guarantee, cancellation and "no lock-in" terms         | Dictionaries → `placeholders.terms`, `placeholders.cancellation` |
| Supplies, vacuum and travel: included or not?          | Dictionaries → `placeholders.supplies`                           |
| Response-time promise                                  | Dictionaries → `placeholders.response`                           |
| Key and pet policies                                   | Dictionaries → `placeholders.keys`, `placeholders.pets`          |
| Typical hours on the service cards                     | Dictionaries → `services.items.*.typical`                        |
| Cleaner introduction (name, experience, languages)     | Dictionaries → `about.bio`                                       |
| Does cleaning include the floor drain? (icon is ready) | `src/content/included.ts`, add an item with `icon: "drain"`      |

### Privacy notice (`/fi/tietosuojaseloste/`, `/en/privacy/`)

The client must read the whole notice; it is a template, not legal advice. Fill in:

- email provider's name → dictionaries `privacy.placeholders.emailProvider`
- safeguards for data handled outside the EU/EEA → `privacy.placeholders.transfers`
- how long quote requests are kept → `privacy.placeholders.retention`
- update `privacyUpdated` in `src/content/privacy.ts` when the text changes

### Photos

Take your own; never AI-generated people. Each striped box on the site names the photo it needs:
hero (cleaner in a kitchen), three service cards, and the cleaner portrait in About. Room shots from
Unsplash or Pexels are fine until then. Replace `ImageSlot` with an `<img>` with real `alt` text.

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
