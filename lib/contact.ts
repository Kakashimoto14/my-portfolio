import { z } from "zod";

export const LIMITS = { name: 80, email: 254, message: 4000 } as const;

/** Shared by the form and the API, so both apply the same rules. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(LIMITS.name, `Keep your name under ${LIMITS.name} characters.`)
    // Goes into the subject line, so no line breaks.
    .regex(/^[^\r\n]*$/, "Enter your name on one line."),
  email: z
    .string()
    .trim()
    .max(LIMITS.email, "That email address is too long.")
    .pipe(z.email("Enter an email address like name@example.com.")),
  message: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters.")
    .max(LIMITS.message, `Keep the message under ${LIMITS.message} characters.`),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export type ContactResponse =
  | { ok: true }
  | { ok: false; code: "invalid"; fields: FieldErrors }
  | { ok: false; code: "bad_request" | "rate_limited" | "not_configured" | "delivery_failed" };

export function validateContact(
  input: unknown,
): { success: true; data: ContactInput } | { success: false; fields: FieldErrors } {
  const result = contactSchema.safeParse(input);
  if (result.success) return { success: true, data: result.data };

  const fields: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if ((key === "name" || key === "email" || key === "message") && !fields[key]) fields[key] = issue.message;
  }
  return { success: false, fields };
}

export function buildMailto(to: string, input: { name: string; message: string }): string {
  const subject = input.name.trim() ? `Portfolio message from ${input.name.trim()}` : "Portfolio message";
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(input.message.trim())}`;
}
