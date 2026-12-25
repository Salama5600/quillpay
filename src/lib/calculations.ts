export const QUILLPAY_MINUTES_PER_INVOICE = 1;
export const AVERAGE_DAYS_FASTER = 9;
export const CARD_PERCENT_FEE = 0.029;
export const CARD_FIXED_FEE = 0.3;
export const ACH_PERCENT_FEE = 0.008;
export const ACH_FEE_CAP = 5;

export type PaymentTerms = 7 | 14 | 30;

export function hoursSavedPerMonth(
  invoices: number,
  minutesToday: number
): number {
  const safeInvoices = Math.max(0, invoices);
  const savedMinutes =
    safeInvoices * Math.max(0, minutesToday - QUILLPAY_MINUTES_PER_INVOICE);
  return savedMinutes / 60;
}

export function hoursSavedPerYear(
  invoices: number,
  minutesToday: number
): number {
  return hoursSavedPerMonth(invoices, minutesToday) * 12;
}

export function monthlyVolume(invoices: number, averageValue: number): number {
  return Math.max(0, invoices) * Math.max(0, averageValue);
}

export function dueDate(issued: Date, terms: PaymentTerms): Date {
  const result = new Date(
    issued.getFullYear(),
    issued.getMonth(),
    issued.getDate()
  );
  result.setDate(result.getDate() + terms);
  return result;
}

export function cardFee(amount: number): number {
  const safeAmount = Math.max(0, amount);
  if (safeAmount === 0) return 0;
  return Number((safeAmount * CARD_PERCENT_FEE + CARD_FIXED_FEE).toFixed(2));
}

export function achFee(amount: number): number {
  const safeAmount = Math.max(0, amount);
  if (safeAmount === 0) return 0;
  const raw = safeAmount * ACH_PERCENT_FEE;
  return Number(Math.min(raw, ACH_FEE_CAP).toFixed(2));
}

export function invoiceTotal(
  items: { amount: number; quantity?: number }[]
): number {
  const sum = items.reduce((acc, item) => {
    const qty = item.quantity ?? 1;
    return acc + Math.max(0, item.amount) * Math.max(0, qty);
  }, 0);
  return Number(sum.toFixed(2));
}
