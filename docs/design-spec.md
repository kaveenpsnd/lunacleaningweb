# Design spec: "Quiet Moonlit Trust" with readability rules

Direction **B** (Quiet Moonlit Trust) from `design-samples/b.html`, with **C's readability rules**
(18px body text, at least 7:1 contrast on prices, phone numbers and checklists, a phone button in
the header). Source: `Research Reports/Nordic Cleaning Brand Design Trends.pdf`, sections 1, 2, 4,
6 and 7. Status: **approved**. The tokens live in Tailwind v4 `@theme` in `src/app/globals.css`
(the dark slate is named `deep` so it doesn't clash with Tailwind's own `slate` palette).

## 1. Colour

**Updated 2026-12-25** to the client's wish for light green, light yellow and white. The research
rules still apply: calm Nordic pastels as backgrounds only, one deep anchor colour for text and
buttons, and at least 7:1 on every call to action, price and phone number. Token names are kept
from the first palette so components did not change.

| Token             | Hex       | Use                                                                                                                              |
| ----------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `canvas`          | `#FFFFFF` | Page background                                                                                                                  |
| `card`            | `#FFFFFF` | Cards, form fields                                                                                                               |
| `sage`            | `#EAF2E6` | Light green: alternating sections (`tone="tinted"`), inner panels                                                                |
| `butter`          | `#FBF3D3` | Light yellow: tax credit band (`tone="warm"`), estimate panels                                                                   |
| `ink`             | `#17241D` | Body text, prices, phone numbers                                                                                                 |
| `deep`            | `#244236` | Forest green: headings, dark bands, primary buttons on light                                                                     |
| `trust`           | `#3F6B4F` | Leaf green: eyebrows, links, bullets                                                                                             |
| `moon`            | `#F2DC86` | Honey yellow: primary button on dark bands                                                                                       |
| `mist`            | `#C9DEC0` | Mint: image-slot stripes, tints only                                                                                             |
| `muted`           | `#4B5A51` | Secondary text, captions, add-on times                                                                                           |
| `on-dark`         | `#FFFFFF` | Text on `deep`                                                                                                                   |
| `on-dark-muted`   | `#C9DEC0` | Secondary text on `deep`                                                                                                         |
| `line`            | `#D9E5D3` | Decorative borders and dividers only                                                                                             |
| `control`         | `#6E8577` | Borders of inputs, checkboxes and ghost buttons on light (3:1)                                                                   |
| `control-on-dark` | `#8FB39A` | Ghost button border on `deep`                                                                                                    |
| `included`        | `#3F6B4F` | ✓ mark for included tasks                                                                                                        |
| `placeholder`     | `#F3E1F0` | Lilac highlight with a dashed `placeholder-edge` outline, removed at launch. Lilac so it is never confused with the brand yellow |

Pastels (`sage`, `butter`, `moon`, `mist`, `line`) are never used for text on light backgrounds.

### Measured contrast (WCAG 2.2)

| Text / element          | Background        | Ratio       | Target                   |
| ----------------------- | ----------------- | ----------- | ------------------------ |
| `ink`                   | `card`            | 16.1:1      | 7:1 prices, phone, body  |
| `ink`                   | `sage` / `butter` | 14.0:1      | 7:1                      |
| `deep`                  | `card`            | 11.0:1      | 7:1 headings             |
| `deep`                  | `sage` / `butter` | 9.6:1       | 7:1                      |
| `on-dark`               | `deep`            | 11.0:1      | 7:1 hero and footer      |
| `deep` (button text)    | `moon`            | 8.1:1       | 7:1 primary on dark      |
| `on-dark` (button text) | `deep`            | 11.0:1      | 7:1 primary on light     |
| `on-dark-muted`         | `deep`            | 7.7:1       | 4.5:1                    |
| `muted`                 | `card`            | 7.3:1       | 4.5:1 secondary text     |
| `muted`                 | `sage`            | 6.4:1       | 4.5:1                    |
| `trust` (links)         | `card` / `sage`   | 6.1 / 5.4:1 | 4.5:1, always underlined |
| `included` ✓            | `card`            | 6.1:1       | 3:1 non-text             |
| `control` border        | `card` / `sage`   | 4.0 / 3.5:1 | 3:1 non-text             |
| `control-on-dark`       | `deep`            | 4.8:1       | 3:1 non-text             |

## 2. Type

| Role             | Font                  | Size mobile / desktop | Line height |
| ---------------- | --------------------- | --------------------- | ----------- |
| H1               | Fraunces 600          | 36 / 52px             | 1.1         |
| H2               | Fraunces 600          | 28 / 38px             | 1.2         |
| H3               | Plus Jakarta Sans 700 | 20 / 22px             | 1.3         |
| Body             | Plus Jakarta Sans 400 | **18px** both         | 1.6         |
| Small / captions | Plus Jakarta Sans 400 | 15px, never smaller   | 1.5         |
| Price, phone     | Plus Jakarta Sans 700 | 24px+, tabular nums   | 1.2         |
| Calculator total | Fraunces 600          | 40 / 44px, tabular    | 1.1         |

- Self-host both as variable fonts with `next/font/local`, subset to Latin + Latin-1 (covers ä, ö, å).
- `font-variant-numeric: tabular-nums` on every price so gross and after-credit prices line up.
- Headings use `text-wrap: balance`; body uses `hyphens: auto` with the right `lang`, so words like
  _kotitalousvähennys_ and _muuttosiivouspalvelu_ wrap instead of overflowing.
- Test strings for every component: "Säännöllinen kotisiivous", "Ennakkoperintärekisterissä",
  "kotitalousvähennyksen jälkeen".

## 3. Space, shape, depth

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px. Sections: 48px mobile, 64px tablet, 96px desktop.
- Content width: 1120px max; text blocks 65ch max.
- Radius: 10px cards and buttons, 6px inputs and chips, full round for pills.
- Shadow: one soft level only, `0 1px 2px rgb(8 16 13 / 0.06)`. Cards rely on `line` borders.
- Frosted glass (`backdrop-filter: blur`) only on the sticky mobile bar, never behind body text.

## 4. Components

- **Touch targets:** 44 × 44px minimum on every control, 48px height on buttons.
- **Buttons:** primary (filled), secondary (ghost with `control` border), text link. Labels never
  truncate; buttons grow in height when Finnish text wraps.
- **Header:** logo "luna" + descriptor "KOTISIIVOUS / HOME CLEANING", FI | EN text switch (current
  language underlined, `aria-current`), phone button with number visible from 768px up and an icon
  - "Soita" below that. No flags.
- **Sticky mobile bar:** Soita · WhatsApp · Tarjouspyyntö, the last one filled. Hidden from 768px
  up. Page gets bottom padding so it never covers content or focus.
- **Focus:** 3px `trust` outline with 2px offset on light, `moon` on dark. Never removed.
- **Checklist marks:** ✓ in `included` for included tasks; hollow ○ in `muted` plus time
  ("Uuni 60 min") for add-ons; a quiet — for not included. No red ×.
- **Accordions:** native `<details>`/`<summary>`, first room open by default. Exclusions that
  change the price are never hidden in a closed accordion.
- **Placeholders:** `ph` class with the lilac dashed highlight and square brackets, e.g. `[Kaupunki]`.

## 5. Icons and imagery

- One monoline icon set: 24px grid, 1.5px stroke, round joins, drawn as inline SVG. No icon font.
- Custom Finnish icons: sauna (bench slats and steam), floor drain (square grate), glass shower
  wall, oven, fridge, window, key.
- Moon-phase motif (crescent → full) as a quiet accent in the hero and for visit frequency. No
  sparkles or mascots.
- Photos: real photos from the client later. Until then, Unsplash or Pexels room details in soft
  daylight (wood, linen, clean sink). Never AI-generated staff. Every image has a fixed aspect ratio
  and is served as pre-sized AVIF/WebP.

## 6. Motion

- 200–300ms, `cubic-bezier(0.2, 0, 0, 1)`, CSS transitions only (no animation library).
- Used for accordion open, tab change, button hover and the calculator total updating.
- Everything is off under `prefers-reduced-motion: reduce`.

## 7. Fixes carried over from the samples

- C's large header phone button wrapped the number onto three lines on mobile. The phone button
  keeps `white-space: nowrap` and shows only "Soita" below 768px.
- B's hero ghost button border becomes `control-on-dark` (4.2:1).
