export const heroData = {
  badge: "Invoicing built for freelancers",
  headlineAccent: "Get paid faster.",
  headlineRest: "Chase invoices less.",
  subtitle:
    "Create beautiful invoices in 60 seconds, let clients pay online in one click, and let Quillpay send the friendly reminders for you.",
  primaryCta: "Start Free Trial",
  secondaryCta: "See How It Works",
  secondaryHref: "#how-it-works",
  rating: {
    score: 4.8,
    summary: "4.8/5 from 1,200+ reviews | 18,000+ freelancers",
    ariaLabel: "Rated 4.8 out of 5 stars from over 1,200 reviews",
  },
  mockup: {
    invoice: {
      number: "INV-1042",
      fromName: "Okafor Design Studio",
      clientName: "Harbor & Pine Co.",
      dueDate: "Paid May 14, 2026",
      status: "paid" as const,
      items: [
        { description: "Brand identity design", amount: 2400 },
        { description: "Website design", amount: 3600 },
      ],
    },
    dashboard: {
      title: "This month",
      metrics: [
        { label: "Paid", value: "$12,480", tone: "mint" as const },
        { label: "Outstanding", value: "$3,200", tone: "brand" as const },
        { label: "Overdue", value: "$450", tone: "danger" as const },
      ],
      bars: [42, 68, 54, 86, 72, 95],
    },
    chips: {
      payment: "Payment received: $2,400",
      reminder: "Reminder sent to Harbor & Pine",
    },
  },
} as const;
