export const site = {
  name: "Quillpay",
  legalName: "Quillpay, Inc.",
  tagline: "Get paid faster. Chase invoices less.",
  description:
    "Create professional invoices in 60 seconds, accept online payments, and send automatic reminders. Start your free 14-day trial with Quillpay.",
  domain: "https://quillpay.example",
  email: {
    general: "hello@quillpay.example",
    support: "support@quillpay.example",
  },
  address: "1200 Lamar Blvd, Suite 210, Austin, TX 78703",
  supportHours:
    "Monday–Friday, 8am–8pm Central; email support answered within 4 business hours.",
  copyright: "© 2026 Quillpay, Inc. All rights reserved.",
  conceptDisclaimer:
    "Quillpay is a fictional product created for a portfolio concept project.",
  announcement: {
    text: "New: clients can now pay with Apple Pay.",
    mobileText: "New: Apple Pay is here.",
    ctaLabel: "See what's new",
    href: "/#features",
  },
  trialMicrocopy: [
    "14-day free trial",
    "No credit card required",
    "Cancel anytime",
  ],
  finalCta: {
    title: "Send your first invoice in 60 seconds.",
    subtitle:
      "Join 18,000+ freelancers who spend less time on admin and get paid sooner.",
  },
} as const;
