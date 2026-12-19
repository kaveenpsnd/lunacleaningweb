import { describe, expect, it } from "vitest";
import { pricing } from "@/config/pricing";
import {
  calculatorReducer,
  currentHours,
  estimateFor,
  initialState,
  sizeLimits,
  stateFromQuery,
  stateFromSelection,
  toEstimateInput,
  type CalculatorAction,
  type CalculatorState,
} from "@/lib/pricing/calculator-state";
import { queryToSelection } from "@/lib/pricing/query";

const run = (...actions: CalculatorAction[]): CalculatorState =>
  actions.reduce((s, a) => calculatorReducer(s, a, pricing), initialState());

describe("calculator state", () => {
  it("starts with regular cleaning, 60 m², every two weeks and a valid estimate", () => {
    const state = initialState();
    expect(toEstimateInput(state, pricing)).toEqual({
      service: "regular",
      size: 60,
      frequency: "biweekly",
    });
    const result = estimateFor(state, pricing);
    expect(result.ok && result.estimate.totalCents).toBe(8375);
  });

  it("gives size limits and units per service", () => {
    expect(sizeLimits("regular", pricing)).toEqual({ min: 15, max: 200, step: 5, unit: "m2" });
    expect(sizeLimits("windows", pricing)).toEqual({ min: 1, max: 60, step: 1, unit: "windows" });
  });

  it("keeps each service's size and add-ons when switching", () => {
    const s = run(
      { type: "size", size: 80 },
      { type: "toggleAddon", addon: "oven" },
      { type: "service", service: "windows" },
      { type: "stepSize", direction: 1 },
      { type: "service", service: "regular" },
    );
    expect(s.size).toMatchObject({ regular: 80, windows: 11 });
    expect(s.addons.regular).toEqual({ oven: 1 });
  });

  it("choosing the same service changes nothing", () => {
    const s = initialState();
    expect(calculatorReducer(s, { type: "service", service: "regular" }, pricing)).toBe(s);
  });

  it("only sends a frequency the service allows", () => {
    const s = run(
      { type: "frequency", frequency: "weekly" },
      { type: "service", service: "moving" },
    );
    expect(toEstimateInput(s, pricing).frequency).toBe("oneoff");
    expect(
      toEstimateInput(run({ type: "frequency", frequency: "weekly" }), pricing).frequency,
    ).toBe("weekly");
  });

  it("steps the size on a 5 m² grid and stays within limits", () => {
    expect(run({ type: "size", size: 62 }, { type: "stepSize", direction: 1 }).size.regular).toBe(
      65,
    );
    expect(run({ type: "size", size: 62 }, { type: "stepSize", direction: -1 }).size.regular).toBe(
      60,
    );
    expect(run({ type: "size", size: 200 }, { type: "stepSize", direction: 1 }).size.regular).toBe(
      200,
    );
    expect(run({ type: "size", size: 15 }, { type: "stepSize", direction: -1 }).size.regular).toBe(
      15,
    );
  });

  it("lets a typed size stay as typed until it is committed", () => {
    const typed = run({ type: "size", size: 7 });
    expect(typed.size.regular).toBe(7);
    expect(estimateFor(typed, pricing).ok).toBe(false);
    expect(calculatorReducer(typed, { type: "commitSize" }, pricing).size.regular).toBe(15);
    expect(run({ type: "size", size: Number.NaN }, { type: "commitSize" }).size.regular).toBe(60);
    expect(run({ type: "size", size: 72.6 }, { type: "commitSize" }).size.regular).toBe(73);
  });

  it("suggests hours from the size and lets the visitor change them", () => {
    let s = initialState();
    expect(currentHours(s, pricing)).toBe(2.5);
    s = calculatorReducer(s, { type: "stepHours", direction: 1 }, pricing);
    expect(s.hours).toBe(3);
    s = calculatorReducer(s, { type: "resetHours" }, pricing);
    expect(currentHours(s, pricing)).toBe(2.5);
  });

  it("never goes below the minimum or above the maximum hours", () => {
    const low = run({ type: "size", size: 20 }, { type: "stepHours", direction: -1 });
    expect(low.hours).toBe(2);
    let high = initialState();
    for (let i = 0; i < 50; i++)
      high = calculatorReducer(high, { type: "stepHours", direction: 1 }, pricing);
    expect(high.hours).toBe(pricing.maxHours);
  });

  it("forgets the visitor's hours when the size changes", () => {
    const s = run({ type: "stepHours", direction: 1 }, { type: "stepSize", direction: 1 });
    expect(s.hours).toBeUndefined();
    expect(currentHours(s, pricing)).toBe(3);
  });

  it("uses a sane size for the hours suggestion while a typed size is out of range", () => {
    expect(currentHours(run({ type: "size", size: 999 }), pricing)).toBe(6);
  });

  it("toggles fixed add-ons and sets counted ones", () => {
    let s = run({ type: "service", service: "moving" }, { type: "toggleAddon", addon: "oven" });
    expect(s.addons.moving).toEqual({ oven: 1 });
    s = calculatorReducer(s, { type: "toggleAddon", addon: "oven" }, pricing);
    expect(s.addons.moving).toEqual({});
    s = calculatorReducer(s, { type: "addonCount", addon: "windows", count: 8.4 }, pricing);
    expect(s.addons.moving).toEqual({ windows: 8 });
    s = calculatorReducer(s, { type: "addonCount", addon: "windows", count: 999 }, pricing);
    expect(s.addons.moving).toEqual({ windows: 60 });
    s = calculatorReducer(s, { type: "addonCount", addon: "windows", count: Number.NaN }, pricing);
    expect(s.addons.moving).toEqual({});
    expect(calculatorReducer(s, { type: "addonCount", addon: "oven", count: 2 }, pricing)).toBe(s);
  });

  it("sends add-ons to the engine", () => {
    const s = run({ type: "toggleAddon", addon: "microwave" });
    expect(toEstimateInput(s, pricing).addons).toEqual({ microwave: 1 });
    const r = estimateFor(s, pricing);
    expect(r.ok && r.estimate.totalCents).toBe(8375 + 838);
  });

  it("builds state from a service card link", () => {
    const s = stateFromSelection(queryToSelection("service=windows&size=10", pricing), pricing);
    expect(s.service).toBe("windows");
    expect(s.size.windows).toBe(10);
  });

  it("builds state from a full shared selection", () => {
    const s = stateFromSelection(
      queryToSelection("service=moving&size=45&hours=6&addons=oven,windows:4", pricing),
      pricing,
    );
    expect(toEstimateInput(s, pricing)).toEqual({
      service: "moving",
      size: 45,
      hours: 6,
      frequency: "oneoff",
      addons: { oven: 1, windows: 4 },
    });
  });

  it("falls back to defaults for bad links", () => {
    expect(stateFromSelection(null, pricing)).toEqual(initialState());
    const s = stateFromSelection(
      queryToSelection("service=regular&size=5000&hours=2.3&freq=monthly&addons=oven:3", pricing),
      pricing,
    );
    expect(s.size.regular).toBe(200);
    expect(s.hours).toBeUndefined();
    expect(s.frequency).toBe("monthly");
    expect(s.addons.regular).toEqual({});
    expect(estimateFor(s, pricing).ok).toBe(true);
  });

  it("reads the page address, including a bare service link", () => {
    expect(stateFromQuery("", pricing)).toEqual(initialState());
    expect(stateFromQuery("?service=windows", pricing).service).toBe("windows");
    expect(stateFromQuery("?service=nope", pricing)).toEqual(initialState());
    expect(stateFromQuery("?service=moving&size=45", pricing).size.moving).toBe(45);
  });
});
