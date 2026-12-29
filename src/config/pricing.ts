// PARTLY PLACEHOLDER PRICE LIST. Hourly rates and the regular-cleaning hours per home type come
// from the client (2026-12-25: studio 1–3 h, two-room 2–4 h, three-room 3–5 h, more 4–6 h; we
// suggest the middle of each range, never below minHours), and so do the moving hours up to 70 m²
// (2026-12-29). The moving hours above 70 m², minutes per window and add-on minutes are estimates
// until the client confirms them (CLAUDE.md, "Missing client content"). Change the version whenever anything here changes: quote requests carry it.
// All money is in integer cents incl. 25.5% VAT. A broken list throws and fails the build.
import { assertValidPricingConfig } from "@/lib/pricing/validate";
import type { PricingConfig } from "@/lib/pricing/types";

export const pricing: PricingConfig = assertValidPricingConfig({
  version: "2026-12-29-moving",
  placeholder: true,
  vatRateBp: 2550,
  minHours: 2,
  maxHours: 20,
  hourStep: 0.5,
  frequencies: {
    weekly: { visitsPerYear: 52, discountBp: 0 },
    biweekly: { visitsPerYear: 26, discountBp: 0 },
    monthly: { visitsPerYear: 12, discountBp: 0 },
    oneoff: { visitsPerYear: 1, discountBp: 0 },
  },
  // Kotitalousvähennys for work paid in 2026–2027 (vero.fi).
  taxCredit: {
    years: "2026–2027",
    rateBp: 4000,
    annualDeductibleCents: 15000,
    annualMaxCents: 210000,
  },
  services: {
    regular: {
      id: "regular",
      hourlyRateCents: 3350,
      sizing: {
        kind: "rooms",
        options: [
          { rooms: 1, typicalMin: 1, typicalMax: 3, hours: 2 },
          { rooms: 2, typicalMin: 2, typicalMax: 4, hours: 3 },
          { rooms: 3, typicalMin: 3, typicalMax: 5, hours: 4 },
          { rooms: 4, typicalMin: 4, typicalMax: 6, hours: 5 },
        ],
      },
      addons: [
        { id: "oven", kind: "fixed", minutes: 60 },
        { id: "fridge", kind: "fixed", minutes: 60 },
        { id: "microwave", kind: "fixed", minutes: 15 },
        { id: "sauna", kind: "fixed", minutes: 60 },
      ],
      frequencies: ["weekly", "biweekly", "monthly", "oneoff"],
    },
    moving: {
      id: "moving",
      hourlyRateCents: 4350,
      sizing: {
        kind: "area",
        minM2: 15,
        maxM2: 200,
        bands: [
          // From the client, 2026-12-29:
          { maxM2: 20, hours: 2 },
          { maxM2: 30, hours: 2.5 },
          { maxM2: 40, hours: 3 },
          { maxM2: 50, hours: 4 },
          { maxM2: 60, hours: 5 },
          { maxM2: 70, hours: 6 },
          // Our estimates until the client gives hours for larger homes:
          { maxM2: 80, hours: 7.5 },
          { maxM2: 100, hours: 9 },
          { maxM2: 130, hours: 11 },
          { maxM2: 160, hours: 13 },
          { maxM2: 200, hours: 16 },
        ],
      },
      // The fridge is included in moving cleaning, so it is not an add-on here.
      addons: [
        { id: "oven", kind: "fixed", minutes: 60 },
        { id: "sauna", kind: "fixed", minutes: 60 },
        { id: "windows", kind: "perUnit", minutesPerUnit: 15, maxUnits: 60 },
      ],
      frequencies: ["oneoff"],
    },
    windows: {
      id: "windows",
      hourlyRateCents: 3950,
      sizing: { kind: "windows", minWindows: 1, maxWindows: 60, minutesPerWindow: 15 },
      addons: [],
      frequencies: ["oneoff"],
    },
  },
});
