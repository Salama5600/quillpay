import type { LegalDocument } from "@/data/legal/privacy";

export const cookieNotice: LegalDocument = {
  title: "Cookie Notice",
  subtitle:
    "How Quillpay uses cookies and browser storage to deliver a fast, dependable experience. (Fictional policy for a portfolio concept project.)",
  lastUpdated: "May 1, 2026",
  sections: [
    {
      id: "what-cookies-are",
      heading: "1. What cookies and browser storage are",
      paragraphs: [
        "Cookies are small text files stored by your browser when you visit a website. Local storage works similarly, allowing sites to save simple interface choices directly on your device without sending them on every network request.",
      ],
    },
    {
      id: "categories-we-use",
      heading: "2. Categories we use",
      paragraphs: [
        "Essential storage: used for core site functionality such as remembering when you dismiss the top announcement bar so it does not reappear during your visit.",
        "Performance and reliability: helps ensure pages load quickly and interactive components such as the pricing toggle and invoice demo remain responsive across devices. Quillpay does not run third-party advertising trackers or cross-site behavioral cookies.",
      ],
    },
    {
      id: "interactive-demos",
      heading: "3. Interactive demos",
      paragraphs: [
        "Inputs typed into our interactive invoice demo and ROI calculator stay strictly inside your browser's temporary memory. Refreshing the page clears those demo values, and nothing is written to our servers.",
      ],
    },
    {
      id: "how-to-manage",
      heading: "4. How to manage cookies",
      paragraphs: [
        "Most modern browsers let you view, delete, or block cookies and local storage from their privacy or site-settings menu. Blocking essential storage may reset preferences such as a dismissed announcement banner, but all pages and interactive demos will continue to work normally.",
      ],
    },
    {
      id: "updates-and-contact",
      heading: "5. Updates and contact",
      paragraphs: [
        "If we introduce new features that rely on additional cookies, we will update this notice and change the date above. Questions can be sent to hello@quillpay.example.",
      ],
    },
  ],
};
