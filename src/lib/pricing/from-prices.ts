import type { PricingConfig, ServiceId } from "./types";

export type FromPrice = {
  service: ServiceId;
  hourlyRateCents: number;
  /**
   * Indicative hourly price once the year's €150 own share is used up:
   * the rate minus 40%. Always shown with that condition next to it.
   */
  afterCreditHourlyCents: number;
};

/** "From" prices for the pricing table and service cards, read from the same price list. */
export function fromPrices(config: PricingConfig): FromPrice[] {
  return Object.values(config.services).map((service) => ({
    service: service.id,
    hourlyRateCents: service.hourlyRateCents,
    afterCreditHourlyCents:
      service.hourlyRateCents -
      Math.round((service.hourlyRateCents * config.taxCredit.rateBp) / 10000),
  }));
}
