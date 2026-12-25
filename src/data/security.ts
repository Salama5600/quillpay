import type { SecurityItem } from "@/types/feature";

export const securityData = {
  overline: "Secure by design",
  title: "Your clients' payments and your data are safe",
  items: [
    {
      id: "encryption",
      title: "Bank-grade encryption",
      description:
        "All data is protected with 256-bit encryption in transit and at rest.",
    },
    {
      id: "pci",
      title: "PCI DSS compliant payments",
      description:
        "Handled by a compliant processor—card details are never stored on Quillpay servers.",
    },
    {
      id: "two-factor",
      title: "Two-factor authentication",
      description:
        "Protect your account with an extra layer of sign-in security.",
    },
    {
      id: "backups",
      title: "Daily backups & data export",
      description:
        "Automatic daily backups, export your data anytime, or request deletion.",
    },
  ] satisfies SecurityItem[],
  badges: ["PCI DSS", "SOC 2 Type II", "99.99% uptime"],
};
