import { Check, Minus } from "lucide-react";
import { comparisonRows } from "@/data/plans";
import { cn } from "@/lib/utils";
import type { ComparisonValue } from "@/types/plan";

function ComparisonCell({
  value,
  planName,
  feature,
}: {
  value: ComparisonValue;
  planName: string;
  feature: string;
}) {
  if (typeof value === "boolean") {
    return value ? (
      <span
        className="bg-mint-tint text-mint-dark inline-flex h-6 w-6 items-center justify-center rounded-full"
        aria-label={`${feature} included in ${planName}`}
      >
        <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
      </span>
    ) : (
      <span
        className="text-muted/60 inline-flex items-center justify-center"
        aria-label={`${feature} not included in ${planName}`}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }

  return <span className="text-ink text-sm font-medium">{value}</span>;
}

export function ComparisonTable() {
  return (
    <div>
      <p className="text-muted mb-2.5 text-center text-xs font-medium md:hidden">
        Swipe sideways to compare all plans &rarr;
      </p>
      <div className="border-line overflow-x-auto rounded-2xl border bg-white shadow-[0_10px_34px_rgba(47,46,158,0.06)]">
        <table className="w-full min-w-[540px] border-collapse text-left">
          <thead>
            <tr className="border-line sticky top-0 border-b bg-white">
              <th
                scope="col"
                className="font-heading text-ink w-[38%] px-4 py-3.5 text-sm font-bold sm:px-6 sm:py-4"
              >
                Feature
              </th>
              <th
                scope="col"
                className="font-heading text-ink px-3.5 py-3.5 text-center text-sm font-bold sm:px-6 sm:py-4"
              >
                Free
              </th>
              <th
                scope="col"
                className="font-heading bg-brand-tint text-brand px-3.5 py-3.5 text-center text-sm font-bold sm:px-6 sm:py-4"
              >
                Pro
              </th>
              <th
                scope="col"
                className="font-heading text-ink px-3.5 py-3.5 text-center text-sm font-bold sm:px-6 sm:py-4"
              >
                Business
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, idx) => (
              <tr
                key={row.feature}
                className={cn(
                  "border-line border-b last:border-b-0",
                  idx % 2 === 1 ? "bg-surface/70" : "bg-white"
                )}
              >
                <th
                  scope="row"
                  className="text-ink px-4 py-3.5 text-sm font-semibold sm:px-6 sm:py-4"
                >
                  {row.feature}
                </th>
                <td className="px-3.5 py-3.5 text-center sm:px-6 sm:py-4">
                  <ComparisonCell
                    value={row.free}
                    planName="Free"
                    feature={row.feature}
                  />
                </td>
                <td className="bg-brand-tint/55 px-3.5 py-3.5 text-center sm:px-6 sm:py-4">
                  <ComparisonCell
                    value={row.pro}
                    planName="Pro"
                    feature={row.feature}
                  />
                </td>
                <td className="px-3.5 py-3.5 text-center sm:px-6 sm:py-4">
                  <ComparisonCell
                    value={row.business}
                    planName="Business"
                    feature={row.feature}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
