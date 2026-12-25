import { cn } from "@/lib/utils";
import { site } from "@/data/site";

export type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function Logo({ tone = "dark", className }: LogoProps) {
  const isLight = tone === "light";

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className={cn(
          "inline-flex h-8 w-8 items-center justify-center rounded-lg",
          isLight ? "bg-mint text-ink" : "bg-brand text-white"
        )}
        aria-hidden="true"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.24 3.76a6 6 0 0 0-8.49 0L5 10.5V19h8.5l6.74-6.76a6 6 0 0 0 0-8.48Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m9.5 14.5 2 2 5-5"
            stroke={isLight ? "#12122b" : "#1fb58a"}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={cn(
          "font-heading text-xl font-extrabold tracking-tight",
          isLight ? "text-white" : "text-ink"
        )}
      >
        {site.name}
      </span>
    </span>
  );
}
