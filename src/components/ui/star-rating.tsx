import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export type StarRatingProps = {
  rating?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
  className?: string;
};

export function StarRating({
  rating = 5,
  max = 5,
  size = "sm",
  label,
  className,
}: StarRatingProps) {
  const starSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <div
      className={cn("inline-flex items-center gap-0.5", className)}
      role="img"
      aria-label={label ?? `${rating} out of ${max} stars`}
    >
      {Array.from({ length: max }).map((_, index) => {
        const filled = index < Math.round(rating);
        return (
          <Star
            key={index}
            aria-hidden="true"
            className={cn(
              starSize,
              filled ? "fill-star text-star" : "fill-transparent text-line"
            )}
          />
        );
      })}
    </div>
  );
}
