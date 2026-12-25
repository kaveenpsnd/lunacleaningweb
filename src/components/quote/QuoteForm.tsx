"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useForm, useWatch, type FieldErrors, type FieldPath } from "react-hook-form";
import { FieldText } from "@/components/ui/Placeholder";
import { fill } from "@/components/ui/fill";
import { business, whatsappLink } from "@/config/business";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice } from "@/lib/format";
import { calculateEstimate } from "@/lib/pricing/calculate";
import { DEFAULT_SIZE, sizeLimits } from "@/lib/pricing/calculator-state";
import { queryToSelection } from "@/lib/pricing/query";
import type { EstimateInput, ServiceId } from "@/lib/pricing/types";
import { buildPayload, inServiceArea, sendQuote, type SendResult } from "@/lib/quote/payload";
import {
  makeQuoteSchema,
  NOTES_MAX,
  type QuoteErrorKey,
  type QuoteValues,
} from "@/lib/quote/schema";

type Texts = Dictionary["quote"];
type Props = {
  locale: Locale;
  t: Texts;
  serviceNames: Record<ServiceId, string>;
  privacyHref: string;
  response: string;
};

declare global {
  interface Window {
    /** Lets the browser tests send to a mocked Web3Forms when the build has no key. */
    __LUNA_TEST_WEB3FORMS_KEY__?: string;
  }
}

const SERVICES: ServiceId[] = ["regular", "moving", "windows"];
const STEP1: FieldPath<QuoteValues>[] = ["service", "size", "postalCode"];
const ORDER: FieldPath<QuoteValues>[] = [...STEP1, "name", "email", "phone", "notes"];
const schema = makeQuoteSchema(pricing);

const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

/** The quote form. A calculator selection in the address fills in step 1. */
export function QuoteForm(props: Props) {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const selection = search ? queryToSelection(search, pricing) : null;
  // "Request a quote" on the Services page names only the service.
  const named = new URLSearchParams(search).get("service");
  const initialService = selection?.service ?? SERVICES.find((s) => s === named) ?? "regular";
  return <Form key={search} selection={selection} initialService={initialService} {...props} />;
}

const input =
  "block min-h-12 w-full rounded-control border-2 border-control bg-card px-3 py-2 text-base text-ink focus-visible:border-deep aria-[invalid=true]:border-[#a1260d]";
const choice =
  "flex min-h-12 cursor-pointer items-center justify-center rounded-control border-2 border-control px-3 py-2 text-center text-base leading-snug font-semibold text-deep transition-colors duration-200 ease-calm hover:bg-sage has-[:checked]:border-deep has-[:checked]:bg-deep has-[:checked]:text-on-dark has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-deep";
const primary =
  "inline-flex min-h-12 items-center justify-center rounded-card bg-deep px-6 py-2 text-center text-base leading-snug font-semibold text-on-dark transition-colors duration-200 ease-calm hover:bg-ink disabled:opacity-60";
const secondary =
  "inline-flex min-h-12 items-center justify-center rounded-card border-2 border-control px-6 py-2 text-center text-base leading-snug font-semibold text-deep transition-colors duration-200 ease-calm hover:bg-sage";

type Status = "idle" | "sending" | "sent" | "failed" | "rate" | "notConfigured";

function Form({
  locale,
  t,
  serviceNames,
  privacyHref,
  response,
  selection,
  initialService,
}: Props & { selection: EstimateInput | null; initialService: ServiceId }) {
  const ids = useId();
  const id = (name: string) => `${ids}-${name}`;
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<Status>("idle");
  const [summaryErrors, setSummaryErrors] = useState<FieldPath<QuoteValues>[]>([]);
  const [sent, setSent] = useState<string | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const stepTitleRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    control,
    getValues,
    getFieldState,
    setValue,
    formState: { errors },
  } = useForm<QuoteValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      service: initialService,
      size: selection?.size ?? DEFAULT_SIZE[initialService],
      postalCode: "",
      name: "",
      email: "",
      phone: "",
      notes: "",
      website: "",
    },
    // Validate on submit, then live while fixing. Checking on blur would move the buttons
    // under the pointer when an error appears, and swallow the click.
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: false,
  });

  const [service, size, postalCode] = useWatch({
    control,
    name: ["service", "size", "postalCode"],
  });
  const limits = sizeLimits(service, pricing);
  const initialSize = (s: ServiceId) =>
    selection?.service === s ? selection.size : DEFAULT_SIZE[s];

  // Each service measures size differently (home type, m², windows), so a new service starts
  // from its own default, or from the calculator's choice when it was for that service.
  const previousService = useRef(service);
  useEffect(() => {
    if (previousService.current === service) return;
    previousService.current = service;
    setValue("size", initialSize(service));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [service]);

  // The calculator's estimate stays with the request only while service and size still match it.
  const matching =
    selection && selection.service === service && selection.size === size ? selection : null;
  const estimateResult = matching ? calculateEstimate(matching, pricing) : null;
  const estimate = estimateResult?.ok ? estimateResult.estimate : null;

  const responseNode = response;
  const sizeText = (v: QuoteValues) => {
    const u = sizeLimits(v.service, pricing).unit;
    return u === "rooms"
      ? (t.homeTypes[v.size - 1] ?? String(v.size))
      : `${v.size} ${t.sizeUnit[u]}`;
  };
  const summaryText = (v: QuoteValues) =>
    `${serviceNames[v.service]}, ${sizeText(v)}, ${v.postalCode.trim()}`;

  const message = (name: FieldPath<QuoteValues>, errs: FieldErrors<QuoteValues> = errors) => {
    const key = errs[name as keyof QuoteValues]?.message as QuoteErrorKey | undefined;
    if (!key) return null;
    return fill(t.errors[key] ?? t.errors.required, {
      min: limits.min,
      max: key === "notesTooLong" ? NOTES_MAX : limits.max,
    });
  };

  const showSummary = (errs: FieldErrors<QuoteValues>) => {
    setSummaryErrors(ORDER.filter((name) => errs[name as keyof QuoteValues]));
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  async function next() {
    if (!(await trigger(STEP1))) {
      setSummaryErrors(STEP1.filter((name) => getFieldState(name).error));
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setSummaryErrors([]);
    setStep(2);
    requestAnimationFrame(() => stepTitleRef.current?.focus());
  }

  async function onValid(values: QuoteValues) {
    setSummaryErrors([]);
    if (values.website.trim() !== "") {
      // A bot filled the hidden field: act as if it worked, send nothing.
      setSent(summaryText(values));
      setStatus("sent");
      return;
    }
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || window.__LUNA_TEST_WEB3FORMS_KEY__;
    if (!accessKey) {
      setStatus("notConfigured");
      requestAnimationFrame(() => resultRef.current?.focus());
      return;
    }
    setStatus("sending");
    const result: SendResult = await sendQuote(
      buildPayload({
        accessKey,
        values,
        locale,
        serviceName: serviceNames[values.service],
        selection: matching,
        estimate,
      }),
    );
    if (result.ok) {
      setSent(summaryText(values));
      setStatus("sent");
    } else {
      setStatus(result.reason === "rate" ? "rate" : "failed");
    }
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  if (status === "sent" && sent) {
    return (
      <div ref={resultRef} tabIndex={-1} className="rounded-card bg-butter ring-line p-6 ring-1">
        <h3 className="font-display text-deep text-2xl font-semibold">{t.successTitle}</h3>
        <p className="mt-2">{fill(t.successBody, { response: responseNode })}</p>
        <p className="text-ink mt-1 font-bold">{sent}</p>
        <a href={whatsappLink(t.whatsappMessage)} rel="noopener" className={`${secondary} mt-6`}>
          {t.whatsappPhotos}
        </a>
      </div>
    );
  }

  const errorText = (name: FieldPath<QuoteValues>) => {
    const text = message(name);
    return text ? (
      <p id={id(`${name}-error`)} className="mt-2 text-sm font-bold text-[#a1260d]">
        {text}
      </p>
    ) : null;
  };
  const describedBy = (name: string, hint?: boolean) =>
    [
      hint ? id(`${name}-hint`) : null,
      errors[name as keyof QuoteValues] ? id(`${name}-error`) : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  const labels: Record<string, string> = {
    service: t.serviceLegend,
    size: t.sizeLabel[limits.unit],
    postalCode: t.postalLabel,
    name: t.nameLabel,
    email: t.emailLabel,
    phone: t.phoneLabel,
    notes: t.notesLabel,
  };

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(onValid, showSummary)(event)}
      className="rounded-card bg-card ring-line max-w-[640px] p-5 ring-1 md:p-8"
      aria-describedby={id("step")}
    >
      <p id={id("step")} className="text-trust text-sm font-bold tracking-[0.08em] uppercase">
        {fill(t.stepOf, { step })}
      </p>

      {summaryErrors.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-control bg-card mt-4 border-2 border-[#a1260d] p-4"
        >
          <p className="text-ink font-bold">{t.errorSummary}</p>
          <ul className="mt-2 list-disc pl-5">
            {summaryErrors.map((name) => (
              <li key={name}>
                <a href={`#${id(name)}`} className="text-deep underline underline-offset-4">
                  {labels[name]}: {message(name)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div hidden={step !== 1}>
        <h3 className="font-display text-deep mt-2 text-2xl font-semibold">{t.step1Title}</h3>
        <fieldset className="mt-6">
          <legend className="text-deep mb-3 font-bold">{t.serviceLegend}</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {SERVICES.map((s, index) => (
              <label key={s} className={choice}>
                <input
                  type="radio"
                  value={s}
                  id={index === 0 ? id("service") : undefined}
                  defaultChecked={s === initialService}
                  {...register("service")}
                  className="sr-only"
                />
                {serviceNames[s]}
              </label>
            ))}
          </div>
          {errorText("service")}
        </fieldset>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={id("size")} className="text-deep mb-2 block font-bold">
              {t.sizeLabel[limits.unit]}
            </label>
            {limits.unit === "rooms" ? (
              <select
                key="rooms"
                id={id("size")}
                defaultValue={initialSize("regular")}
                aria-invalid={Boolean(errors.size)}
                aria-describedby={describedBy("size")}
                {...register("size", { valueAsNumber: true })}
                className={input}
              >
                {t.homeTypes.map((label, index) => (
                  <option key={label} value={index + 1}>
                    {label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                key="number"
                id={id("size")}
                type="number"
                defaultValue={initialSize(service)}
                inputMode="numeric"
                min={limits.min}
                max={limits.max}
                aria-invalid={Boolean(errors.size)}
                aria-describedby={describedBy("size")}
                {...register("size", { valueAsNumber: true })}
                className={input}
              />
            )}
            {errorText("size")}
          </div>
          <div>
            <label htmlFor={id("postalCode")} className="text-deep mb-2 block font-bold">
              {t.postalLabel}
            </label>
            <input
              id={id("postalCode")}
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={5}
              aria-invalid={Boolean(errors.postalCode)}
              aria-describedby={describedBy("postalCode", true)}
              {...register("postalCode")}
              className={input}
            />
            <p id={id("postalCode-hint")} className="text-muted mt-2 text-sm">
              {t.postalHint}
            </p>
            {errorText("postalCode")}
          </div>
        </div>

        {/^\d{5}$/.test(postalCode.trim()) && !inServiceArea(postalCode) && (
          <p className="rounded-control bg-placeholder/60 mt-4 p-3 text-base">{t.outOfArea}</p>
        )}

        {estimate && (
          <div className="rounded-control bg-butter mt-6 p-4 text-base">
            <p className="text-deep font-bold">
              {t.fromCalculator}: {formatPrice(estimate.totalCents / 100, locale)}
            </p>
            <p className="text-muted text-sm">{t.estimateLabel}</p>
          </div>
        )}

        <div className="mt-8">
          <button type="button" onClick={next} className={primary}>
            {t.next}
          </button>
        </div>
      </div>

      <div hidden={step !== 2}>
        <h3
          ref={stepTitleRef}
          tabIndex={-1}
          className="font-display text-deep mt-2 text-2xl font-semibold"
        >
          {t.step2Title}
        </h3>
        <p className="text-muted mt-1 text-base">{summaryText(getValues())}</p>

        <div className="mt-6 space-y-6">
          <Field label={t.nameLabel} htmlFor={id("name")} error={errorText("name")}>
            <input
              id={id("name")}
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy("name")}
              {...register("name")}
              className={input}
            />
          </Field>
          <Field label={t.emailLabel} htmlFor={id("email")} error={errorText("email")}>
            <input
              id={id("email")}
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy("email")}
              {...register("email")}
              className={input}
            />
          </Field>
          <Field label={t.phoneLabel} htmlFor={id("phone")} error={errorText("phone")}>
            <input
              id={id("phone")}
              type="tel"
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={describedBy("phone")}
              {...register("phone")}
              className={input}
            />
          </Field>
          <Field label={t.notesLabel} htmlFor={id("notes")} error={errorText("notes")}>
            <p id={id("notes-hint")} className="text-muted mb-2 text-sm">
              {t.notesHint}
            </p>
            <textarea
              id={id("notes")}
              rows={4}
              aria-invalid={Boolean(errors.notes)}
              aria-describedby={describedBy("notes", true)}
              {...register("notes")}
              className={input}
            />
          </Field>

          {/* Honeypot: hidden from people and screen readers; bots tend to fill it in. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={id("website")}>Website</label>
            <input
              id={id("website")}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>
        </div>

        <p className="text-muted mt-6 text-sm">
          {fill(t.privacy, {
            link: (
              <a href={privacyHref} className="text-deep underline underline-offset-4">
                {t.privacyLink}
              </a>
            ),
          })}
        </p>

        {(status === "failed" || status === "rate" || status === "notConfigured") && (
          <div
            ref={resultRef}
            tabIndex={-1}
            role="alert"
            className="rounded-control mt-6 border-2 border-[#a1260d] p-4"
          >
            {status !== "notConfigured" && <p className="text-ink font-bold">{t.failTitle}</p>}
            <p className="mt-1 text-base">
              {status === "rate"
                ? t.rateLimited
                : status === "notConfigured"
                  ? t.notConfigured
                  : t.failBody}
            </p>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-base">
              <a
                href={`tel:${business.phoneE164}`}
                className="text-deep underline underline-offset-4"
              >
                <FieldText field={business.phoneDisplay} />
              </a>
              <a
                href={`mailto:${business.email.value}`}
                className="text-deep underline underline-offset-4"
              >
                <FieldText field={business.email} />
              </a>
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
          <button type="button" onClick={() => setStep(1)} className={secondary}>
            {t.back}
          </button>
          <button type="submit" disabled={status === "sending"} className={primary}>
            {status === "sending"
              ? t.sending
              : status === "failed" || status === "rate"
                ? t.retry
                : t.submit}
          </button>
        </div>
        <p className="text-muted mt-3 text-sm">{fill(t.submitNote, { response: responseNode })}</p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-deep mb-2 block font-bold">
        {label}
      </label>
      {children}
      {error}
    </div>
  );
}
