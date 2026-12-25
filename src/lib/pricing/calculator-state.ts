// State for the price calculator UI. Pure functions only, so it is unit tested without a browser.
// Each service keeps its own size and add-ons, so switching tabs never loses what was entered.
import { calculateEstimate, suggestHours } from "./calculate";
import { queryToSelection } from "./query";
import type {
  AddonId,
  EstimateInput,
  EstimateResult,
  FrequencyId,
  PricingConfig,
  ServiceId,
} from "./types";

export type CalculatorState = {
  service: ServiceId;
  /** m² for area services, room count for home-type services, window count for window cleaning. */
  size: Record<ServiceId, number>;
  /** The visitor's own hours; undefined means "use the suggestion". Reset when the size changes. */
  hours: number | undefined;
  /** Applies to regular cleaning only; other services are always one-off. */
  frequency: FrequencyId;
  addons: Record<ServiceId, Partial<Record<AddonId, number>>>;
};

export type CalculatorAction =
  | { type: "service"; service: ServiceId }
  | { type: "size"; size: number }
  | { type: "stepSize"; direction: 1 | -1 }
  | { type: "commitSize" }
  | { type: "stepHours"; direction: 1 | -1 }
  | { type: "resetHours" }
  | { type: "frequency"; frequency: FrequencyId }
  | { type: "toggleAddon"; addon: AddonId }
  | { type: "addonCount"; addon: AddonId; count: number };

export const DEFAULT_SIZE: Record<ServiceId, number> = { regular: 2, moving: 60, windows: 10 };

export function initialState(): CalculatorState {
  return {
    service: "regular",
    size: { ...DEFAULT_SIZE },
    hours: undefined,
    frequency: "biweekly",
    addons: { regular: {}, moving: {}, windows: {} },
  };
}

/** Size limits and the −/+ step for a service. */
export function sizeLimits(service: ServiceId, config: PricingConfig) {
  const { sizing } = config.services[service];
  if (sizing.kind === "area")
    return { min: sizing.minM2, max: sizing.maxM2, step: 5, unit: "m2" as const };
  if (sizing.kind === "rooms")
    return { min: 1, max: sizing.options.length, step: 1, unit: "rooms" as const };
  return { min: sizing.minWindows, max: sizing.maxWindows, step: 1, unit: "windows" as const };
}

/** The home types to choose from, for services sized by room count; null for other services. */
export function roomOptions(service: ServiceId, config: PricingConfig) {
  const { sizing } = config.services[service];
  return sizing.kind === "rooms" ? sizing.options : null;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Snaps a size into range as a whole number. */
function cleanSize(value: number, service: ServiceId, config: PricingConfig): number {
  const { min, max } = sizeLimits(service, config);
  if (!Number.isFinite(value)) return DEFAULT_SIZE[service];
  return clamp(Math.round(value), min, max);
}

/** The hours shown: the visitor's own choice, or the suggestion for the current size. */
export function currentHours(state: CalculatorState, config: PricingConfig): number {
  if (state.hours !== undefined) return state.hours;
  const service = config.services[state.service];
  const size = cleanSize(state.size[state.service], state.service, config);
  return suggestHours(service, size, config);
}

export function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction,
  config: PricingConfig,
): CalculatorState {
  const service = state.service;
  switch (action.type) {
    case "service":
      return action.service === service
        ? state
        : { ...state, service: action.service, hours: undefined };
    case "size":
      return { ...state, size: { ...state.size, [service]: action.size }, hours: undefined };
    case "commitSize":
      return {
        ...state,
        size: { ...state.size, [service]: cleanSize(state.size[service], service, config) },
      };
    case "stepSize": {
      const { step } = sizeLimits(service, config);
      const from = cleanSize(state.size[service], service, config);
      // Snap to the step grid first, so 62 m² goes to 65 or 60, not 67 or 57.
      const snapped =
        action.direction === 1
          ? Math.floor(from / step) * step + step
          : Math.ceil(from / step) * step - step;
      const next = cleanSize(snapped, service, config);
      return { ...state, size: { ...state.size, [service]: next }, hours: undefined };
    }
    case "stepHours": {
      const next = clamp(
        currentHours(state, config) + action.direction * config.hourStep,
        config.minHours,
        config.maxHours,
      );
      return { ...state, hours: next };
    }
    case "resetHours":
      return { ...state, hours: undefined };
    case "frequency":
      return { ...state, frequency: action.frequency };
    case "toggleAddon": {
      const current = { ...state.addons[service] };
      if (current[action.addon]) delete current[action.addon];
      else current[action.addon] = 1;
      return { ...state, addons: { ...state.addons, [service]: current } };
    }
    case "addonCount": {
      const addon = config.services[service].addons.find((a) => a.id === action.addon);
      if (!addon || addon.kind !== "perUnit") return state;
      const count = Number.isFinite(action.count)
        ? clamp(Math.round(action.count), 0, addon.maxUnits)
        : 0;
      const current = { ...state.addons[service] };
      if (count === 0) delete current[action.addon];
      else current[action.addon] = count;
      return { ...state, addons: { ...state.addons, [service]: current } };
    }
  }
}

/** The engine input for the current state. Frequency only applies where the service allows it. */
export function toEstimateInput(state: CalculatorState, config: PricingConfig): EstimateInput {
  const service = config.services[state.service];
  const input: EstimateInput = { service: state.service, size: state.size[state.service] };
  if (state.hours !== undefined) input.hours = state.hours;
  input.frequency = service.frequencies.includes(state.frequency) ? state.frequency : "oneoff";
  const addons = state.addons[state.service];
  if (Object.keys(addons).length > 0) input.addons = { ...addons };
  return input;
}

export function estimateFor(state: CalculatorState, config: PricingConfig): EstimateResult {
  return calculateEstimate(toEstimateInput(state, config), config);
}

/**
 * Starts the calculator from a selection read from the URL (a service card link or a shared
 * link). Values the engine would reject fall back to defaults, so a bad link never breaks it.
 */
export function stateFromSelection(
  selection: EstimateInput | null,
  config: PricingConfig,
): CalculatorState {
  const state = initialState();
  if (!selection) return state;
  state.service = selection.service;
  state.size[selection.service] = cleanSize(selection.size, selection.service, config);
  if (selection.frequency) state.frequency = selection.frequency;
  state.addons[selection.service] = { ...(selection.addons ?? {}) };
  if (selection.hours !== undefined) state.hours = selection.hours;
  // Drop whatever the engine would reject. The size is already clamped and the frequency is
  // mapped by toEstimateInput, so only the hours and add-ons can be wrong here.
  const result = estimateFor(state, config);
  if (!result.ok) {
    for (const error of result.errors) {
      if (error.field === "hours") state.hours = undefined;
      else delete state.addons[selection.service][error.field.slice(7) as AddonId];
    }
  }
  return state;
}

/** Starts the calculator from the page address. A bare `?service=windows` just picks the service. */
export function stateFromQuery(query: string, config: PricingConfig): CalculatorState {
  const selection = queryToSelection(query, config);
  if (selection) return stateFromSelection(selection, config);
  const state = initialState();
  const service = new URLSearchParams(query).get("service");
  if (service && Object.prototype.hasOwnProperty.call(config.services, service)) {
    state.service = service as ServiceId;
  }
  return state;
}
