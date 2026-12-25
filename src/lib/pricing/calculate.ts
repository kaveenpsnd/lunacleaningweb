import type {
  AddonId,
  Estimate,
  EstimateError,
  EstimateInput,
  EstimateLine,
  EstimateResult,
  PricingConfig,
  ServiceConfig,
} from "./types";
import { isStep } from "./validate";

/** Rounds half up to whole cents. Inputs are always non-negative here. */
const roundCents = (value: number) => Math.round(value);

const isServiceId = (config: PricingConfig, id: string): id is keyof PricingConfig["services"] =>
  Object.prototype.hasOwnProperty.call(config.services, id);

/** Suggested hours for a size, before add-ons. Assumes the size is already validated. */
export function suggestHours(service: ServiceConfig, size: number, config: PricingConfig): number {
  const { sizing } = service;
  if (sizing.kind === "area") {
    // The size is already checked against maxM2, and the last band ends there.
    return sizing.bands.find((b) => size <= b.maxM2)!.hours;
  }
  if (sizing.kind === "rooms") {
    // The size is already checked to be one of the options.
    return sizing.options.find((o) => o.rooms === size)!.hours;
  }
  const raw = (size * sizing.minutesPerWindow) / 60;
  const stepped = Math.ceil(raw / config.hourStep - 1e-9) * config.hourStep;
  return Math.min(config.maxHours, Math.max(config.minHours, stepped));
}

function sizeIsValid(service: ServiceConfig, size: number): boolean {
  if (!Number.isFinite(size)) return false;
  const { sizing } = service;
  if (sizing.kind === "area") return size >= sizing.minM2 && size <= sizing.maxM2;
  if (sizing.kind === "rooms") return sizing.options.some((o) => o.rooms === size);
  return Number.isInteger(size) && size >= sizing.minWindows && size <= sizing.maxWindows;
}

/**
 * Works out an indicative estimate. Pure: no browser state, no text, no network.
 * Every euro of the price is labour, so all of it counts towards the household tax credit.
 */
export function calculateEstimate(input: EstimateInput, config: PricingConfig): EstimateResult {
  const errors: EstimateError[] = [];
  if (!isServiceId(config, input.service)) {
    return { ok: false, errors: [{ code: "unknown_service", field: "service" }] };
  }
  const service = config.services[input.service];
  const frequency = input.frequency ?? "oneoff";

  if (!sizeIsValid(service, input.size)) errors.push({ code: "invalid_size", field: "size" });
  if (!service.frequencies.includes(frequency))
    errors.push({ code: "frequency_not_allowed", field: "frequency" });
  if (
    input.hours !== undefined &&
    !(
      Number.isFinite(input.hours) &&
      input.hours >= config.minHours &&
      input.hours <= config.maxHours &&
      isStep(input.hours, config.hourStep)
    )
  ) {
    errors.push({ code: "invalid_hours", field: "hours" });
  }

  const addonLines: { id: AddonId; quantity: number; minutes: number }[] = [];
  for (const [id, quantity] of Object.entries(input.addons ?? {}) as [AddonId, number][]) {
    if (quantity === 0) continue;
    const addon = service.addons.find((a) => a.id === id);
    if (!addon) {
      errors.push({ code: "unknown_addon", field: `addons.${id}` });
      continue;
    }
    const maxUnits = addon.kind === "fixed" ? 1 : addon.maxUnits;
    if (!Number.isInteger(quantity) || quantity < 0 || quantity > maxUnits) {
      errors.push({ code: "invalid_quantity", field: `addons.${id}` });
      continue;
    }
    const minutes = addon.kind === "fixed" ? addon.minutes : addon.minutesPerUnit * quantity;
    addonLines.push({ id, quantity, minutes });
  }

  if (errors.length > 0) return { ok: false, errors };

  const suggestedHours = suggestHours(service, input.size, config);
  const hours = input.hours ?? suggestedHours;
  const rate = service.hourlyRateCents;

  const lines: EstimateLine[] = [
    { kind: "base", minutes: hours * 60, cents: roundCents(rate * hours) },
    ...addonLines.map(({ id, quantity, minutes }) => ({
      kind: "addon" as const,
      id,
      quantity,
      minutes,
      cents: roundCents((rate * minutes) / 60),
    })),
  ];
  const grossCents = lines.reduce((sum, line) => sum + line.cents, 0);
  const totalMinutes = lines.reduce((sum, line) => sum + line.minutes, 0);

  const { visitsPerYear, discountBp } = config.frequencies[frequency];
  const discountCents = roundCents((grossCents * discountBp) / 10000);
  const totalCents = grossCents - discountCents;
  const vatCents = roundCents((totalCents * config.vatRateBp) / (10000 + config.vatRateBp));

  // The credit is yearly: 40% of the year's labour, minus the €150 own share, up to €2,100.
  const tc = config.taxCredit;
  const annualLabourCents = totalCents * visitsPerYear;
  const beforeLimits =
    roundCents((annualLabourCents * tc.rateBp) / 10000) - tc.annualDeductibleCents;
  const annualCreditCents = Math.min(Math.max(beforeLimits, 0), tc.annualMaxCents);
  const perVisitCreditCents = roundCents(annualCreditCents / visitsPerYear);

  const estimate: Estimate = {
    configVersion: config.version,
    service: service.id,
    frequency,
    suggestedHours,
    hours,
    totalMinutes,
    lines,
    discountCents,
    totalCents,
    vatCents,
    taxCredit: {
      visitsPerYear,
      annualLabourCents,
      annualCreditCents,
      perVisitCreditCents,
      afterCreditPerVisitCents: totalCents - perVisitCreditCents,
      noCreditFromThisAlone: annualCreditCents === 0,
      capped: beforeLimits > tc.annualMaxCents,
    },
  };
  return { ok: true, estimate };
}
