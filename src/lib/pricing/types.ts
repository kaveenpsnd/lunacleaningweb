// Types for the price list (src/config/pricing.ts) and the estimate engine.
// All money is in integer euro cents; all rates are in basis points (1% = 100 bp).

export type ServiceId = "regular" | "moving" | "windows";
export type FrequencyId = "weekly" | "biweekly" | "monthly" | "oneoff";
export type AddonId = "oven" | "fridge" | "microwave" | "sauna" | "windows";

/** Homes up to `maxM2` square metres get `hours` suggested. Bands are in ascending order. */
export type AreaBand = { maxM2: number; hours: number };

/**
 * A home type by room count (1 = studio, 2 = two-room, …; the last one means "that many or more").
 * `typicalMin`–`typicalMax` is the client's usual range, shown to the visitor; `hours` is the suggestion.
 */
export type RoomOption = { rooms: number; typicalMin: number; typicalMax: number; hours: number };

export type Sizing =
  | { kind: "area"; minM2: number; maxM2: number; bands: AreaBand[] }
  | { kind: "rooms"; options: RoomOption[] }
  | { kind: "windows"; minWindows: number; maxWindows: number; minutesPerWindow: number };

/** An add-on costs its minutes at the service's hourly rate. `perUnit` add-ons take a count. */
export type AddonConfig =
  | { id: AddonId; kind: "fixed"; minutes: number }
  | { id: AddonId; kind: "perUnit"; minutesPerUnit: number; maxUnits: number };

export type ServiceConfig = {
  id: ServiceId;
  hourlyRateCents: number;
  sizing: Sizing;
  addons: AddonConfig[];
  frequencies: FrequencyId[];
};

export type PricingConfig = {
  version: string;
  placeholder: boolean;
  vatRateBp: number;
  minHours: number;
  maxHours: number;
  hourStep: number;
  frequencies: Record<FrequencyId, { visitsPerYear: number; discountBp: number }>;
  taxCredit: {
    years: string;
    rateBp: number;
    annualDeductibleCents: number;
    annualMaxCents: number;
  };
  services: Record<ServiceId, ServiceConfig>;
};

export type EstimateInput = {
  service: ServiceId;
  /** m² for area services, the room count for home-type services, windows for window cleaning. */
  size: number;
  /** The visitor's own choice of hours; the suggestion is used when left out. */
  hours?: number;
  frequency?: FrequencyId;
  /** Add-on id → quantity (1 for fixed add-ons, a count for per-unit ones). */
  addons?: Partial<Record<AddonId, number>>;
};

export type EstimateErrorCode =
  | "unknown_service"
  | "invalid_size"
  | "invalid_hours"
  | "unknown_addon"
  | "invalid_quantity"
  | "frequency_not_allowed";

export type EstimateError = { code: EstimateErrorCode; field: string };

export type EstimateLine =
  | { kind: "base"; minutes: number; cents: number }
  | { kind: "addon"; id: AddonId; quantity: number; minutes: number; cents: number };

export type Estimate = {
  configVersion: string;
  service: ServiceId;
  frequency: FrequencyId;
  suggestedHours: number;
  hours: number;
  totalMinutes: number;
  lines: EstimateLine[];
  discountCents: number;
  /** Total per visit, including VAT. All of it is labour. */
  totalCents: number;
  vatCents: number;
  taxCredit: {
    visitsPerYear: number;
    annualLabourCents: number;
    annualCreditCents: number;
    perVisitCreditCents: number;
    afterCreditPerVisitCents: number;
    /** True when this work alone stays under the €150 annual own share: no credit. */
    noCreditFromThisAlone: boolean;
    /** True when the yearly €2,100 maximum limits the credit. */
    capped: boolean;
  };
};

export type EstimateResult =
  { ok: true; estimate: Estimate } | { ok: false; errors: EstimateError[] };
