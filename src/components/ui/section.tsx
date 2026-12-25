import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type SectionTone =
  | "white"
  | "surface"
  | "tint"
  | "tint-to-white"
  | "dark";

export type SectionSpacing = "default" | "compact" | "none";

const toneClasses: Record<SectionTone, string> = {
  white: "bg-white text-ink",
  surface: "bg-surface text-ink",
  tint: "bg-brand-tint text-ink",
  "tint-to-white": "bg-gradient-to-b from-brand-tint to-white text-ink",
  dark: "bg-gradient-to-br from-brand-dark to-brand text-white",
};

const spacingClasses: Record<SectionSpacing, string> = {
  default: "py-16 md:py-24",
  compact: "py-10 md:py-14",
  none: "",
};

export type SectionProps = HTMLAttributes<HTMLElement> & {
  tone?: SectionTone;
  spacing?: SectionSpacing;
};

export function Section({
  tone = "white",
  spacing = "default",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "scroll-mt-[72px]",
        toneClasses[tone],
        spacingClasses[spacing],
        className
      )}
      {...props}
    />
  );
}
