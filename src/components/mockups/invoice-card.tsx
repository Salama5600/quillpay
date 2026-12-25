import { Bell, Lock } from "lucide-react";
import { StatusChip, type InvoiceStatus } from "@/components/mockups/status-chip";
import { invoiceTotal } from "@/lib/calculations";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

export type InvoiceLineItem = {
  description: string;
  amount: number;
};

export type InvoiceCardProps = {
  number: string;
  fromName: string;
  clientName: string;
  dueDateLabel: string;
  status: InvoiceStatus;
  items: InvoiceLineItem[];
  reminderNote?: string;
  showPayButton?: boolean;
  className?: string;
};

export function InvoiceCard({
  number,
  fromName,
  clientName,
  dueDateLabel,
  status,
  items,
  reminderNote,
  showPayButton = false,
  className,
}: InvoiceCardProps) {
  const total = invoiceTotal(items);

  return (
    <div
      className={cn(
        "border-line overflow-hidden rounded-2xl border bg-white shadow-[0_14px_40px_rgba(47,46,158,0.12)]",
        className
      )}
    >
      <div className="bg-brand flex items-center justify-between gap-2 px-4 py-3 text-white sm:px-5 sm:py-3.5">
        <div className="flex items-center gap-2">
          <span
            className="bg-mint inline-block h-2.5 w-2.5 rounded-full"
            aria-hidden="true"
          />
          <span className="font-heading text-sm font-bold tracking-tight">
            {site.name}
          </span>
        </div>
        <span className="shrink-0 font-mono text-xs font-medium text-white/85">
          {number}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-muted text-[11px] font-semibold tracking-[0.06em] uppercase">
              From {fromName}
            </p>
            <p className="font-heading text-ink mt-1 text-base font-bold break-words">
              {clientName}
            </p>
            <p className="text-muted mt-0.5 text-xs">{dueDateLabel}</p>
          </div>
          <StatusChip status={status} className="shrink-0" />
        </div>

        <div className="border-line mt-4 space-y-2.5 border-t pt-4">
          {items.map((item, idx) => (
            <div
              key={`${item.description}-${idx}`}
              className="flex items-baseline justify-between gap-3 text-sm"
            >
              <span className="text-muted min-w-0 break-words">
                {item.description}
              </span>
              <span className="text-ink shrink-0 font-medium tabular-nums">
                {formatCurrency(item.amount, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          ))}
        </div>

        <div className="border-line mt-4 flex items-center justify-between border-t pt-3">
          <span className="text-muted text-xs font-semibold tracking-wide uppercase">
            Total due
          </span>
          <span className="font-heading text-ink text-xl font-extrabold tabular-nums">
            {formatCurrency(total, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        {reminderNote ? (
          <div className="bg-brand-tint/70 text-brand mt-4 flex items-start gap-2 rounded-xl px-3 py-2 text-xs leading-4">
            <Bell className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{reminderNote}</span>
          </div>
        ) : null}

        {showPayButton ? (
          <div className="mt-4">
            <div
              aria-disabled="true"
              className="bg-mint/85 text-ink flex h-11 w-full items-center justify-center gap-2 rounded-[12px] text-sm font-semibold select-none"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Pay now
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
