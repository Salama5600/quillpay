import type { StepItem } from "@/types/feature";

export const stepsData = {
  overline: "How it works",
  title: "From invoice to paid in three simple steps",
  ctaLabel: "Start your free trial",
  items: [
    {
      number: 1,
      id: "create",
      title: "Create your invoice",
      description:
        "Pick a template, add your client and line items. Your logo and colors are applied automatically.",
    },
    {
      number: 2,
      id: "send",
      title: "Send it in one click",
      description:
        "Email the invoice or share a secure link. Your client can pay right from it.",
    },
    {
      number: 3,
      id: "paid",
      title: "Get paid and relax",
      description:
        "Quillpay tracks payment status and sends polite reminders until the invoice is paid.",
    },
  ] satisfies StepItem[],
  snippets: {
    templates: ["Clean Studio", "Minimal Mono", "Bold Color"],
    selectedTemplate: "Clean Studio",
    sendRecipient: "billing@harborandpine.example",
    shareLink: "quillpay.example/pay/inv-1042",
    timeline: [
      { label: "Sent", detail: "May 1" },
      { label: "Viewed", detail: "May 2" },
      { label: "Reminder", detail: "May 11" },
      { label: "Paid", detail: "May 14" },
    ],
  },
};
