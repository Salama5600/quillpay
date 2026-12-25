"use client";

import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { Badge } from "@/components/ui/badge";
import { pricingCopy } from "@/data/plans";
import { cn } from "@/lib/utils";
import type { BillingPeriod } from "@/types/plan";

export type PricingToggleProps = {
  value: BillingPeriod;
  onChange: (value: BillingPeriod) => void;
  className?: string;
};

export function PricingToggle({
  value,
  onChange,
  className,
}: PricingToggleProps) {
  return (
    <div className={cn("inline-flex flex-wrap items-center justify-center gap-3", className)}>
      <ToggleGroup.Root
        type="single"
        value={value}
        onValueChange={(next) => {
          if (next === "monthly" || next === "annual") {
            onChange(next);
          }
        }}
        aria-label="Billing period"
        className="border-line inline-flex items-center rounded-full border bg-white p-1 shadow-xs"
      >
        <ToggleGroup.Item
          value="monthly"
          className={cn(
            "focus-visible:ring-brand cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none sm:px-5",
            value === "monthly"
              ? "bg-brand text-white"
              : "text-muted hover:text-ink"
          )}
        >
          Monthly
        </ToggleGroup.Item>
        <ToggleGroup.Item
          value="annual"
          className={cn(
            "focus-visible:ring-brand cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none sm:px-5",
            value === "annual"
              ? "bg-brand text-white"
              : "text-muted hover:text-ink"
          )}
        >
          Annual
        </ToggleGroup.Item>
      </ToggleGroup.Root>
      <Badge variant="mint">{pricingCopy.saveBadge}</Badge>
    </div>
  );
}
