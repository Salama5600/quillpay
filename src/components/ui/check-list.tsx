import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { IconCircle } from "@/components/ui/icon-circle";

export type CheckListProps = {
  items: string[];
  size?: "sm" | "md";
  tone?: "light" | "dark";
  orientation?: "vertical" | "horizontal";
  className?: string;
};

export function CheckList({
  items,
  size = "md",
  tone = "light",
  orientation = "vertical",
  className,
}: CheckListProps) {
  return (
    <ul
      className={cn(
        orientation === "horizontal"
          ? "flex flex-wrap items-center gap-x-5 gap-y-2"
          : "space-y-3",
        className
      )}
    >
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "flex items-start gap-2.5",
            size === "sm" ? "text-sm leading-5" : "text-base leading-6",
            tone === "dark" ? "text-[#C9CBF5]" : "text-muted"
          )}
        >
          <IconCircle
            tone="mint"
            size="sm"
            className="mt-0.5"
            aria-hidden="true"
          >
            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
          </IconCircle>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
