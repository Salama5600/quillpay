"use client";

import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CheckList } from "@/components/ui/check-list";
import { SignupTrigger } from "@/components/forms/signup-trigger";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { BillingPeriod, Plan } from "@/types/plan";

export type PlanCardProps = {
  plan: Plan;
  billing: BillingPeriod;
  className?: string;
};

export function PlanCard({ plan, billing, className }: PlanCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const displayPrice =
    billing === "annual" ? plan.annualPricePerMonth : plan.monthlyPrice;
  const billingNote =
    plan.monthlyPrice === 0
      ? "Free forever"
      : billing === "annual"
        ? `billed ${formatCurrency(plan.annualTotal, { maximumFractionDigits: 0 })} yearly`
        : "billed monthly";

  return (
    <Card
      className={cn(
        "relative flex h-full flex-col justify-between p-5 sm:p-6 lg:p-8",
        plan.highlighted &&
          "border-brand border-2 pt-7 shadow-[0_18px_50px_rgba(47,46,158,0.16)] sm:pt-8 lg:-my-3 lg:py-10",
        className
      )}
    >
      {plan.badge ? (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <Badge variant="solid" className="px-4 py-1 text-xs font-bold shadow-sm">
            {plan.badge}
          </Badge>
        </div>
      ) : null}

      <div>
        <h3 className="font-heading text-ink text-[22px] leading-[30px] font-bold">
          {plan.name}
        </h3>
        <p className="text-muted mt-1 text-sm leading-6">{plan.tagline}</p>

        <div className="mt-6 flex flex-wrap items-baseline gap-1.5">
          <motion.span
            key={`${plan.id}-${billing}`}
            initial={prefersReducedMotion ? false : { opacity: 0.35, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="font-heading text-ink text-[40px] leading-[44px] font-extrabold tracking-tight tabular-nums sm:text-[48px] sm:leading-[52px]"
          >
            {formatCurrency(displayPrice, { maximumFractionDigits: 0 })}
          </motion.span>
          <span className="text-muted text-sm font-medium">per month</span>
        </div>
        <p className="text-muted mt-1 text-xs font-medium">{billingNote}</p>

        <div className="mt-6">
          <SignupTrigger
            source={`pricing-${plan.id}`}
            variant={plan.cta.variant}
            size="lg"
            className="w-full"
          >
            {plan.cta.label}
          </SignupTrigger>
        </div>

        <div className="border-line mt-6 border-t pt-6">
          <CheckList items={plan.features} size="sm" />
        </div>
      </div>
    </Card>
  );
}
