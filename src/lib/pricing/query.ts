// Moves a calculator selection into a URL and back (calculator → quote form).
// Only service IDs and numbers go into the URL: never names, contact details or free text.
import type { AddonId, EstimateInput, FrequencyId, PricingConfig, ServiceId } from "./types";

const FREQUENCIES: readonly FrequencyId[] = ["weekly", "biweekly", "monthly", "oneoff"];

export function selectionToQuery(input: EstimateInput): string {
  const params = new URLSearchParams();
  params.set("service", input.service);
  params.set("size", String(input.size));
  if (input.hours !== undefined) params.set("hours", String(input.hours));
  if (input.frequency) params.set("freq", input.frequency);
  const addons = Object.entries(input.addons ?? {})
    .filter(([, quantity]) => (quantity ?? 0) > 0)
    .map(([id, quantity]) => (quantity === 1 ? id : `${id}:${quantity}`));
  if (addons.length > 0) params.set("addons", addons.join(","));
  return params.toString();
}

const toNumber = (value: string | null): number | undefined => {
  if (value === null || value.trim() === "") return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
};

/**
 * Reads a selection back from a query string. Unknown services give null; unknown add-ons
 * and frequencies are dropped. Values are not range-checked here: calculateEstimate does that.
 */
export function queryToSelection(query: string, config: PricingConfig): EstimateInput | null {
  const params = new URLSearchParams(query);
  const service = params.get("service");
  if (!service || !Object.prototype.hasOwnProperty.call(config.services, service)) return null;
  const serviceConfig = config.services[service as ServiceId];

  const size = toNumber(params.get("size"));
  if (size === undefined) return null;

  const selection: EstimateInput = { service: service as ServiceId, size };
  const hours = toNumber(params.get("hours"));
  if (hours !== undefined) selection.hours = hours;

  const freq = params.get("freq");
  if (freq && (FREQUENCIES as readonly string[]).includes(freq)) {
    selection.frequency = freq as FrequencyId;
  }

  const addons: Partial<Record<AddonId, number>> = {};
  for (const part of (params.get("addons") ?? "").split(",")) {
    const [id, count] = part.split(":");
    if (!serviceConfig.addons.some((a) => a.id === id)) continue;
    const quantity = count === undefined ? 1 : toNumber(count);
    if (quantity !== undefined) addons[id as AddonId] = quantity;
  }
  if (Object.keys(addons).length > 0) selection.addons = addons;
  return selection;
}
