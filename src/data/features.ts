import type { BentoFeature, FeatureTab } from "@/types/feature";

export const featuresData = {
  overline: "Features",
  title: "Everything you need to invoice and get paid",
  subtitle: "Powerful where it matters, simple everywhere else.",
  tabs: [
    {
      id: "invoice-builder",
      label: "Invoice Builder",
      title: "Professional invoices in 60 seconds.",
      description:
        "Pick a template, add your logo and brand colors once, and every invoice looks like it came from an established studio.",
      checks: [
        "Reusable templates and saved line items",
        "Logo, colors and payment terms applied automatically",
        "Preview exactly what your client sees",
      ],
    },
    {
      id: "online-payments",
      label: "Online Payments",
      title: "Let clients pay in one click.",
      description:
        "Every invoice includes a secure payment link. Clients pay by card, bank transfer or Apple Pay without creating an account.",
      checks: [
        "Card, ACH and Apple Pay",
        "Confirmation the moment money lands",
        "Funds deposited in as little as 2 business days",
      ],
    },
    {
      id: "automatic-reminders",
      label: "Automatic Reminders",
      title: "Never send an awkward follow-up again.",
      description:
        "Quillpay sends polite, customizable reminders before and after the due date, and can add late fees automatically.",
      checks: [
        "Schedule reminders in your own tone",
        "Optional late fees",
        "Reminders stop once the invoice is paid",
      ],
    },
    {
      id: "recurring-time",
      label: "Recurring & Time Tracking",
      title: "Bill retainers and hours without effort.",
      description:
        "Set recurring invoices for monthly clients, and turn tracked hours into an invoice in one click.",
      checks: [
        "Weekly, monthly or custom schedules",
        "Time tracked per project and client",
        "Logged hours become line items",
      ],
    },
  ] satisfies FeatureTab[],
  bento: [
    {
      id: "estimates",
      title: "Estimates",
      description:
        "Send a quote, then turn it into an invoice with one click when your client approves.",
      span: "wide",
      tone: "light",
    },
    {
      id: "client-portal",
      title: "Client Portal",
      description:
        "One secure link where clients see every invoice and pay, no account needed.",
      span: "wide",
      tone: "dark",
    },
    {
      id: "multi-currency",
      title: "Multi-currency",
      description: "Invoice in more than 30 currencies for international clients.",
      span: "narrow",
      tone: "light",
    },
    {
      id: "reports",
      title: "Reports",
      description:
        "Income, outstanding balances and tax-ready summaries whenever you need them.",
      span: "narrow",
      tone: "light",
    },
    {
      id: "integrations",
      title: "Integrations",
      description: "Connect QuickBooks, Google Calendar, Slack and Zapier.",
      span: "narrow",
      tone: "light",
    },
  ] satisfies BentoFeature[],
};
