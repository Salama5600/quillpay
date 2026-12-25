export type LegalSectionData = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type LegalDocument = {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSectionData[];
};

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  subtitle:
    "How Quillpay, Inc. collects, uses, and protects your information. (Fictional policy for a portfolio concept project.)",
  lastUpdated: "May 1, 2026",
  sections: [
    {
      id: "information-we-collect",
      heading: "1. Information we collect",
      paragraphs: [
        "When you start a free trial or contact Quillpay, Inc., we collect the information you voluntarily provide, such as your email address, business name, and optional billing preferences. On this concept marketing site, interactive invoice demos and ROI calculations run entirely in your browser and are never transmitted or stored.",
        "We also collect basic technical metadata necessary to keep the website reliable and secure, such as browser type, referring page, and approximate region inferred from IP addresses.",
      ],
    },
    {
      id: "how-we-use-information",
      heading: "2. How we use your information",
      paragraphs: [
        "We use the email address you submit through our trial sign-up form to share onboarding instructions, respond to support questions, and provide essential service updates. We never sell or rent your personal information to third-party advertisers.",
        "Aggregate, de-identified metrics help us understand page performance, accessibility, and which product features freelancers find most helpful.",
      ],
    },
    {
      id: "payment-data-handling",
      heading: "3. Payment data handling",
      paragraphs: [
        "In the Quillpay platform, credit card, debit card, ACH bank transfer, and Apple Pay transactions are processed by a PCI DSS compliant payment partner. Raw card numbers and bank credentials are never stored on Quillpay servers.",
        "All data exchanged between your browser and our services is protected using 256-bit TLS encryption in transit and encrypted storage at rest.",
      ],
    },
    {
      id: "cookies-and-storage",
      heading: "4. Cookies and local storage",
      paragraphs: [
        "We use minimal browser storage to remember interface preferences, such as whether you dismissed the product announcement banner. You can learn more and control your preferences in our Cookie Notice.",
      ],
    },
    {
      id: "your-rights",
      heading: "5. Your rights and choices",
      paragraphs: [
        "You may request access to, correction of, or deletion of your personal data at any time. Quillpay customers can also export their invoice and client records in standard formats directly from their account settings.",
        "To exercise any privacy right or opt out of future emails, contact hello@quillpay.example.",
      ],
    },
    {
      id: "data-retention",
      heading: "6. Data retention",
      paragraphs: [
        "We retain account and sign-up inquiry records only for as long as needed to provide the requested service, resolve disputes, or comply with applicable tax and legal obligations. Daily backups are automatically purged on a rolling schedule.",
      ],
    },
    {
      id: "contact-us",
      heading: "7. Contact information",
      paragraphs: [
        "If you have questions about this Privacy Policy, please reach out to Quillpay, Inc. at 1200 Lamar Blvd, Suite 210, Austin, TX 78703, or email hello@quillpay.example. Email support responds Monday through Friday, 8am–8pm Central, within 4 business hours.",
      ],
    },
  ],
};
