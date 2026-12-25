import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FloatingChipProps = {
  icon: ReactNode;
  text: string;
  tone?: "mint" | "brand";
  delayed?: boolean;
  className?: string;
};

export function FloatingChip({
  icon,
  text,
  tone = "mint",
  delayed = false,
  className,
}: FloatingChipProps) {
  return (
    <div
      className={cn(
        "border-line inline-flex max-w-full items-center gap-2 rounded-xl border bg-white px-3 py-2 shadow-[0_10px_28px_rgba(18,18,43,0.1)]",
        delayed ? "hero-chip-float-delayed" : "hero-chip-float",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
          tone === "mint"
            ? "bg-mint-tint text-mint-dark"
            : "bg-brand-tint text-brand"
        )}
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="text-ink text-xs leading-tight font-semibold sm:whitespace-nowrap">
        {text}
      </span>
    </div>
  );
}
