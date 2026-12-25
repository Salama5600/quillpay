import type { FaqItem } from "@/types/faq";

export const faqCopy = {
  overline: "FAQ",
  title: "Questions, answered",
  contactPrefix: "Still have questions? Email",
  contactSuffix: "and we'll reply within 4 business hours.",
} as const;

export const faqs: FaqItem[] = [
  {
    id: "free-to-start",
    question: "Is Quillpay really free to start?",
    answer:
      "Yes. The Free plan includes 3 clients and 5 invoices per month. You can also try every Pro feature free for 14 days without entering a credit card.",
    category: "pricing",
  },
  {
    id: "how-clients-pay",
    question: "How do my clients pay me?",
    answer:
      "Each invoice includes a secure link. Clients can pay by credit or debit card, ACH bank transfer or Apple Pay, without creating an account.",
    category: "general",
  },
  {
    id: "fees",
    question: "What are the fees?",
    answer:
      "Quillpay charges 2.9% + $0.30 per card payment and 0.8% (capped at $5) per ACH bank transfer. Subscription plans are separate and listed on the pricing section.",
    category: "pricing",
  },
  {
    id: "payout-speed",
    question: "How fast will I receive my money?",
    answer:
      "Card payments are typically deposited within 2 business days. ACH transfers usually take 3 to 5 business days.",
    category: "general",
  },
  {
    id: "custom-branding",
    question: "Can I use my own logo and colors?",
    answer:
      "Yes. Upload your logo and choose brand colors once, and every invoice uses them automatically.",
    category: "general",
  },
  {
    id: "international-clients",
    question: "Can I invoice international clients?",
    answer:
      "Yes. Business plan users can invoice in more than 30 currencies. Pro users can invoice in US dollars.",
    category: "pricing",
  },
  {
    id: "cancel-anytime",
    question: "Can I cancel anytime?",
    answer:
      "Yes. There are no contracts. If you are not satisfied with your first paid month, we will refund it.",
    category: "pricing",
  },
  {
    id: "data-security",
    question: "Is my data secure?",
    answer:
      "Yes. Quillpay uses bank-grade 256-bit encryption, a PCI DSS compliant payment partner and two-factor authentication.",
    category: "general",
  },
];

export const pricingFaqs: FaqItem[] = faqs.filter(
  (faq) => faq.category === "pricing"
);
