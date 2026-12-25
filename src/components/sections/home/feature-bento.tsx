import {
  BarChart3,
  FileCheck2,
  Globe2,
  Link2,
  Plug,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { Reveal } from "@/components/ui/reveal";
import { featuresData } from "@/data/features";
import { integrationsData } from "@/data/integrations";
import { cn } from "@/lib/utils";
import type { BentoFeatureId } from "@/types/feature";

const bentoIcons: Record<BentoFeatureId, LucideIcon> = {
  estimates: FileCheck2,
  "client-portal": Link2,
  "multi-currency": Globe2,
  reports: BarChart3,
  integrations: Plug,
};

export function FeatureBento() {
  return (
    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {featuresData.bento.map((item, idx) => {
        const Icon = bentoIcons[item.id];
        const isDark = item.tone === "dark";
        const spanClass =
          item.span === "wide"
            ? "sm:col-span-2 lg:col-span-3"
            : item.id === "integrations"
              ? "sm:col-span-2 lg:col-span-2"
              : "sm:col-span-1 lg:col-span-2";

        return (
          <Reveal key={item.id} delay={0.05 * idx} className={spanClass}>
            <Card
              interactive
              className={cn(
                "flex h-full flex-col justify-between p-5 sm:p-6",
                isDark &&
                  "from-brand-dark to-brand border-transparent bg-gradient-to-br text-white"
              )}
            >
              <div>
                <IconCircle
                  tone={isDark ? "mint" : "brand"}
                  size="md"
                  className={cn(isDark && "bg-white/15 text-mint")}
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </IconCircle>
                <h3
                  className={cn(
                    "font-heading mt-4 text-[20px] leading-[28px] font-bold md:text-[22px] md:leading-[30px]",
                    isDark ? "text-white" : "text-ink"
                  )}
                >
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-base leading-[26px]",
                    isDark ? "text-[#C9CBF5]" : "text-muted"
                  )}
                >
                  {item.description}
                </p>
              </div>

              {item.id === "integrations" ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {integrationsData.items.map((name) => (
                    <span
                      key={name}
                      className="border-line bg-surface text-muted rounded-full border px-3 py-1 text-xs font-semibold"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              ) : null}
            </Card>
          </Reveal>
        );
      })}
    </div>
  );
}
