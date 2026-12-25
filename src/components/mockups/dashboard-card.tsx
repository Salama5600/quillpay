import { cn } from "@/lib/utils";

export type DashboardMetric = {
  label: string;
  value: string;
  tone: "mint" | "brand" | "danger";
};

export type DashboardCardProps = {
  title: string;
  metrics: readonly DashboardMetric[];
  bars: readonly number[];
  className?: string;
};

const metricToneClasses: Record<DashboardMetric["tone"], string> = {
  mint: "text-mint-dark",
  brand: "text-brand",
  danger: "text-danger",
};

export function DashboardCard({
  title,
  metrics,
  bars,
  className,
}: DashboardCardProps) {
  return (
    <div
      className={cn(
        "border-line rounded-2xl border bg-white p-3.5 shadow-[0_8px_30px_rgba(47,46,158,0.08)] sm:p-4",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-muted text-[11px] font-semibold tracking-[0.06em] uppercase">
          {title}
        </p>
        <span className="bg-mint-tint text-mint-dark shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold">
          +18%
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="min-w-0">
            <p className="text-muted truncate text-[10px] font-medium">
              {metric.label}
            </p>
            <p
              className={cn(
                "font-heading mt-0.5 text-[11px] font-bold whitespace-nowrap tabular-nums sm:text-xs",
                metricToneClasses[metric.tone]
              )}
            >
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div
        className="mt-3.5 flex h-12 items-end gap-1.5"
        aria-hidden="true"
      >
        {bars.map((height, index) => (
          <div
            key={index}
            style={{ height: `${height}%` }}
            className={cn(
              "flex-1 rounded-t-sm",
              index === bars.length - 1
                ? "bg-mint"
                : index >= bars.length - 2
                  ? "bg-brand"
                  : "bg-brand-tint"
            )}
          />
        ))}
      </div>
    </div>
  );
}
