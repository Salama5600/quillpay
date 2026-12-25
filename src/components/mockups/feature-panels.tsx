import {
  Bell,
  CalendarClock,
  Check,
  Clock,
  CreditCard,
  Landmark,
  Palette,
  Smartphone,
} from "lucide-react";
import { StatusChip } from "@/components/mockups/status-chip";
import type { FeatureTabId } from "@/types/feature";

function InvoiceBuilderPanel() {
  return (
    <div className="space-y-3" aria-hidden="true">
      <div className="border-line flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-surface px-3.5 py-2.5 sm:px-4">
        <span className="text-ink flex items-center gap-2 text-xs font-semibold">
          <Palette className="text-brand h-4 w-4 shrink-0" />
          Brand style saved
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="bg-brand h-4 w-4 rounded-full ring-2 ring-white" />
          <span className="bg-mint h-4 w-4 rounded-full ring-2 ring-white" />
          <span className="bg-ink h-4 w-4 rounded-full ring-2 ring-white" />
        </div>
      </div>

      <div className="border-line overflow-hidden rounded-xl border bg-white shadow-xs">
        <div className="bg-brand flex items-center justify-between px-4 py-2.5 text-white">
          <span className="font-heading text-xs font-bold">Studio North</span>
          <span className="font-mono text-[11px] text-white/80">INV-1088</span>
        </div>
        <div className="space-y-2.5 p-3.5 text-xs sm:p-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-muted min-w-0">Landing page design</span>
            <span className="text-ink shrink-0 font-semibold tabular-nums">$2,800</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-muted min-w-0">Icon &amp; brand kit</span>
            <span className="text-ink shrink-0 font-semibold tabular-nums">$950</span>
          </div>
          <div className="border-line flex items-center justify-between border-t pt-2.5">
            <span className="text-muted font-semibold uppercase">Total</span>
            <span className="font-heading text-ink text-base font-extrabold tabular-nums">
              $3,750.00
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function OnlinePaymentsPanel() {
  const methods = [
    { icon: CreditCard, label: "Card", note: "2 business days" },
    { icon: Landmark, label: "ACH transfer", note: "0.8% (max $5)" },
    { icon: Smartphone, label: "Apple Pay", note: "One tap" },
  ];

  return (
    <div className="space-y-3" aria-hidden="true">
      <div className="border-line rounded-xl border bg-white p-3.5 shadow-xs sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-heading text-ink text-sm font-bold">
            Pay invoice INV-1088
          </p>
          <StatusChip status="awaiting" />
        </div>
        <p className="font-heading text-ink mt-2 text-2xl font-extrabold tabular-nums">
          $3,750.00
        </p>
        <div className="mt-4 space-y-2">
          {methods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div
                key={method.label}
                className={
                  index === 0
                    ? "border-brand bg-brand-tint/40 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 rounded-xl border px-3 py-2.5 text-xs"
                    : "border-line flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 rounded-xl border bg-surface px-3 py-2.5 text-xs"
                }
              >
                <span className="text-ink flex items-center gap-2 font-semibold">
                  <Icon className="text-brand h-4 w-4 shrink-0" />
                  {method.label}
                </span>
                <span className="text-muted shrink-0">{method.note}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AutomaticRemindersPanel() {
  const rules = [
    { when: "3 days before due date", tone: "Friendly heads-up" },
    { when: "On the due date", tone: "Quick payment link" },
    { when: "2 days after due date", tone: "Polite follow-up" },
  ];

  return (
    <div className="space-y-2.5" aria-hidden="true">
      {rules.map((rule) => (
        <div
          key={rule.when}
          className="border-line flex items-center justify-between gap-3 rounded-xl border bg-white p-3.5 shadow-xs"
        >
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="bg-brand-tint text-brand inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
              <Bell className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-ink text-xs font-semibold">{rule.when}</p>
              <p className="text-muted text-[11px]">{rule.tone}</p>
            </div>
          </div>
          <span className="bg-mint-tint text-mint-dark inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
            <Check className="h-3 w-3 stroke-[2.5]" />
            On
          </span>
        </div>
      ))}
    </div>
  );
}

function RecurringTimePanel() {
  const entries = [
    { task: "Design system audit", hours: "6.5 hrs", amount: "$845" },
    { task: "API integration review", hours: "8.0 hrs", amount: "$1,040" },
  ];

  return (
    <div className="space-y-3" aria-hidden="true">
      <div className="border-line flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-white p-3.5 shadow-xs">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="bg-brand-tint text-brand inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
            <CalendarClock className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-ink text-xs font-semibold">Monthly Retainer</p>
            <p className="text-muted text-[11px]">Sends on the 1st</p>
          </div>
        </div>
        <StatusChip status="paid" className="shrink-0" />
      </div>

      <div className="border-line rounded-xl border bg-white p-3.5 shadow-xs sm:p-4">
        <p className="text-muted flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase">
          <Clock className="text-brand h-3.5 w-3.5 shrink-0" />
          Unbilled hours ready
        </p>
        <div className="mt-3 space-y-2 text-xs">
          {entries.map((entry) => (
            <div
              key={entry.task}
              className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5"
            >
              <span className="text-ink font-medium">{entry.task}</span>
              <span className="text-muted shrink-0 tabular-nums">
                {entry.hours} ·{" "}
                <strong className="text-ink">{entry.amount}</strong>
              </span>
            </div>
          ))}
        </div>
        <div className="bg-mint text-ink mt-3.5 flex h-9 items-center justify-center rounded-lg text-xs font-semibold">
          Convert 14.5 hrs to invoice
        </div>
      </div>
    </div>
  );
}

export function FeaturePanel({ tabId }: { tabId: FeatureTabId }) {
  switch (tabId) {
    case "invoice-builder":
      return <InvoiceBuilderPanel />;
    case "online-payments":
      return <OnlinePaymentsPanel />;
    case "automatic-reminders":
      return <AutomaticRemindersPanel />;
    case "recurring-time":
      return <RecurringTimePanel />;
  }
}
