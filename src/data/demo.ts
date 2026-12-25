import type { PaymentTerms } from "@/lib/calculations";

export const demoData = {
  overline: "Try it yourself",
  title: "See your invoice take shape in seconds",
  subtitle: "Type a client name and an amount. Nothing is saved or sent.",
  defaults: {
    invoiceNumber: "INV-1043",
    fromName: "Your Studio Name",
    clientName: "Harbor & Pine Co.",
    description: "Brand identity design",
    amount: 2400,
    terms: 14 as PaymentTerms,
    reminders: true,
  },
  termOptions: [
    { value: 7 as PaymentTerms, label: "Net 7" },
    { value: 14 as PaymentTerms, label: "Net 14" },
    { value: 30 as PaymentTerms, label: "Net 30" },
  ],
  labels: {
    clientName: "Client name",
    description: "What was the work?",
    amount: "Amount (USD)",
    terms: "Payment terms",
    reminders: "Send automatic reminders",
    reminderSchedule:
      "Reminders: 3 days before and 2 days after the due date",
    status: "Awaiting payment",
    payButton: "Pay now",
  },
  footerNote: "This is a demo. Create a free account to send real invoices.",
  ctaLabel: "Start Free Trial",
} as const;
