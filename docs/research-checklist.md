# Research checklist

Every recommendation from the five reports in `Research Reports/` that the site has to meet,
mapped to the build phase that delivers it. Each PR ticks off its own items. The reports
themselves stay git-ignored.

Report keys: **UX** = European Cleaning Website UX Benchmark, **CONV** = Finnish Cleaning Website
Conversion Strategy, **COMP** = Finland compliance checklist, **DES** = Nordic Cleaning Brand
Design Trends, **ARCH** = Marketing website architecture.

## Phase 1: Foundation

- [x] `/fi/` and `/en/` as separate static pages with `lang="fi"` / `lang="en"` (COMP, ARCH)
- [x] FI | EN text switcher in the header, visible on mobile, current language marked, no flags (COMP, UX, CONV)
- [x] Switching language keeps the current section anchor where practical (ARCH)
- [x] `/` sends a saved choice first, then visitors in Finland to `/fi/` (client request 2026-12-29, overrides the "no IP-based redirect" advice), then browser language, then `/en/`; deep links never redirect (COMP)
- [x] Phone button in the header (DES direction C, CONV)
- [x] Sticky mobile bar: Soita · WhatsApp (pre-filled text) · Tarjouspyyntö (CONV)
- [x] Sticky elements never cover keyboard focus (COMP)
- [x] Footer: company name, Y-tunnus, ytj.fi check link, contact details, privacy link (COMP, CONV)
- [x] Design tokens from `docs/design-spec.md`, 18px body, ≥7:1 on prices and phone (DES)
- [x] Self-hosted variable fonts with Finnish letters, no layout shift (ARCH, DES)
- [x] 44 × 44px touch targets; no fixed-height buttons; Finnish labels wrap (COMP)
- [x] Missing translation fails the type check (COMP nice-to-have)

## Phase 2: Pricing engine

- [x] Prices as integer cents in one versioned PLACEHOLDER config; calculator and pricing table read it (ARCH)
- [x] `calculateEstimate(input, config)` is pure: no browser state, text or network (ARCH)
- [x] m² bands → suggested hours, editable, minimum 2 h (UX)
- [x] Frequency field (weekly, every 2 weeks, monthly, one-off), discounts 0% for now (UX)
- [x] Add-ons as time × hourly rate (UX, DES)
- [x] Tax credit: 40% of VAT-inclusive labour, €150 annual omavastuu, €2,100 cap, labour only (all)
- [x] Output says a single small job may give no credit because of the €150 omavastuu (COMP, UX). The engine flags it (`noCreditFromThisAlone`) and the calculator shows it.
- [x] Config validated at build time: no overlapping bands, duplicate IDs or negative prices (ARCH)
- [x] Tests: minimums, band edges, rounding, invalid values, deterministic output (ARCH)

## Phase 3: Content sections

- [x] Hero H1 names the services and the city: "Kotisiivous, muuttosiivous ja ikkunanpesu [Kaupunki]" (CONV)
- [x] Hero shows from-price incl. VAT and the indicative after-credit price with a footnote (UX)
- [x] Trust strip, max 4 items: prepayment register, insured, same familiar cleaner, no lock-in (CONV, UX)
- [x] 3 service cards with from-price, typical duration and a link into the calculator (UX, CONV)
- [x] What's included: 3 tabs, room accordions, first room open, ✓ / ○ + time / — (CONV, DES)
- [x] Exclusions that matter are never hidden in a closed accordion (CONV)
- [x] Pricing table states VAT, minimum visit, and whether supplies, vacuum and travel are included (UX, COMP) (supplies and travel are a placeholder until the client confirms)
- [x] "From" prices are realistic and their conditions are stated (COMP)
- [x] How it works: estimate → we confirm scope and price → cleaning → itemised invoice for OmaVero (UX, CONV)
- [x] Tax credit explainer with a dated worked example; adult children can claim for parents; service voucher (palveluseteli) and housing-company invoices don't qualify (DES, CONV)
- [x] Explain the credit in plain English on `/en/` for expats (CONV)
- [x] About: real founder or team placeholder, never AI-generated staff photos (CONV, DES)
- [x] Reviews block shows a service promise until real reviews exist; never invented reviews (CONV)
- [ ] Service area listed by municipality (UX, CONV) The slot is in About; the municipalities are a placeholder until the client sends them.
- [x] FAQ: tax credit and how to claim, supplies, keys, pets, cancellation, insurance, move-out prep, windows (CONV, UX)
- [x] Copy is calm and factual: no superlatives, countdowns or "BOOK NOW" (CONV, UX)
- [x] Estimates say "arvio", never "kustannusarvio" (COMP: 15% rule)
- [x] Monoline icons including sauna, floor drain and glass shower wall (DES). The floor drain icon is ready; the client copy has no drain item yet, so it is not shown.
- [x] Moon-phase motif used quietly; "luna" always paired with "kotisiivous / home cleaning" (DES)

## Phase 4: Calculator UI

- [x] Service tabs, m², frequency, −/+ hours, add-ons; labelled inputs with visible units (UX, ARCH)
- [x] Shows total incl. 25.5% VAT and the indicative after-credit price with the €150 note (UX)
- [x] Labelled "Arvio – vahvistamme lopullisen hinnan" (COMP)
- [x] Result changes are announced to screen readers once, not on every keystroke (COMP, ARCH)
- [x] Fieldsets and legends for grouped choices; keyboard usable (COMP)
- [x] "Request a quote with this estimate" moves the selections to the form (UX). The button puts the selection in the address; the form reads it in phase 5.

## Phase 5: Quote form

- [x] Two steps. Step 1: service, m² or window count, postal code. Step 2: name, email, phone (optional), notes (CONV)
- [x] Out-of-area postal codes get a friendly message and still reach the client (UX). Area list is a placeholder; every code is accepted until it is filled in.
- [x] Prefilled from URL params with language-independent IDs and numbers only; no personal data in the URL (ARCH, COMP)
- [x] `autocomplete` on name, email, tel, postal-code (CONV)
- [x] Visible labels, errors in text next to the field, an error summary that receives focus (COMP, ARCH)
- [x] No consent checkbox; any marketing opt-in is separate and unticked (COMP)
- [x] Notes field doesn't invite sensitive information (COMP)
- [x] Submit says "Lähetä tarjouspyyntö"; microcopy states the reply-time promise and "no obligation" (CONV)
- [x] Confirmation screen repeats service, m² and postal code, plus a WhatsApp link for photos (CONV)
- [x] Failure shows a retry and the phone and email (ARCH, COMP)
- [x] Honeypot against spam (decided)
- [x] Playwright: calculator → form hand-off in both languages, and back navigation (ARCH). Hand-off is tested on `/en/`; sending and errors on both.

## Phase 6: SEO, privacy, 404

- [x] Localised titles, descriptions and Open Graph (ARCH). Open Graph is text only; a share image can come with the client's photos.
- [x] Self-canonical per language, reciprocal hreflang, x-default (COMP, ARCH)
- [x] Sitemap with both languages; robots points to it (ARCH)
- [x] CleaningService JSON-LD matching visible content: name, phone, areaServed, priceRange (ARCH, CONV). Phone, email, Y-tunnus and area are added automatically once they stop being placeholders.
- [x] FAQ markup is optional; no rich result expected (ARCH, CONV). Left out on purpose.
- [x] Privacy notice FI/EN: controller, purposes, legal basis, Web3Forms as processor, retention, transfers, rights, complaint to the Data Protection Ombudsman (COMP)
- [x] Privacy link in the footer and beside the form (COMP)
- [x] Accessibility feedback contact (COMP)
- [x] 404 page in both languages (ARCH)

## Phase 7: Quality pass

- [x] Lighthouse mobile ≥ 90 performance; LCP ≤ 2.5 s, CLS ≤ 0.1 in the lab (ARCH)
- [x] axe clean in both languages; manual keyboard, 200% zoom and 320px width checks (COMP)
- [x] Every price uses `Intl.NumberFormat` with the page locale (33,50 € / €33.50) (COMP)
- [x] Long Finnish words checked on a 320px screen (COMP, DES)
- [x] Reduced motion respected (ARCH, DES)
- [ ] Images pre-sized AVIF/WebP with fixed aspect ratios; hero loads eagerly (ARCH). Waits for the client's photos; the image slots already hold fixed aspect ratios.
- [x] No cookies set; Cloudflare Web Analytics only (COMP). Only the functional language-choice cookie, named in the privacy notice. Analytics is not switched on yet.
- [x] All placeholders listed for the client in one place (`docs/launch-checklist.md`)

## After launch (not code)

- Google Business Profile, consistent name/address/phone, Finnish directory listings (CONV)
- Review requests within 24 hours; embed real reviews once there are 5–10 (CONV)
- Luotettava Kumppani mark when eligible (CONV)
- City landing pages with real local details (CONV)
