export type NavLink = {
  label: string;
  href: string;
  anchor?: string;
};

export const navLinks: NavLink[] = [
  { label: "Features", href: "/#features", anchor: "features" },
  { label: "How it works", href: "/#how-it-works", anchor: "how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq", anchor: "faq" },
];

export const footerProductLinks: NavLink[] = [
  { label: "Features", href: "/#features", anchor: "features" },
  { label: "How it works", href: "/#how-it-works", anchor: "how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq", anchor: "faq" },
];

export const footerLegalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Notice", href: "/cookies" },
];

export type ProfessionId =
  | "designers"
  | "developers"
  | "writers"
  | "photographers"
  | "consultants"
  | "video-editors";

export type ProfessionItem = {
  id: ProfessionId;
  label: string;
};

export const socialStrip = {
  caption: "Trusted by 18,000+ freelancers and small studios",
  professions: [
    { id: "designers", label: "Designers" },
    { id: "developers", label: "Developers" },
    { id: "writers", label: "Writers" },
    { id: "photographers", label: "Photographers" },
    { id: "consultants", label: "Consultants" },
    { id: "video-editors", label: "Video editors" },
  ] satisfies ProfessionItem[],
};
