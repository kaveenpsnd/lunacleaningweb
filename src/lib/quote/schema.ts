// Validation for the contact form (name, phone, email, message). Messages are keys, translated by
// the form, so the same schema serves both languages. Personal data never goes into the address.
import { z } from "zod";

export type QuoteErrorKey = "name" | "email" | "phone" | "contact" | "messageTooLong";

export const MESSAGE_MAX = 1500;

/** Phone numbers: digits, spaces, dashes and brackets, optionally starting with +; 7–15 digits. */
export const isPhone = (value: string) => {
  const trimmed = value.trim();
  if (!/^\+?[\d\s()-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
};

export const isEmail = (value: string) => z.email().safeParse(value).success;

/** True when a filled-in field is right, for the form's check marks. Empty fields are never "right". */
export function fieldLooksRight(name: "name" | "phone" | "email", value: string): boolean {
  const v = value.trim();
  if (name === "name") return v.length >= 2 && v.length <= 100;
  if (name === "phone") return isPhone(v);
  return isEmail(v);
}

export const quoteSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, { error: "name" satisfies QuoteErrorKey })
      .max(100, { error: "name" satisfies QuoteErrorKey }),
    phone: z
      .string()
      .trim()
      .refine((v) => v === "" || isPhone(v), { error: "phone" satisfies QuoteErrorKey }),
    email: z
      .string()
      .trim()
      .refine((v) => v === "" || isEmail(v), { error: "email" satisfies QuoteErrorKey }),
    message: z.string().max(MESSAGE_MAX, { error: "messageTooLong" satisfies QuoteErrorKey }),
    /** Honeypot: people never see this field, so anything in it means a bot. */
    website: z.string(),
  })
  .superRefine((value, ctx) => {
    // We need one way to answer: a phone number or an email address.
    if (value.phone === "" && value.email === "") {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "contact" satisfies QuoteErrorKey });
    }
  });

export type QuoteValues = z.infer<typeof quoteSchema>;
