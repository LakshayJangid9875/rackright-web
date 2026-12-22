/**
 * Form validation shared by every form on the site. Rules are deliberately light: required
 * fields, a valid email or Indian mobile number, and a six-digit code. Business rules such as
 * password strength belong to the backend.
 */
import { z } from "zod";

export const messages = {
  required: "Please fill this in.",
  identifier: "Enter a valid email or 10-digit mobile number.",
  mobile: "Enter a valid 10-digit mobile number.",
  otp: "Enter the 6-digit code.",
  consent: "Please tick this box to continue.",
} as const;

const indianMobile = /^(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/;

/** Turns any accepted spelling of an Indian mobile number into E.164 (+91XXXXXXXXXX). */
export function toE164(mobile: string): string {
  return `+91${mobile.replace(/\D/g, "").slice(-10)}`;
}

/** "+919829012345" → "+91 98290 •••45", for showing where a code was sent. */
export function maskMobile(e164: string): string {
  const digits = e164.replace(/\D/g, "").slice(-10);
  return `+91 ${digits.slice(0, 5)} •••${digits.slice(-2)}`;
}

const required = z.string().trim().min(1, messages.required);

const identifier = required.refine(
  (value) => z.email().safeParse(value).success || indianMobile.test(value.replace(/\s+/g, " ")),
  messages.identifier,
);

const mobile = required.refine((value) => indianMobile.test(value), messages.mobile);

const consent = z.literal(true, { error: messages.consent });

export const formSchemas = {
  signin: z.object({ mobile }),
  otp: z.object({ code: z.string().regex(/^\d{6}$/, messages.otp) }),
  signup: z.object({ name: required, workshop: required, mobile, consent }),
  demo: z.object({ name: required, workshop: required, mobile }),
  getapp: z.object({ mobile }),
  contact: z.object({
    name: required,
    workshop: required,
    identifier,
    message: z.string().trim().max(2000).default(""),
  }),
  deleteAccount: z.object({
    identifier,
    workshop: required,
    reason: z.string().trim().max(2000).default(""),
    confirm: consent,
  }),
} as const;

export type FormName = keyof typeof formSchemas;
export type FormValues<F extends FormName> = z.infer<(typeof formSchemas)[F]>;
export type FieldErrors = Partial<Record<string, string>>;

/** Validates raw form values; returns the parsed data or a field → message map. */
export function validateForm<F extends FormName>(
  form: F,
  values: Record<string, unknown>,
): { ok: true; data: FormValues<F> } | { ok: false; errors: FieldErrors } {
  const result = formSchemas[form].safeParse(values);
  if (result.success) return { ok: true, data: result.data as FormValues<F> };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = String(issue.path[0] ?? "form");
    errors[field] ??= issue.message;
  }
  return { ok: false, errors };
}
