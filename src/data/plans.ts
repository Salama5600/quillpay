import type { ComparisonRow, Plan } from "@/types/plan";

export const pricingCopy = {
  overline: "Pricing",
  title: "Simple pricing. No surprises.",
  subtitle:
    "Start free. Upgrade when you're ready. Save about 20% with annual billing.",
  pageTitle: "Pricing that grows with you",
  pageSubtitle:
    "Clear plans with built-in payments, zero hidden fees, and a 14-day free trial of Pro.",
  saveBadge: "Save 20%",
  comparisonLinkLabel: "See full comparison",
  guarantee:
    "Cancel anytime. If you're not satisfied, we'll refund your first paid month.",
} as const;

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "For getting started.",
    monthlyPrice: 0,
    annualPricePerMonth: 0,
    annualTotal: 0,
    highlighted: false,
    cta: {
      label: "Start for free",
      variant: "secondary",
    },
    features: [
      "Up to 3 clients",
      "5 invoices per month",
      "Online payments",
      "Basic branding",
      "Secure payment link",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For solo freelancers who invoice regularly.",
    monthlyPrice: 12,
    annualPricePerMonth: 9,
    annualTotal: 108,
    highlighted: true,
    badge: "Most popular",
    cta: {
      label: "Start Free Trial",
      variant: "primary",
    },
    features: [
      "Everything in Free",
      "Unlimited clients and invoices",
      "Full custom branding",
      "Automatic reminders and late fees",
      "Recurring invoices",
      "Time tracking and estimates",
      "Basic reports",
      "Email support",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For small agencies.",
    monthlyPrice: 29,
    annualPricePerMonth: 24,
    annualTotal: 288,
    highlighted: false,
    cta: {
      label: "Start Free Trial",
      variant: "secondary",
    },
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Multi-currency (30+)",
      "Advanced reports and tax summaries",
      "Priority email and chat support",
    ],
  },
];

export const comparisonRows: ComparisonRow[] = [
  { feature: "Clients", free: "3", pro: "Unlimited", business: "Unlimited" },
  {
    feature: "Invoices per month",
    free: "5",
    pro: "Unlimited",
    business: "Unlimited",
  },
  { feature: "Online payments", free: true, pro: true, business: true },
  { feature: "Custom branding", free: "Basic", pro: "Full", business: "Full" },
  { feature: "Automatic reminders", free: false, pro: true, business: true },
  { feature: "Recurring invoices", free: false, pro: true, business: true },
  {
    feature: "Time tracking and estimates",
    free: false,
    pro: true,
    business: true,
  },
  { feature: "Multi-currency (30+)", free: false, pro: false, business: true },
  {
    feature: "Advanced reports and tax summaries",
    free: false,
    pro: "Basic",
    business: "Advanced",
  },
  { feature: "Team members", free: "1", pro: "1", business: "Up to 5" },
  {
    feature: "Priority support",
    free: false,
    pro: "Email",
    business: "Email and chat",
  },
];
