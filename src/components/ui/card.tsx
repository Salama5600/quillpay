import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
};

export function Card({
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "border-line rounded-2xl border bg-white p-6 shadow-[0_8px_30px_rgba(47,46,158,0.08)]",
        interactive &&
          "transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0",
        className
      )}
      {...props}
    />
  );
}
