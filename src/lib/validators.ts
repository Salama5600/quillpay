import { z } from "zod";

export const signupEmailSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  source: z.string(),
  company: z.string().max(0).optional(),
  startedAt: z.number().optional(),
});

export type SignupEmailInput = z.infer<typeof signupEmailSchema>;

export const demoInvoiceSchema = z.object({
  clientName: z.string().trim().max(80),
  description: z.string().trim().max(120),
  amount: z
    .number({ message: "Enter a valid number." })
    .min(1, "Amount must be at least $1.")
    .max(1000000, "Amount cannot exceed $1,000,000."),
  terms: z.union([z.literal(7), z.literal(14), z.literal(30)]),
  reminders: z.boolean(),
});

export type DemoInvoiceInput = z.infer<typeof demoInvoiceSchema>;

export const MIN_FORM_FILL_MS = 1200;

export function isLikelyBot(
  honeypot: string | undefined,
  startedAt: number | undefined,
  now: number = Date.now()
): boolean {
  if (honeypot && honeypot.trim().length > 0) {
    return true;
  }
  if (typeof startedAt === "number" && now - startedAt < MIN_FORM_FILL_MS) {
    return true;
  }
  return false;
}
