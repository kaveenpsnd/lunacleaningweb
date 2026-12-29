"use client";

import { useEffect, useId, useState, useSyncExternalStore, type ReactNode } from "react";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";
import { useCountUp } from "@/components/motion/useCountUp";
import {
  calculatorReducer,
  currentHours,
  estimateFor,
  roomOptions,
  sizeLimits,
  stateFromQuery,
  toEstimateInput,
  type CalculatorAction,
  type CalculatorState,
} from "@/lib/pricing/calculator-state";
import { selectionToQuery } from "@/lib/pricing/query";
import type { FrequencyId, ServiceId } from "@/lib/pricing/types";

type Texts = Dictionary["calculator"];
type Props = {
  locale: Locale;
  t: Texts;
  serviceNames: Record<ServiceId, string>;
  /** Where "Request a quote" leads: the form on this page, or the Contact page. */
  quotePath: string;
};

const SERVICES: ServiceId[] = ["regular", "moving", "windows"];
const FREQUENCIES: FrequencyId[] = ["weekly", "biweekly", "monthly", "oneoff"];

const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

/**
 * The price calculator. The static HTML shows the default estimate; in the browser a
 * selection in the address (from a service card or a shared link) takes over.
 */
export function Calculator(props: Props) {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  return <CalculatorForm key={search} search={search} {...props} />;
}

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));

const stepButton =
  "grid size-12 shrink-0 place-items-center rounded-control border-2 border-control text-2xl leading-none text-deep transition-colors duration-200 ease-calm hover:bg-soft disabled:cursor-not-allowed disabled:opacity-40";

const choice =
  "flex min-h-12 cursor-pointer items-center justify-center rounded-control border-2 border-control px-3 py-2 text-center text-base leading-snug font-semibold text-deep transition-colors duration-200 ease-calm hover:bg-soft has-[:checked]:border-deep has-[:checked]:bg-deep has-[:checked]:text-on-dark has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-deep";

function Stepper({
  label,
  onLess,
  onMore,
  lessDisabled,
  moreDisabled,
  t,
  children,
}: {
  label: string;
  onLess: () => void;
  onMore: () => void;
  lessDisabled: boolean;
  moreDisabled: boolean;
  t: Texts;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 max-sm:justify-between">
      <button
        type="button"
        className={stepButton}
        onClick={onLess}
        disabled={lessDisabled}
        aria-label={`${t.less}: ${label}`}
      >
        −
      </button>
      {children}
      <button
        type="button"
        className={stepButton}
        onClick={onMore}
        disabled={moreDisabled}
        aria-label={`${t.more}: ${label}`}
      >
        +
      </button>
    </div>
  );
}

function CalculatorForm({
  locale,
  t,
  serviceNames,
  quotePath,
  search,
}: Props & { search: string }) {
  const [state, setState] = useState<CalculatorState>(() => stateFromQuery(search, pricing));
  const dispatch = (action: CalculatorAction) =>
    setState((current) => calculatorReducer(current, action, pricing));
  const ids = useId();

  const service = pricing.services[state.service];
  const limits = sizeLimits(state.service, pricing);
  const size = state.size[state.service];
  const sizeValid = Number.isInteger(size) && size >= limits.min && size <= limits.max;
  const hours = currentHours(state, pricing);
  const result = estimateFor(state, pricing);
  const estimate = result.ok ? result.estimate : null;
  const recurring = estimate !== null && estimate.taxCredit.visitsPerYear > 1;

  const number = new Intl.NumberFormat(locale === "fi" ? "fi-FI" : "en-IE");
  const eur = (cents: number) => formatPrice(cents / 100, locale);
  const hoursText = (value: number) => number.format(value);

  // Screen readers hear the new total once things settle, not on every keypress.
  const announcement = estimate
    ? fill(t.announce, {
        total: eur(estimate.totalCents),
        hours: hoursText(estimate.totalMinutes / 60),
      })
    : t.invalid;
  const [announced, setAnnounced] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(() => setAnnounced(announcement), 700);
    return () => window.clearTimeout(timer);
  }, [announcement]);

  // The choices travel in the address to the quote form; no personal data goes there.
  const quoteHref = estimate
    ? `${quotePath}?${selectionToQuery(toEstimateInput(state, pricing))}#quote`
    : undefined;
  const sizeId = `${ids}-size`;
  const sizeHintId = `${ids}-size-hint`;
  const hoursId = `${ids}-hours`;
  const sizeLabel = t.sizeLabel[limits.unit];
  const rooms = roomOptions(state.service, pricing);
  const roomOption = rooms?.find((o) => o.rooms === size);
  const visits = estimate?.taxCredit.visitsPerYear ?? 1;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-8">
      <form
        data-quiet-bar-zone
        className="rounded-panel bg-card ring-line space-y-7 p-5 shadow-[0_10px_30px_rgba(23,33,26,0.06)] ring-1 sm:p-7 lg:space-y-8"
        onSubmit={(event) => event.preventDefault()}
        noValidate
      >
        <fieldset>
          <legend className="text-ink mb-3 font-bold">{t.serviceLegend}</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {SERVICES.map((id) => (
              <label key={id} className={choice}>
                <input
                  type="radio"
                  name={`${ids}-service`}
                  value={id}
                  checked={state.service === id}
                  onChange={() => dispatch({ type: "service", service: id })}
                  className="sr-only"
                />
                {serviceNames[id]}
              </label>
            ))}
          </div>
        </fieldset>

        {rooms ? (
          <fieldset>
            <legend className="text-ink mb-3 font-bold">{sizeLabel}</legend>
            <div className="grid grid-cols-2 gap-2">
              {rooms.map((option, index) => (
                <label key={option.rooms} className={choice}>
                  <input
                    type="radio"
                    name={`${ids}-rooms`}
                    value={option.rooms}
                    checked={size === option.rooms}
                    onChange={() => dispatch({ type: "size", size: option.rooms })}
                    className="sr-only"
                  />
                  {t.homeTypes[index]}
                </label>
              ))}
            </div>
            {roomOption && (
              <p className="text-muted mt-2 text-sm">
                {fill(t.typicalHours, {
                  min: hoursText(roomOption.typicalMin),
                  max: hoursText(roomOption.typicalMax),
                })}
              </p>
            )}
          </fieldset>
        ) : (
          <div>
            <label htmlFor={sizeId} className="text-ink mb-3 block font-bold">
              {sizeLabel}
            </label>
            <Stepper
              label={sizeLabel}
              t={t}
              onLess={() => dispatch({ type: "stepSize", direction: -1 })}
              onMore={() => dispatch({ type: "stepSize", direction: 1 })}
              lessDisabled={sizeValid && size <= limits.min}
              moreDisabled={sizeValid && size >= limits.max}
            >
              <div className="relative w-36 max-sm:flex-1">
                <input
                  id={sizeId}
                  type="number"
                  inputMode="numeric"
                  min={limits.min}
                  max={limits.max}
                  step={1}
                  value={Number.isFinite(size) ? size : ""}
                  onChange={(event) =>
                    dispatch({
                      type: "size",
                      size: event.target.value === "" ? Number.NaN : Number(event.target.value),
                    })
                  }
                  onBlur={() => dispatch({ type: "commitSize" })}
                  aria-invalid={!sizeValid}
                  aria-describedby={sizeHintId}
                  className="rounded-control border-control bg-card text-ink tabular focus-visible:border-deep h-12 w-full [appearance:textfield] border-2 pr-16 pl-3 text-lg font-bold [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <span
                  aria-hidden="true"
                  className="text-muted pointer-events-none absolute inset-y-0 right-3 flex items-center text-base"
                >
                  {t.sizeUnit[limits.unit]}
                </span>
              </div>
            </Stepper>
            <p
              id={sizeHintId}
              className={`mt-2 text-sm ${sizeValid ? "text-muted" : "text-ink font-bold"}`}
            >
              {sizeValid
                ? `${limits.min}–${limits.max} ${t.sizeUnit[limits.unit]}`
                : fill(t.sizeError, { min: limits.min, max: limits.max })}
            </p>
          </div>
        )}

        <div role="group" aria-labelledby={`${hoursId}-label`}>
          <p id={`${hoursId}-label`} className="text-ink mb-3 font-bold">
            {t.hoursLabel}
          </p>
          <Stepper
            label={t.hoursLabel}
            t={t}
            onLess={() => dispatch({ type: "stepHours", direction: -1 })}
            onMore={() => dispatch({ type: "stepHours", direction: 1 })}
            lessDisabled={hours <= pricing.minHours}
            moreDisabled={hours >= pricing.maxHours}
          >
            <output
              id={hoursId}
              className="rounded-control bg-soft text-ink tabular grid h-12 w-36 place-items-center text-lg font-bold max-sm:flex-1"
            >
              {hoursText(hours)} {t.hoursUnit}
            </output>
          </Stepper>
          <p className="text-muted mt-2 flex flex-wrap items-center gap-x-3 text-sm">
            <span>
              {fill(t.hoursSuggested, { hours: hoursText(estimate?.suggestedHours ?? hours) })}
            </span>
            {state.hours !== undefined && (
              <button
                type="button"
                onClick={() => dispatch({ type: "resetHours" })}
                className="text-deep min-h-11 font-semibold underline underline-offset-4"
              >
                {t.hoursReset}
              </button>
            )}
          </p>
        </div>

        {service.frequencies.length > 1 && (
          <fieldset>
            <legend className="text-ink mb-3 font-bold">{t.frequencyLegend}</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {FREQUENCIES.filter((f) => service.frequencies.includes(f)).map((f) => (
                <label key={f} className={choice}>
                  <input
                    type="radio"
                    name={`${ids}-frequency`}
                    value={f}
                    checked={state.frequency === f}
                    onChange={() => dispatch({ type: "frequency", frequency: f })}
                    className="sr-only"
                  />
                  {t.frequencies[f]}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {service.addons.length > 0 && (
          <fieldset>
            <legend className="text-ink mb-3 font-bold">{t.addonsLegend}</legend>
            <div className="grid grid-cols-2 gap-2">
              {service.addons.map((addon) => {
                const chosen = state.addons[state.service][addon.id] ?? 0;
                if (addon.kind === "perUnit") {
                  const countId = `${ids}-${addon.id}`;
                  return (
                    <div
                      key={addon.id}
                      className="rounded-control border-line col-span-2 border-2 p-3"
                    >
                      <label htmlFor={countId} className="text-deep block font-semibold">
                        {t.addons[addon.id]}{" "}
                        <span className="text-muted font-normal">
                          ({fill(t.addonPerWindow, { minutes: addon.minutesPerUnit })})
                        </span>
                      </label>
                      <div className="mt-2">
                        <Stepper
                          label={t.windowCount}
                          t={t}
                          onLess={() =>
                            dispatch({ type: "addonCount", addon: addon.id, count: chosen - 1 })
                          }
                          onMore={() =>
                            dispatch({ type: "addonCount", addon: addon.id, count: chosen + 1 })
                          }
                          lessDisabled={chosen <= 0}
                          moreDisabled={chosen >= addon.maxUnits}
                        >
                          <input
                            id={countId}
                            type="number"
                            inputMode="numeric"
                            min={0}
                            max={addon.maxUnits}
                            value={chosen}
                            aria-label={t.windowCount}
                            onChange={(event) =>
                              dispatch({
                                type: "addonCount",
                                addon: addon.id,
                                count: Number(event.target.value),
                              })
                            }
                            className="rounded-control border-control bg-card text-ink tabular focus-visible:border-deep h-12 w-24 [appearance:textfield] border-2 text-center text-lg font-bold max-sm:flex-1 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          />
                        </Stepper>
                      </div>
                    </div>
                  );
                }
                return (
                  <label
                    key={addon.id}
                    className="rounded-control border-line has-[:checked]:border-deep has-[:focus-visible]:outline-deep flex min-h-12 cursor-pointer items-center gap-2 border-2 px-2 py-2 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 sm:gap-3 sm:px-3"
                  >
                    <input
                      type="checkbox"
                      checked={chosen > 0}
                      onChange={() => dispatch({ type: "toggleAddon", addon: addon.id })}
                      className="accent-deep size-5 shrink-0"
                    />
                    <span className="text-deep min-w-0 flex-1 font-semibold max-sm:text-[0.9rem] max-sm:leading-snug">
                      {/* A soft hyphen, so narrow phones break it as "Mikroaalto-uuni". */}
                      {t.addons[addon.id].replace("aaltouuni", "aalto\u00aduuni")}
                      <span className="text-muted block text-sm font-normal sm:hidden">
                        {fill(t.addonMinutes, { minutes: addon.minutes })}
                      </span>
                    </span>
                    <span className="text-muted hidden text-sm sm:inline">
                      {fill(t.addonMinutes, { minutes: addon.minutes })}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Phones and tablets: the running total stays in view while the options scroll past. */}
        <div className="total-bar sticky z-30 lg:hidden">
          <a
            href={`#${ids}-result`}
            className="rounded-card bg-night text-on-dark flex min-h-12 items-center justify-between gap-3 px-4 py-2 shadow-lg"
          >
            <span className="text-base">
              {t.mobileTotal}{" "}
              <strong className="tabular text-lg">
                {estimate ? eur(estimate.totalCents) : "–"}
              </strong>
            </span>
            <span className="text-sm font-semibold underline underline-offset-4">
              {t.showResult}
            </span>
          </a>
        </div>
      </form>

      <section
        id={`${ids}-result`}
        aria-labelledby={`${ids}-result-title`}
        className="rounded-panel on-dark bg-night text-on-dark scroll-mt-24 p-6 md:p-7 lg:sticky lg:top-6"
      >
        <h3 id={`${ids}-result-title`} className="text-on-dark-muted text-base font-semibold">
          {t.resultTitle}
        </h3>
        <p className="bg-moon text-ink mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold">
          {t.estimateLabel}
        </p>

        {estimate ? (
          <>
            <p className="tabular mt-4">
              <span className="font-display block text-5xl font-semibold">
                <CountUpPrice cents={estimate.totalCents} format={eur} />
                {recurring && (
                  <span className="text-on-dark-muted ml-2 font-sans text-base font-normal">
                    {t.perVisit}
                  </span>
                )}
              </span>
              <span className="text-on-dark-muted mt-2 block text-sm">
                {t.vatIncluded} ·{" "}
                {fill(t.workTime, { hours: hoursText(estimate.totalMinutes / 60) })}
              </span>
            </p>

            <dl className="tabular mt-4 text-base">
              {estimate.lines.map((line) => (
                <div
                  key={line.kind === "base" ? "base" : line.id}
                  className="flex justify-between gap-4 border-t border-white/15 py-2"
                >
                  <dt>
                    {line.kind === "base" ? t.lineBase : t.addons[line.id]}{" "}
                    <span className="text-on-dark-muted">({hoursText(line.minutes / 60)} h)</span>
                  </dt>
                  <dd className="whitespace-nowrap">{eur(line.cents)}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-2 text-base">{t.dirtNote}</p>

            <div className="rounded-card mt-4 bg-white/8 p-4 text-base">
              {estimate.taxCredit.noCreditFromThisAlone ? (
                <p>{t.noCredit}</p>
              ) : (
                <>
                  <p className="text-moon font-bold">
                    {fill(recurring ? t.afterCreditPerVisit : t.afterCredit, {
                      price: eur(estimate.taxCredit.afterCreditPerVisitCents),
                    })}
                  </p>
                  <p className="text-on-dark-muted mt-2 text-sm">
                    {fill(t.creditNote, {
                      visits: visits === 1 ? t.visits.one : fill(t.visits.other, { count: visits }),
                    })}
                  </p>
                </>
              )}
            </div>
          </>
        ) : (
          <p className="mt-4 text-base">{t.invalid}</p>
        )}

        {quoteHref ? (
          <a
            href={quoteHref}
            className="rounded-card bg-moon text-ink ease-calm hover:bg-deep hover:text-on-dark mt-6 flex min-h-12 w-full items-center justify-center px-6 py-2 text-center text-base leading-snug font-bold transition-colors duration-200"
          >
            {t.quoteButton}
          </a>
        ) : null}
        <p className="text-on-dark-muted mt-3 text-center text-sm">{t.quoteNote}</p>
        <p className="sr-only" aria-live="polite">
          {announced}
        </p>
      </section>
    </div>
  );
}

/** The total, easing to its new value when the choices change. */
function CountUpPrice({ cents, format }: { cents: number; format: (cents: number) => string }) {
  return <>{format(useCountUp(cents))}</>;
}
