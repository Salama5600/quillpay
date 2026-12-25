import { cn } from "@/lib/utils";

export type SectionHeadingProps = {
  overline?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  titleId?: string;
  className?: string;
};

export function SectionHeading({
  overline,
  title,
  subtitle,
  align = "center",
  tone = "light",
  as = "h2",
  titleId,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-[680px]",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      {overline ? (
        <p
          className={cn(
            "mb-3 text-xs font-semibold tracking-[0.08em] uppercase md:text-[13px]",
            isDark ? "text-mint" : "text-mint-dark"
          )}
        >
          {overline}
        </p>
      ) : null}
      <HeadingTag
        id={titleId}
        className={cn(
          "font-heading font-bold tracking-tight",
          as === "h1"
            ? "text-[32px] leading-[38px] font-extrabold sm:text-[38px] sm:leading-[44px] md:text-[56px] md:leading-[64px]"
            : "text-[26px] leading-[32px] sm:text-[30px] sm:leading-[36px] md:text-[40px] md:leading-[48px]",
          isDark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </HeadingTag>
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-base leading-[26px] md:text-[17px] md:leading-[28px]",
            isDark ? "text-[#C9CBF5]" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
