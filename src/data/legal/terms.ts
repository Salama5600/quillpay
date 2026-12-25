import type { LegalDocument } from "@/data/legal/privacy";

export const termsOfService: LegalDocument = {
  title: "Terms of Service",
  subtitle:
    "The terms that govern access to Quillpay's website and software services. (Fictional policy for a portfolio concept project.)",
  lastUpdated: "May 1, 2026",
  sections: [
    {
      id: "account-use",
      heading: "1. Account use and eligibility",
      paragraphs: [
        "By accessing Quillpay or requesting a free trial, you agree to comply with these Terms of Service and applicable law. You must be at least 18 years old and provide accurate contact information when registering an account.",
        "You are responsible for keeping your login credentials secure and for any activity performed under your workspace, including enabling two-factor authentication where available.",
      ],
    },
    {
      id: "subscriptions-and-billing",
      heading: "2. Subscriptions and billing",
      paragraphs: [
        "Quillpay offers a Free plan (up to 3 clients and 5 invoices per month), a Pro plan ($12/month or $9/month billed $108 yearly), and a Business plan ($29/month or $24/month billed $288 yearly). New users receive a 14-day free trial of Pro features with no credit card required.",
        "Payment processing fees are billed separately per completed transaction: 2.9% + $0.30 for credit or debit card payments, and 0.8% (capped at $5.00) for ACH bank transfers.",
      ],
    },
    {
      id: "refunds-and-cancellation",
      heading: "3. Refunds and cancellation",
      paragraphs: [
        "There are no long-term contracts. You may cancel or downgrade your subscription at any time before your next billing date. If you are not satisfied with your first paid month, email support@quillpay.example within 30 days of your first charge for a full refund.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "4. Acceptable use",
      paragraphs: [
        "You agree not to use Quillpay to send fraudulent invoices, conduct unlawful transactions, harass recipients through automated reminders, or attempt to disrupt the security or availability of our systems.",
      ],
    },
    {
      id: "limitation-of-liability",
      heading: "5. Limitation of liability",
      paragraphs: [
        "Quillpay provides invoicing and payment workflow tools on an \"as is\" basis. To the maximum extent permitted by law, Quillpay, Inc. is not liable for indirect, incidental, or consequential damages arising from late client payments, bank settlement delays, or reliance on ROI estimates shown on our marketing site.",
      ],
    },
    {
      id: "termination",
      heading: "6. Termination",
      paragraphs: [
        "You may close your account and request data export or deletion at any time. We may suspend or terminate access if an account violates these terms, poses a security risk, or engages in payment abuse.",
      ],
    },
    {
      id: "governing-law",
      heading: "7. Governing law",
      paragraphs: [
        "These Terms of Service are governed by the laws of the State of Texas, without regard to conflict-of-law principles. Any disputes will be resolved in the state or federal courts located in Travis County, Austin, Texas.",
      ],
    },
  ],
};
