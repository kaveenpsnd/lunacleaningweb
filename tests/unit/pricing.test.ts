import { describe, expect, it } from "vitest";
import { pricing as livePricing } from "@/config/pricing";
import { calculateEstimate, suggestHours } from "@/lib/pricing/calculate";
import { fromPrices } from "@/lib/pricing/from-prices";
import { queryToSelection, selectionToQuery } from "@/lib/pricing/query";
import type { EstimateInput, PricingConfig } from "@/lib/pricing/types";
import { assertValidPricingConfig, validatePricingConfig } from "@/lib/pricing/validate";

// The engine maths is tested on a fixed copy of the price list where regular cleaning is sized
// by m², so these numbers don't move when the client's real figures change. The live list
// (regular cleaning by home type) has its own tests at the end.
const pricing: PricingConfig = structuredClone(livePricing);
pricing.services.regular.sizing = {
  kind: "area",
  minM2: 15,
  maxM2: 200,
  bands: [
    { maxM2: 40, hours: 2 },
    { maxM2: 60, hours: 2.5 },
    { maxM2: 80, hours: 3 },
    { maxM2: 100, hours: 3.5 },
    { maxM2: 130, hours: 4 },
    { maxM2: 160, hours: 5 },
    { maxM2: 200, hours: 6 },
  ],
};

const clone = (): PricingConfig => structuredClone(pricing);

function estimate(input: EstimateInput, config: PricingConfig = pricing) {
  const result = calculateEstimate(input, config);
  if (!result.ok) throw new Error(`Expected an estimate, got ${JSON.stringify(result.errors)}`);
  return result.estimate;
}

function errorsOf(input: EstimateInput, config: PricingConfig = pricing) {
  const result = calculateEstimate(input, config);
  return result.ok ? [] : result.errors.map((e) => e.code);
}

describe("suggested hours", () => {
  it("uses the m² band, with each band's upper edge included", () => {
    const regular = pricing.services.regular;
    expect(suggestHours(regular, 15, pricing)).toBe(2);
    expect(suggestHours(regular, 40, pricing)).toBe(2);
    expect(suggestHours(regular, 40.5, pricing)).toBe(2.5);
    expect(suggestHours(regular, 200, pricing)).toBe(6);
  });

  it("uses the client's moving hours, with sizes in between going to the next size up", () => {
    const { moving } = livePricing.services;
    const hours = [15, 20, 25, 30, 40, 50, 60, 70].map((m2) =>
      suggestHours(moving, m2, livePricing),
    );
    expect(hours).toEqual([2, 2, 2.5, 2.5, 3, 4, 5, 6]);
  });

  it("rounds window time up to the half hour, with a 2 h minimum", () => {
    const windows = pricing.services.windows;
    expect(suggestHours(windows, 3, pricing)).toBe(2); // 45 min
    expect(suggestHours(windows, 8, pricing)).toBe(2); // exactly 2 h
    expect(suggestHours(windows, 9, pricing)).toBe(2.5); // 2 h 15 min
    expect(suggestHours(windows, 60, pricing)).toBe(15);
  });

  it("never suggests more than the maximum hours", () => {
    const config = clone();
    config.services.windows.sizing = {
      kind: "windows",
      minWindows: 1,
      maxWindows: 200,
      minutesPerWindow: 15,
    };
    expect(suggestHours(config.services.windows, 200, config)).toBe(config.maxHours);
  });
});

describe("calculateEstimate: price", () => {
  it("prices a one-off regular clean from the suggested hours", () => {
    const e = estimate({ service: "regular", size: 60 });
    expect(e.hours).toBe(2.5);
    expect(e.suggestedHours).toBe(2.5);
    expect(e.frequency).toBe("oneoff");
    expect(e.totalCents).toBe(8375); // 2.5 h × 33,50 €
    expect(e.vatCents).toBe(1702); // 25.5 / 125.5 of the total
    expect(e.configVersion).toBe(pricing.version);
  });

  it("uses the visitor's own hours when given", () => {
    const e = estimate({ service: "regular", size: 60, hours: 3 });
    expect(e.suggestedHours).toBe(2.5);
    expect(e.hours).toBe(3);
    expect(e.totalCents).toBe(10050);
  });

  it("adds add-ons as minutes at the service rate, rounding each line to the cent", () => {
    const e = estimate({
      service: "regular",
      size: 200,
      frequency: "weekly",
      addons: { oven: 1, fridge: 1, microwave: 1, sauna: 1 },
    });
    expect(e.lines).toEqual([
      { kind: "base", minutes: 360, cents: 20100 },
      { kind: "addon", id: "oven", quantity: 1, minutes: 60, cents: 3350 },
      { kind: "addon", id: "fridge", quantity: 1, minutes: 60, cents: 3350 },
      { kind: "addon", id: "microwave", quantity: 1, minutes: 15, cents: 838 },
      { kind: "addon", id: "sauna", quantity: 1, minutes: 60, cents: 3350 },
    ]);
    expect(e.totalMinutes).toBe(555);
    expect(e.totalCents).toBe(30988);
  });

  it("prices per-unit add-ons by count and skips zero quantities", () => {
    const e = estimate({ service: "moving", size: 50, addons: { windows: 8, oven: 0 } });
    expect(e.lines).toEqual([
      { kind: "base", minutes: 240, cents: 17400 },
      { kind: "addon", id: "windows", quantity: 8, minutes: 120, cents: 8700 },
    ]);
    expect(e.totalCents).toBe(26100);
  });

  it("prices window cleaning by the number of windows", () => {
    const e = estimate({ service: "windows", size: 9 });
    expect(e.hours).toBe(2.5);
    expect(e.totalCents).toBe(9875);
  });

  it("applies a frequency discount when one is configured", () => {
    const config = clone();
    config.frequencies.biweekly.discountBp = 1000;
    const e = estimate({ service: "regular", size: 60, frequency: "biweekly" }, config);
    expect(e.discountCents).toBe(838);
    expect(e.totalCents).toBe(7537);
  });

  it("gives the same answer every time", () => {
    const input: EstimateInput = {
      service: "regular",
      size: 75,
      frequency: "monthly",
      addons: { oven: 1 },
    };
    expect(calculateEstimate(input, pricing)).toEqual(calculateEstimate(input, pricing));
  });
});

describe("calculateEstimate: household tax credit", () => {
  it("gives no credit when a one-off job stays under the €150 own share", () => {
    const { taxCredit } = estimate({ service: "regular", size: 60 });
    expect(taxCredit.visitsPerYear).toBe(1);
    expect(taxCredit.annualCreditCents).toBe(0);
    expect(taxCredit.noCreditFromThisAlone).toBe(true);
    expect(taxCredit.afterCreditPerVisitCents).toBe(8375);
  });

  it("gives a credit once a one-off job passes the own share", () => {
    const { taxCredit } = estimate({ service: "moving", size: 100 }); // 9 h × 43,50 € = 391,50 €
    expect(taxCredit.annualCreditCents).toBe(660); // 156,60 € − 150 €
    expect(taxCredit.noCreditFromThisAlone).toBe(false);
    expect(taxCredit.afterCreditPerVisitCents).toBe(39150 - 660);
  });

  it("spreads a recurring customer's yearly credit over their visits", () => {
    const { taxCredit } = estimate({ service: "regular", size: 60, frequency: "biweekly" });
    expect(taxCredit.annualLabourCents).toBe(217750);
    expect(taxCredit.annualCreditCents).toBe(72100); // 871 € − 150 €
    expect(taxCredit.perVisitCreditCents).toBe(2773);
    expect(taxCredit.afterCreditPerVisitCents).toBe(5602);
    expect(taxCredit.capped).toBe(false);
  });

  it("caps the yearly credit at €2,100", () => {
    const { taxCredit } = estimate({
      service: "regular",
      size: 200,
      frequency: "weekly",
      addons: { oven: 1, fridge: 1, microwave: 1, sauna: 1 },
    });
    expect(taxCredit.annualCreditCents).toBe(210000);
    expect(taxCredit.capped).toBe(true);
    expect(taxCredit.perVisitCreditCents).toBe(4038);
  });

  it("is exactly at the cap without being marked capped", () => {
    const config = clone();
    config.taxCredit.annualMaxCents = 72100;
    const { taxCredit } = estimate({ service: "regular", size: 60, frequency: "biweekly" }, config);
    expect(taxCredit.annualCreditCents).toBe(72100);
    expect(taxCredit.capped).toBe(false);
  });
});

describe("calculateEstimate: invalid input", () => {
  it("rejects an unknown service", () => {
    expect(errorsOf({ service: "office" as never, size: 50 })).toEqual(["unknown_service"]);
  });

  it("rejects sizes outside the range or not a number", () => {
    expect(errorsOf({ service: "regular", size: 14 })).toEqual(["invalid_size"]);
    expect(errorsOf({ service: "regular", size: 201 })).toEqual(["invalid_size"]);
    expect(errorsOf({ service: "regular", size: Number.NaN })).toEqual(["invalid_size"]);
    expect(errorsOf({ service: "windows", size: 2.5 })).toEqual(["invalid_size"]);
    expect(errorsOf({ service: "windows", size: 0 })).toEqual(["invalid_size"]);
  });

  it("rejects hours under the minimum, over the maximum or off the half-hour step", () => {
    expect(errorsOf({ service: "regular", size: 60, hours: 1.5 })).toEqual(["invalid_hours"]);
    expect(errorsOf({ service: "regular", size: 60, hours: 21 })).toEqual(["invalid_hours"]);
    expect(errorsOf({ service: "regular", size: 60, hours: 2.25 })).toEqual(["invalid_hours"]);
    expect(errorsOf({ service: "regular", size: 60, hours: Number.POSITIVE_INFINITY })).toEqual([
      "invalid_hours",
    ]);
  });

  it("rejects add-ons the service doesn't offer and bad quantities", () => {
    expect(errorsOf({ service: "moving", size: 50, addons: { fridge: 1 } })).toEqual([
      "unknown_addon",
    ]);
    expect(errorsOf({ service: "regular", size: 50, addons: { oven: 2 } })).toEqual([
      "invalid_quantity",
    ]);
    expect(errorsOf({ service: "moving", size: 50, addons: { windows: 61 } })).toEqual([
      "invalid_quantity",
    ]);
    expect(errorsOf({ service: "moving", size: 50, addons: { windows: 1.5 } })).toEqual([
      "invalid_quantity",
    ]);
    expect(errorsOf({ service: "moving", size: 50, addons: { windows: -1 } })).toEqual([
      "invalid_quantity",
    ]);
  });

  it("rejects a frequency the service doesn't offer", () => {
    expect(errorsOf({ service: "moving", size: 50, frequency: "weekly" })).toEqual([
      "frequency_not_allowed",
    ]);
  });

  it("reports every problem at once, with the field", () => {
    const result = calculateEstimate(
      { service: "regular", size: 5, hours: 1, addons: { windows: 1 } },
      pricing,
    );
    expect(result).toEqual({
      ok: false,
      errors: [
        { code: "invalid_size", field: "size" },
        { code: "invalid_hours", field: "hours" },
        { code: "unknown_addon", field: "addons.windows" },
      ],
    });
  });
});

describe("price list validation", () => {
  it("accepts the real price list", () => {
    expect(validatePricingConfig(pricing)).toEqual([]);
    expect(assertValidPricingConfig(pricing)).toBe(pricing);
  });

  it("finds broken bands, rates, add-ons and limits", () => {
    const config = clone();
    const regular = config.services.regular;
    if (regular.sizing.kind !== "area") throw new Error("regular should be area-based");
    regular.sizing.bands[1] = { maxM2: 30, hours: 1.75 };
    regular.sizing.bands[6] = { maxM2: 190, hours: 6 };
    regular.hourlyRateCents = -1;
    regular.addons.push({ id: "oven", kind: "fixed", minutes: 0 });
    regular.frequencies.push("weekly");
    config.services.windows.sizing = {
      kind: "windows",
      minWindows: 0,
      maxWindows: 10,
      minutesPerWindow: 0,
    };
    config.services.moving.addons = [
      { id: "windows", kind: "perUnit", minutesPerUnit: 15, maxUnits: 0 },
    ];
    config.services.moving.frequencies = [];
    config.services.moving.id = "regular";
    config.frequencies.weekly = { visitsPerYear: 0, discountBp: 10000 };
    config.taxCredit = { years: "x", rateBp: 0, annualDeductibleCents: -1, annualMaxCents: 0 };
    config.vatRateBp = 0;
    config.hourStep = 0;
    config.minHours = 3;
    config.maxHours = 2;

    const problems = validatePricingConfig(config);
    for (const expected of [
      "hourStep must be positive",
      "minHours/maxHours are inconsistent",
      "vatRateBp must be a positive integer",
      "taxCredit.rateBp is out of range",
      "taxCredit.annualDeductibleCents must be a non-negative integer",
      "taxCredit.annualMaxCents must be positive",
      "frequency weekly: visitsPerYear must be positive",
      "frequency weekly: discountBp is out of range",
      "service regular: hourlyRateCents must be positive",
      "service regular: duplicate frequency",
      "service regular: bands overlap or are out of order at 30 m²",
      "service regular: hours go down at 30 m²",
      "service regular: band hours 1.75 are not a valid hour value",
      "service regular: last band must end at maxM2",
      "service regular: duplicate add-on oven",
      "service regular: add-on oven has invalid minutes",
      "service moving: id does not match its key",
      "service moving: needs at least one frequency",
      "service moving: add-on windows has invalid minutes",
      "service windows: window range is invalid",
      "service windows: minutesPerWindow must be positive",
    ]) {
      expect(problems).toContain(expected);
    }
    expect(() => assertValidPricingConfig(config)).toThrow(/Invalid price list/);
  });

  it("finds an empty or invalid m² range", () => {
    const config = clone();
    config.services.regular.sizing = { kind: "area", minM2: 50, maxM2: 40, bands: [] };
    const problems = validatePricingConfig(config);
    expect(problems).toContain("service regular: m² range is invalid");
    expect(problems).toContain("service regular: needs at least one area band");
  });
});

describe("fromPrices", () => {
  it("reads the hourly rates and the indicative price after a 40% credit", () => {
    expect(fromPrices(pricing)).toEqual([
      { service: "regular", hourlyRateCents: 3350, afterCreditHourlyCents: 2010 },
      { service: "moving", hourlyRateCents: 4350, afterCreditHourlyCents: 2610 },
      { service: "windows", hourlyRateCents: 3950, afterCreditHourlyCents: 2370 },
    ]);
  });
});

describe("selection in the URL", () => {
  it("round-trips a full selection", () => {
    const input: EstimateInput = {
      service: "moving",
      size: 72,
      hours: 8,
      frequency: "oneoff",
      addons: { oven: 1, windows: 6 },
    };
    const query = selectionToQuery(input);
    expect(query).toBe("service=moving&size=72&hours=8&freq=oneoff&addons=oven%2Cwindows%3A6");
    expect(queryToSelection(query, pricing)).toEqual(input);
  });

  it("keeps a minimal selection minimal", () => {
    const query = selectionToQuery({
      service: "windows",
      size: 5,
      addons: { oven: 0, sauna: undefined },
    });
    expect(query).toBe("service=windows&size=5");
    expect(queryToSelection(`?${query}`, pricing)).toEqual({ service: "windows", size: 5 });
    expect(selectionToQuery({ service: "regular", size: 40 })).toBe("service=regular&size=40");
  });

  it("returns null without a known service and a size", () => {
    expect(queryToSelection("service=office&size=50", pricing)).toBeNull();
    expect(queryToSelection("size=50", pricing)).toBeNull();
    expect(queryToSelection("service=regular", pricing)).toBeNull();
    expect(queryToSelection("service=regular&size=abc", pricing)).toBeNull();
    expect(queryToSelection("service=constructor&size=1", pricing)).toBeNull();
  });

  it("drops unknown frequencies, add-ons and bad counts, and leaves range checks to the engine", () => {
    expect(
      queryToSelection(
        "service=regular&size=999&hours=x&freq=daily&addons=oven,jacuzzi,sauna:abc,fridge:",
        pricing,
      ),
    ).toEqual({ service: "regular", size: 999, addons: { oven: 1 } });
  });
});

describe("the live price list", () => {
  it("is valid", () => {
    expect(validatePricingConfig(livePricing)).toEqual([]);
  });

  it("suggests the middle of the client's range per home type, never below 2 h", () => {
    const regular = livePricing.services.regular;
    expect([1, 2, 3, 4].map((rooms) => suggestHours(regular, rooms, livePricing))).toEqual([
      2, 3, 4, 5,
    ]);
  });

  it("accepts only the listed home types", () => {
    const ok = calculateEstimate({ service: "regular", size: 3 }, livePricing);
    expect(ok.ok && ok.estimate.totalCents).toBe(13400); // 4 h × 33,50 €
    for (const size of [0, 5, 2.5]) {
      const r = calculateEstimate({ service: "regular", size }, livePricing);
      expect(r.ok ? [] : r.errors.map((e) => e.code)).toEqual(["invalid_size"]);
    }
  });

  it("finds broken home types", () => {
    const config = structuredClone(livePricing);
    config.services.regular.sizing = {
      kind: "rooms",
      options: [
        { rooms: 1, typicalMin: 1, typicalMax: 3, hours: 3 },
        { rooms: 3, typicalMin: 4, typicalMax: 2, hours: 2.3 },
      ],
    };
    const problems = validatePricingConfig(config).join("\n");
    expect(problems).toMatch(/1, 2, 3, … in order/);
    expect(problems).toMatch(/not a valid hour value/);
    expect(problems).toMatch(/typical range is invalid/);
    expect(problems).toMatch(/hours go down/);
    config.services.regular.sizing = { kind: "rooms", options: [] };
    expect(validatePricingConfig(config).join("\n")).toMatch(/at least one room option/);
  });
});
