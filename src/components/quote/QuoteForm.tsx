"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useForm, type FieldErrors, type FieldPath } from "react-hook-form";
import { FieldText } from "@/components/ui/Placeholder";
import { fill } from "@/components/ui/fill";
import { business, whatsappLink } from "@/config/business";
import { pricing } from "@/config/pricing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { calculateEstimate } from "@/lib/pricing/calculate";
import { queryToSelection } from "@/lib/pricing/query";
import type { ServiceId } from "@/lib/pricing/types";
import {
  buildPayload,
  prefillMessage,
  sendQuote,
  type SendResult,
  type SummaryLabels,
} from "@/lib/quote/payload";
import { MESSAGE_MAX, quoteSchema, type QuoteErrorKey, type QuoteValues } from "@/lib/quote/schema";

type Texts = Dictionary["quote"];
type Props = {
  locale: Locale;
  t: Texts;
  labels: SummaryLabels;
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
const ORDER: FieldPath<QuoteValues>[] = ["name", "phone", "email", "message"];

const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

/**
 * The contact form: name, phone, email and message. A calculator selection or a service named in
 * the address fills in the message, which the visitor can edit.
 */
export function QuoteForm(props: Props) {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const selection = search ? queryToSelection(search, pricing) : null;
  const result = selection ? calculateEstimate(selection, pricing) : null;
  const estimate = result?.ok ? result.estimate : null;
  const named = new URLSearchParams(search).get("service");
  const service = selection?.service ?? SERVICES.find((s) => s === named) ?? null;
  return (
    <Form
      key={search}
      context={{ selection: estimate ? selection : null, estimate, service }}
      {...props}
    />
  );
}

const input =
  "block min-h-12 w-full rounded-control border-2 border-transparent bg-card px-3 py-2 text-base text-ink focus-visible:border-ink aria-[invalid=true]:border-[#a1260d]";
const submitClass =
  "inline-flex min-h-12 items-center justify-center rounded-card bg-moon px-8 py-2 text-center text-base leading-snug font-bold text-ink transition-colors duration-200 ease-calm hover:bg-[#ffd43b] disabled:opacity-60";
const secondary =
  "inline-flex min-h-12 items-center justify-center rounded-card border-2 border-control px-6 py-2 text-center text-base leading-snug font-semibold text-deep transition-colors duration-200 ease-calm hover:bg-sage";

type Status = "idle" | "sending" | "sent" | "failed" | "rate" | "notConfigured";
type Context = Pick<Parameters<typeof buildPayload>[0], "selection" | "estimate" | "service">;

function Form({ locale, t, labels, privacyHref, response, context }: Props & { context: Context }) {
  const ids = useId();
  const id = (name: string) => `${ids}-${name}`;
  const [status, setStatus] = useState<Status>("idle");
  const [summaryErrors, setSummaryErrors] = useState<FieldPath<QuoteValues>[]>([]);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: prefillMessage(locale, labels, context.selection, context.estimate, context.service),
      website: "",
    },
    // Validate on submit, then live while fixing. Checking on blur would move the button
    // under the pointer when an error appears, and swallow the click.
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: false,
  });

  const message = (name: FieldPath<QuoteValues>, errs: FieldErrors<QuoteValues> = errors) => {
    const key = errs[name as keyof QuoteValues]?.message as QuoteErrorKey | undefined;
    if (!key) return null;
    return fill(t.errors[key] ?? t.errors.name, { max: MESSAGE_MAX });
  };

  const showSummary = (errs: FieldErrors<QuoteValues>) => {
    setSummaryErrors(ORDER.filter((name) => errs[name as keyof QuoteValues]));
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  async function onValid(values: QuoteValues) {
    setSummaryErrors([]);
    if (values.website.trim() !== "") {
      // A bot filled the hidden field: act as if it worked, send nothing.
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
    const sent: SendResult = await sendQuote(
      buildPayload({ accessKey, values, locale, ...context }),
    );
    if (sent.ok) {
      setStatus("sent");
      reset();
    } else {
      setStatus(sent.reason === "rate" ? "rate" : "failed");
    }
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  if (status === "sent") {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="rounded-card bg-card text-ink max-w-[680px] p-6"
      >
        <h3 className="font-display text-deep text-2xl font-semibold">{t.successTitle}</h3>
        <p className="mt-2">{fill(t.successBody, { response })}</p>
        <a href={whatsappLink(t.whatsappMessage)} rel="noopener" className={`${secondary} mt-6`}>
          {t.whatsappPhotos}
        </a>
      </div>
    );
  }

  const errorText = (name: FieldPath<QuoteValues>) => {
    const text = message(name);
    return text ? (
      <p
        id={id(`${name}-error`)}
        className="rounded-control bg-card mt-2 inline-block px-2 py-1 text-sm font-bold text-[#a1260d]"
      >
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
  const fieldLabels: Record<string, string> = {
    name: t.nameLabel,
    phone: t.phoneLabel,
    email: t.emailLabel,
    message: t.messageLabel,
  };

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(onValid, showSummary)(event)}
      className="max-w-[680px]"
    >
      {summaryErrors.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-control bg-card text-ink mb-6 border-2 border-[#a1260d] p-4"
        >
          <p className="font-bold">{t.errorSummary}</p>
          <ul className="mt-2 list-disc pl-5">
            {summaryErrors.map((name) => (
              <li key={name}>
                <a href={`#${id(name)}`} className="text-deep underline underline-offset-4">
                  {fieldLabels[name]}: {message(name)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-5">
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

        <div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t.phoneLabel} htmlFor={id("phone")} error={errorText("phone")}>
              <input
                id={id("phone")}
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={describedBy("phone", true)}
                {...register("phone")}
                className={input}
              />
            </Field>
            <Field label={t.emailLabel} htmlFor={id("email")} error={errorText("email")}>
              <input
                id={id("email")}
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={describedBy("email", true)}
                {...register("email")}
                className={input}
              />
            </Field>
          </div>
          {/* One hint for both fields: either way of answering is enough. */}
          <p id={id("phone-hint")} className="text-on-dark-muted mt-2 text-sm">
            <span id={id("email-hint")}>{t.contactHint}</span>
          </p>
        </div>

        <Field label={t.messageLabel} htmlFor={id("message")} error={errorText("message")}>
          <textarea
            id={id("message")}
            rows={5}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("message", true)}
            {...register("message")}
            className={input}
          />
          <p id={id("message-hint")} className="text-on-dark-muted mt-2 text-sm">
            {t.messageHint}
          </p>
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

      {(status === "failed" || status === "rate" || status === "notConfigured") && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="rounded-control bg-card text-ink mt-6 border-2 border-[#a1260d] p-4"
        >
          {status !== "notConfigured" && <p className="font-bold">{t.failTitle}</p>}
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

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={status === "sending"} className={submitClass}>
          {status === "sending"
            ? t.sending
            : status === "failed" || status === "rate"
              ? t.retry
              : t.submit}
        </button>
        <p className="text-on-dark-muted text-sm">
          {fill(t.privacy, {
            link: (
              <a href={privacyHref} className="text-on-dark underline underline-offset-4">
                {t.privacyLink}
              </a>
            ),
          })}
        </p>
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
      <label htmlFor={htmlFor} className="text-on-dark mb-2 block font-bold">
        {label}
      </label>
      {children}
      {error}
    </div>
  );
}
