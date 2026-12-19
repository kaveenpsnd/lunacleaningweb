// Validation for the 2-step quote form. Messages are keys, translated by the form, so the same
// schema serves both languages. Personal data in here never goes into the page address.
import { z } from "zod";
import type { PricingConfig, ServiceId } from "@/lib/pricing/types";

export type QuoteErrorKey =
  "required" | "size" | "postalCode" | "name" | "email" | "phone" | "notesTooLong";

export const NOTES_MAX = 1000;
const SERVICES = ["regular", "moving", "windows"] as const satisfies readonly ServiceId[];

/** A Finnish postal code: five digits. */
export const isPostalCode = (value: string) => /^\d{5}$/.test(value.trim());

/** Phone numbers: digits, spaces, dashes and brackets, optionally starting with +; 7–15 digits. */
export const isPhone = (value: string) => {
  const trimmed = value.trim();
  if (!/^\+?[\d\s()-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
};

export function makeJobSchema(config: PricingConfig) {
  return z
    .object({
      service: z.enum(SERVICES, { error: "required" satisfies QuoteErrorKey }),
      size: z.number({ error: "size" satisfies QuoteErrorKey }),
      postalCode: z
        .string()
        .trim()
        .refine(isPostalCode, { error: "postalCode" satisfies QuoteErrorKey }),
    })
    .superRefine((value, ctx) => {
      const { sizing } = config.services[value.service];
      const [min, max] =
        sizing.kind === "area"
          ? [sizing.minM2, sizing.maxM2]
          : [sizing.minWindows, sizing.maxWindows];
      if (!Number.isInteger(value.size) || value.size < min || value.size > max) {
        ctx.addIssue({ code: "custom", path: ["size"], message: "size" satisfies QuoteErrorKey });
      }
    });
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "name" satisfies QuoteErrorKey })
    .max(100, { error: "name" satisfies QuoteErrorKey }),
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "email" satisfies QuoteErrorKey })),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || isPhone(v), { error: "phone" satisfies QuoteErrorKey }),
  notes: z.string().max(NOTES_MAX, { error: "notesTooLong" satisfies QuoteErrorKey }),
  /** Honeypot: people never see this field, so anything in it means a bot. */
  website: z.string(),
});

export function makeQuoteSchema(config: PricingConfig) {
  return z.intersection(makeJobSchema(config), contactSchema);
}

export type JobValues = z.infer<ReturnType<typeof makeJobSchema>>;
export type ContactValues = z.infer<typeof contactSchema>;
export type QuoteValues = JobValues & ContactValues;
