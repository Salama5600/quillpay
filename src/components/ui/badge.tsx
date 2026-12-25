import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
  {
    variants: {
      variant: {
        tint: "bg-brand-tint text-brand",
        mint: "bg-mint-tint text-mint-dark",
        solid: "bg-brand text-white",
        outline: "border border-brand bg-white text-brand",
        surface: "border border-line bg-surface text-muted",
        amber: "bg-[#FEF3DC] text-[#9A5B00]",
        danger: "bg-[#FDE8E9] text-[#A6242A]",
      },
    },
    defaultVariants: {
      variant: "tint",
    },
  }
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
