import type { PricingConfig } from "./types";

const isPositiveInt = (n: number) => Number.isInteger(n) && n > 0;
export const isStep = (n: number, step: number) => Math.abs(n / step - Math.round(n / step)) < 1e-9;

/** Lists every problem in a price list. An empty list means it is valid. */
export function validatePricingConfig(config: PricingConfig): string[] {
  const problems: string[] = [];
  const { minHours, maxHours, hourStep } = config;

  if (!(hourStep > 0)) problems.push("hourStep must be positive");
  if (!(minHours > 0 && maxHours >= minHours)) problems.push("minHours/maxHours are inconsistent");
  if (!isPositiveInt(config.vatRateBp)) problems.push("vatRateBp must be a positive integer");

  const tc = config.taxCredit;
  if (!isPositiveInt(tc.rateBp) || tc.rateBp > 10000)
    problems.push("taxCredit.rateBp is out of range");
  if (!Number.isInteger(tc.annualDeductibleCents) || tc.annualDeductibleCents < 0)
    problems.push("taxCredit.annualDeductibleCents must be a non-negative integer");
  if (!isPositiveInt(tc.annualMaxCents)) problems.push("taxCredit.annualMaxCents must be positive");

  for (const [id, f] of Object.entries(config.frequencies)) {
    if (!isPositiveInt(f.visitsPerYear))
      problems.push(`frequency ${id}: visitsPerYear must be positive`);
    if (!Number.isInteger(f.discountBp) || f.discountBp < 0 || f.discountBp >= 10000)
      problems.push(`frequency ${id}: discountBp is out of range`);
  }

  for (const [key, service] of Object.entries(config.services)) {
    const where = `service ${key}`;
    if (service.id !== key) problems.push(`${where}: id does not match its key`);
    if (!isPositiveInt(service.hourlyRateCents))
      problems.push(`${where}: hourlyRateCents must be positive`);
    if (service.frequencies.length === 0) problems.push(`${where}: needs at least one frequency`);
    if (new Set(service.frequencies).size !== service.frequencies.length)
      problems.push(`${where}: duplicate frequency`);

    const sizing = service.sizing;
    if (sizing.kind === "area") {
      if (!(sizing.minM2 > 0 && sizing.maxM2 > sizing.minM2))
        problems.push(`${where}: m² range is invalid`);
      if (sizing.bands.length === 0) problems.push(`${where}: needs at least one area band`);
      let previous = 0;
      let previousHours = 0;
      for (const band of sizing.bands) {
        if (band.maxM2 <= previous)
          problems.push(`${where}: bands overlap or are out of order at ${band.maxM2} m²`);
        if (band.hours < previousHours)
          problems.push(`${where}: hours go down at ${band.maxM2} m²`);
        if (band.hours < minHours || band.hours > maxHours || !isStep(band.hours, hourStep))
          problems.push(`${where}: band hours ${band.hours} are not a valid hour value`);
        previous = band.maxM2;
        previousHours = band.hours;
      }
      if (sizing.bands.length > 0 && sizing.bands[sizing.bands.length - 1].maxM2 !== sizing.maxM2)
        problems.push(`${where}: last band must end at maxM2`);
    } else {
      if (!(isPositiveInt(sizing.minWindows) && sizing.maxWindows >= sizing.minWindows))
        problems.push(`${where}: window range is invalid`);
      if (!isPositiveInt(sizing.minutesPerWindow))
        problems.push(`${where}: minutesPerWindow must be positive`);
    }

    const seen = new Set<string>();
    for (const addon of service.addons) {
      if (seen.has(addon.id)) problems.push(`${where}: duplicate add-on ${addon.id}`);
      seen.add(addon.id);
      const ok =
        addon.kind === "fixed"
          ? isPositiveInt(addon.minutes)
          : isPositiveInt(addon.minutesPerUnit) && isPositiveInt(addon.maxUnits);
      if (!ok) problems.push(`${where}: add-on ${addon.id} has invalid minutes`);
    }
  }
  return problems;
}

/** Returns the config unchanged, or throws so that a broken price list fails the build. */
export function assertValidPricingConfig<T extends PricingConfig>(config: T): T {
  const problems = validatePricingConfig(config);
  if (problems.length > 0) {
    throw new Error(`Invalid price list (src/config/pricing.ts):\n- ${problems.join("\n- ")}`);
  }
  return config;
}
