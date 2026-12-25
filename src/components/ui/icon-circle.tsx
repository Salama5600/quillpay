import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type IconCircleTone = "brand" | "mint" | "solid";
export type IconCircleSize = "sm" | "md" | "lg";

const toneClasses: Record<IconCircleTone, string> = {
  brand: "bg-brand-tint text-brand",
  mint: "bg-mint-tint text-mint-dark",
  solid: "bg-brand text-white",
};

const sizeClasses: Record<IconCircleSize, string> = {
  sm: "h-5 w-5",
  md: "h-11 w-11",
  lg: "h-12 w-12",
};

export type IconCircleProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: IconCircleTone;
  size?: IconCircleSize;
};

export function IconCircle({
  tone = "brand",
  size = "md",
  className,
  ...props
}: IconCircleProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        toneClasses[tone],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
