@AGENTS.md

# Luna-siivouspalvelu website: project context

## Working rules (from the user)

- **Plan first, then wait for an explicit "yes" / "start"** before building anything new. Present plans and end with an approval question.
- The user only merges PRs. Claude creates the branch, commits, pushes, opens the PR and posts the link.
- Use clearly marked **placeholders** for missing client content and images (yellow `ph` highlight style in samples).

## The client and the brief

A small Finnish home-cleaning company, Luna-siivouspalvelu (Luna cleaning service). Its content is bilingual (FI is primary, EN is secondary).

| Service          | Rate (incl. 25.5% VAT) | Notes                                                           |
| ---------------- | ---------------------- | --------------------------------------------------------------- |
| Regular cleaning | from 33.50 €/h         | Extras: oven, fridge, microwave, sauna                          |
| Moving cleaning  | from 43.50 €/h         | Fridge included. Extras: windows, oven, sauna                   |
| Window cleaning  | 39.50 €/h              | Glass inside and outside where accessible, frames, sills, edges |

- The client's text has room-by-room checklists: living/bedrooms, kitchen, bathroom/WC and other areas.
- The client's own "Our pricing" summary says "Request a quote" for moving and windows. That contradicts the rates above. **Decision:** show "from" rates plus a calculator estimate, and confirm the final price by quote.
- Original client copy (FI and EN) is in `docs/client-copy/`. Room checklists in `src/content/included.ts` use its exact wording.

## Decisions made

- **Stack:** Next.js 16.5 (App Router), React 19.3, TypeScript, Tailwind v4, **static export** (`output: "export"`, `trailingSlash: true`, `images.unoptimized`). `cacheComponents` and `partialPrefetching` must stay **off**, because static export doesn't support them.
- **Hosting:** Cloudflare Pages, deployed from GitHub Actions. Vercel Hobby was ruled out because its free plan doesn't allow commercial use.
- **Repo:** https://github.com/kaveenpsnd/lunacleaningweb (public). PR #1 (CI/CD pipeline) is merged.
- **Pipeline** (`.github/workflows/ci-cd.yml`):
  - quality: lint, typecheck, Prettier, Vitest with coverage
  - build: static export
  - e2e: Playwright desktop + mobile, with axe WCAG 2.2 AA checks
  - lighthouse: mobile and desktop budgets
  - deploy: Cloudflare Pages, a preview per PR and production on `main`, only after every check passes
  - Deploy is skipped with a warning until the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets are added.
- **Form (client's request, decided 2026-12-25):** one simple contact form (name, phone, email, message) on a white card beside the ways to reach us, at the end of Home and at the top of Contact. It replaced the 2-step form and the postal code check. Name is required, plus a phone number or an email. Every "Request a quote" leads to it: on Home to `#quote` on the same page, elsewhere to Contact. The calculator and the Services buttons fill the message with an editable summary (`prefillMessage` in `src/lib/quote/payload.ts`); only IDs and numbers travel in the URL. Heading "Pyydä ilmainen tarjous"; don't say "free survey" unless the client confirms free visits. Requests go to Web3Forms, with React Hook Form + Zod and a honeypot field against spam. The access key comes from the `WEB3FORMS_ACCESS_KEY` repository variable (build env `NEXT_PUBLIC_WEB3FORMS_KEY`); without it the form asks people to call or email.
- **Language:**
  - `/fi/` and `/en/`, with a FI | EN text switcher in the header (no flags).
  - The bare domain `/` is redirected by a Cloudflare Pages Function (`functions/index.ts`):
    - a saved language choice (cookie) wins first
    - otherwise a visitor in Finland goes to `/fi/`, whatever their browser language (Cloudflare's `request.cf.country`)
    - otherwise a Finnish browser language goes to `/fi/`
    - otherwise `/en/`
    - The country step was added on 2026-12-29 at the client's request, because phones in Finland set to English got the English site. It overrides the earlier "no IP/country step" decision; the saved choice still wins, so English speakers in Finland switch once.
  - Only `/` redirects; deep links are never redirected.
  - The deploy job must ship `functions/` too, which needs a workflow change when this is built.
- **Mobile-first** Tailwind styling. Lighthouse checks mobile first.
- **Design direction (decided 2026-12-19):** B "Quiet Moonlit Trust" with C's readability rules. The full spec is `docs/design-spec.md`; primary buttons on light sections use the deep anchor colour so every call to action meets 7:1. **Colours (decided 2026-12-25): "Fresh meadow"**, built on the client's green `#367B00` and yellow `#F8C200` (comparison: https://claude.ai/artifact/FfeYWP3uckWXRHA44uxwhV). **Redesign (decided 2026-12-26)**, a layout in the style of cleanozo.com.au without copying it (mockups in the thread, files in project files `redesign-mockups/`): no green backgrounds. White and the warm off-white `#F7F5F0` alternate; the footer, phone-bar total and calculator result use near-black `#1B1F1C`. The floating white menu bar sits over a full-width photo hero and photo page headers, each with a dark overlay. Yellow is the main button colour (dark text); buttons turn deep green `#2B6300` with white text on hover, and secondary buttons are green outlines. Headings are dark ink, centred on Home sections; the client green is for eyebrows, links and icons. Short texts only: one line per card, three points per service. The mobile phone bar is white. "How it works" bubbles fill green in turn on scroll (`.step` in globals.css). Cards (Why Luna, What we do, Our promise, the contact ways and Contact cards) fill deep green with white text and a yellow icon tile on hover (Chamika chose option A on 2026-12-26; `src/components/ui/card-fill.ts`); phones keep the plain card. Footer social icons come from `business.social` (empty = icon without link, until Chamika sends the addresses). Yellow always carries dark ink text, never white (1.7:1). Placeholders are lilac with a dashed outline so they aren't confused with the brand yellow.
- **Translations (decided 2026-12-19):** plain typed FI/EN dictionaries, no next-intl. A missing key must fail the type check.
- **Hero headline (decided 2026-12-25, changed 2026-12-26):** "Enemmän aikaa sinulle. Siivous kuuluu meille." is the h1, still (no typewriter, Chamika 2026-12-26), after a short line without hyphens: "Siivouspalvelu Porissa" / "Cleaning service in Pori". The hero shows no after-credit price, so no indicative note is needed there. **Hero photos (2026-12-26):** four photos Chamika made (vacuuming, windows, kitchen cabinet, customer on the sofa) change every 6 s with a soft fade (`HeroSlides`). No dots or pause button (Chamika removed them on 2026-12-26, knowing WCAG 2.2.2 asks for a pause control): the photos hold while the pointer or focus is in the hero, and stay still for reduced motion. The hero is minimal: short line, h1, "from €33.50/h*" and the two buttons; the * points to "All prices include 25.5% VAT" in the footer. The h1 is two lines (one sentence each) from 1024 px. No list of points. Phones get 9:16 crops round the person; Calculator, About, FAQ and Contact have their own 21:9 heading photos; Services and Privacy use hero photos (`src/components/ui/page-photos.ts`). The heading band grows gently with the window on wide screens (about 450 px tall at 1440 px, at most 512 px; Chamika asked for a shorter band), and its photo runs to the top behind the menu bar; each heading photo has its plain wall extended upward so the bar never covers a face (no dark band, Chamika 2026-12-26). **Header (2026-12-26):** fixed to the top, hides while scrolling down and returns on scroll up (`AutoHideHeader`). The header phone button and the quote band's second button say "Soita nyt" / "Call us now" (number in screen-reader text). **Services boxes (2026-12-26):** "Good to know" is a full-width box above the room boxes so every box shares the same edges; the service buttons stack at equal width below 1280 px; on phones the price table puts the after-credit price under the rate instead of a third column.
- **Motion (decided 2026-12-25):** a calm set only (`src/components/motion`, globals.css): fade-up below the first screen, calm button and card hovers, form check marks and hints, smooth scroll with a glow on the form, price count-up, FAQ ease-open. No floating labels or bouncing buttons. Exceptions Chamika asked for on 2026-12-26: the Home photo slideshow, and a scroll-linked pan on the other pages' heading photos (from 768 px, the photo slides down to its lower part while the band scrolls away; `.header-pan` in globals.css; off for reduced motion and in browsers without scroll-driven animations). A fixed background was tried and rejected: it hid the people. Playwright runs with reduced motion except `tests/e2e/motion.spec.ts`.
- **Phones and tablets (decided 2026-12-26):** below 1024 px only; the desktop layout is separate. Headings and short texts are centred, while lists, form fields and long paragraphs stay left. The phone hero is centred and sits low on the photo so the faces show, with two equal buttons only as wide as their words. Steps are centred and joined by a line. In the contact section the form comes first and the other ways to reach us after it. The contact bar and the WhatsApp button step aside while the calculator or the form is in use (`QuietBar`, `[data-quiet-bar-zone]`), and the calculator's total bar shows on tablets too. Home's service cards drop their points on phones and lie sideways on tablets. The Services page has shortcut links. The menu closes on an outside tap or Escape. English isn't hyphenated here; Finnish is. Tests: `tests/e2e/small-screens.spec.ts`.
- **Git authorship (decided 2026-12-25):** commits are authored as Chamika (`Kaveen Pasindumal <155834547+kaveenpsnd@users.noreply.github.com>`), with no Claude co-author or session lines, and PR descriptions have no "Generated with Claude Code" footer.
- **Hero buttons (decided 2026-12-19):** "Laske hinta" primary, "Pyydä ilmainen tarjous" secondary. The sticky mobile bar keeps "Tarjouspyyntö" as its filled action.
- **Research checklist:** `docs/research-checklist.md` maps every research recommendation to a phase. Each PR ticks off its items.
- **Review workflow:** every PR is screenshotted on mobile and desktop and checked against the spec and checklist before review.

## Pending decisions

- None. Design, translations, the language redirect and the hero buttons were decided on 2026-12-19, and the build plan was approved.
- The user still has to add the Cloudflare secrets so PRs get preview links.

## Build plan (approved 2026-12-19; phases 1–7 done; launch checklist in `docs/launch-checklist.md`)

**Site structure (decided 2026-12-25, replaces the one-page layout).** Seven pages in each language. Each piece of content has one home page, and other pages only link to it. Addresses are in `src/i18n/routes.ts`. The content pages are built by `src/app/[lang]/[page]/page.tsx`.

| Page             | FI                       | EN                      | Holds                                                                                                                                                        |
| ---------------- | ------------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Home             | `/fi/`                   | `/en/`                  | Hero, calculator, trust strip, short service cards (to Services), how it works, about teaser, contact form (`#quote`)                                        |
| Services         | `/fi/palvelut/`          | `/en/services/`         | One section per service (`#regular`, `#moving`, `#windows`): price, photo, room checklist, "Calculate" and "Request a quote" buttons; then the pricing table |
| Price calculator | `/fi/hintalaskuri/`      | `/en/price-calculator/` | Calculator, tax credit explainer, price FAQ (`#price-faq`)                                                                                                   |
| About            | `/fi/meista/`            | `/en/about/`            | Team text and portrait, five promises, guarantee, service area and travel fee                                                                                |
| FAQ              | `/fi/usein-kysyttya/`    | `/en/faq/`              | Practical questions only; links to the price FAQ                                                                                                             |
| Contact          | `/fi/yhteystiedot/`      | `/en/contact/`          | Contact form (`#quote`), then phone, WhatsApp, email, reply time, cancellation                                                                               |
| Privacy          | `/fi/tietosuojaseloste/` | `/en/privacy/`          | Privacy notice                                                                                                                                               |

- The calculator is on Home and on its own page. Its "Request a quote" goes to the form (on Home: the same page; on the calculator page: Contact) with the choices in the URL (no personal data).
- Menu: Home is the first link (desktop and phone). The floating header bar is exactly as wide as the page content (1120 px container, same side padding). Below 420 px the menu button shows its icon only, so the logo keeps its shape; the phone bar sizes its buttons to their words so "Tarjouspyyntö" fits at 320 px. Desktop links from 1024 px; below that a native `<details>` menu button (works without JS). The sticky mobile bar (Soita · WhatsApp · Tarjouspyyntö) goes to Contact.
- Price and tax questions live only on the calculator page; never repeat a question across pages.
- Every page has its own title, description, hreflang pair and sitemap entry. A new page needs a route, dictionary texts (`pages`), tests and Lighthouse URLs.

Phases:

1. Foundation: i18n routing, design tokens, fonts, header and footer, mobile bar, language redirect at `/`
2. Pricing engine and tests
3. Content sections
4. Calculator UI
5. Quote form
6. SEO (metadata, hreflang + x-default, sitemap, robots, LocalBusiness/CleaningService JSON-LD), privacy page, 404
7. Quality pass

**Calculator rules:**

- Prices are integer cents in one versioned file, `src/config/pricing.ts`, marked PLACEHOLDER.
- `calculateEstimate(input, config)` is a pure function.
- m² bands → suggested hours, editable with −/+, minimum 2 h.
- Add-ons are time × the service's hourly rate: oven 60 min, fridge 60, microwave 15, sauna 60. All of it is labour, so it all counts toward the tax credit.
- Frequency (weekly, every 2 weeks, monthly, one-off) is an input; discounts are 0% for now.
- The output shows the total incl. VAT and an indicative price after the tax credit.
- Under the price breakdown, a note for every service says the price and hours may change depending on how dirty the home is (client request, 2026-12-29; `dirtNote`).
- The tax credit is worked out per year (visits per year × price × 40% − €150, max €2,100) and spread over the visits, so a one-off job under 375 € shows no credit.
- Frequency applies to regular cleaning only; moving and window cleaning are one-off.

**Finnish rules to respect:**

- Tax credit (kotitalousvähennys) 2026–2027: 40% of the VAT-inclusive labour cost, €150 annual own share (omavastuu), €2,100 maximum per person. Labour only. Never promise it as a discount; label it indicative.
- VAT is 25.5%. Consumer prices are shown including VAT.
- Label estimates as preliminary ("arvio, vahvistamme lopullisen hinnan"). Never call it "kustannusarvio": a formal cost estimate may only be exceeded by 15% under the Consumer Protection Act.
- The €150 omavastuu means a single small job can give no credit; say so next to every after-credit figure.
- Show the Y-tunnus and contact details. A bilingual privacy notice is required.
- No consent checkbox on the quote form (Article 6(1)(b) applies). Any marketing opt-in is a separate, unticked box.
- No tracking cookies, so no cookie banner. Cloudflare Web Analytics is fine.
- WCAG 2.2 AA, 44×44 px touch targets, Finnish text must wrap without clipping.

## Missing client content

- **No visible placeholders (decided 2026-12-25).** Chamika asked to remove every detail we don't have from the pages. Unconfirmed items are flags in `business.confirmed` (and `businessId.placeholder`, `prepaymentRegisterConfirmed`) in `src/config/business.ts`; while a flag is off, the site leaves out the badge, FAQ question, table column or sentence that needs it. The privacy notice uses each paragraph's `fallback` wording. To add a detail: write the text in the dictionaries (`placeholders`), then flip the flag. An e2e test fails if any page shows a lilac placeholder.
- **Logo (received 2026-12-25):** `public/images/logo-320.webp` / `logo-480.webp` (trimmed, transparent), in the header and on a white card in the footer. Favicon and app icons use the logo's two leaves; the share image carries the logo.

- **Site address (received 2026-12-31):** `lunasiivouspalvelu.fi`, without www, in `src/config/site.ts` (`NEXT_PUBLIC_SITE_URL` overrides it at build). Canonicals, hreflang, sitemap and JSON-LD use it. The DNS is on Cloudflare; www should redirect to the plain name through a Cloudflare redirect rule.
- **Privacy notice placeholders** (`src/content/privacy.ts`, dictionaries): email provider, transfer safeguards, retention period. The client must review the notice before launch.
- **Pricing placeholders** in `src/config/pricing.ts`: moving hours above 70 m² (up to 70 m² came from the client on 2026-12-29: 20 m² 2 h, 30 m² 2.5 h, 40 m² 3 h, 50 m² 4 h, 60 m² 5 h, 70 m² 6 h; sizes in between use the next size up), minutes per window, add-on minutes. Bump `version` whenever they change.
- **Received 2026-12-25:** phone/WhatsApp, email, city (Pori), team bio, guarantee (contact within 24 h, we find a fix together; never promise a free re-clean), cancellation (24 h notice), response time (24 h on business days), travel fee beyond 20 km (agreed first), regular-cleaning hours per home type (calculator uses home types for regular cleaning).
- **Critical, still missing:** Y-tunnus and prepayment register status (`business.prepaymentRegisterConfirmed`), moving hours above 70 m², window and add-on minutes, minimum visit length.
- **Important, still missing:** insurer, no-lock-in terms, whether supplies and vacuum are included, key and pet policies, staff photos. Full list: `docs/launch-checklist.md`.
- **Photos (decided 2026-12-25):** Chamika generates illustrative photos with Nano Banana Pro (prompts: https://claude.ai/artifact/PBow1d74gvcEhXn8W5E8Zt), overriding the earlier "no AI staff photos" rule. They live in `public/images/` as WebP sizes and render through `src/components/ui/Photo.tsx`. The About team portrait is AI-made by Chamika's choice. Chamika removed every "illustrative image" caption and the footer note on 2026-12-26, knowing visitors may take the portrait for the real team. Swap in real photos of the client's team when they exist.

## Research

The five reports are in `Research Reports/`, which is git-ignored and not to be published: UX benchmark, conversion strategy, compliance checklist, brand design trends, and architecture.

## Local environment notes (Windows)

- Playwright's bundled `chrome-headless-shell.exe` is blocked from running on this PC ("spawn UNKNOWN" / permission denied).
- To run E2E tests locally, use installed Chrome with `channel: "chrome"`, through a temporary config that is not committed. CI on Linux is unaffected.
- `npm run check` runs lint, types, format and unit tests. `npm run test:e2e` and `npm run lighthouse` need `npm run build` first.
