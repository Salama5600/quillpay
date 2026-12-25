"use client";

import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { PlanCard } from "@/components/pricing/plan-card";
import { PricingToggle } from "@/components/pricing/pricing-toggle";
import { feesData } from "@/data/fees";
import { plans, pricingCopy } from "@/data/plans";
import { useRouter } from "@/lib/router";
import type { BillingPeriod } from "@/types/plan";

export function PricingSection() {
  const [billing, setBilling] = useState<BillingPeriod>("annual");
  const { navigate } = useRouter();

  return (
    <Section
      id="pricing"
      tone="tint-to-white"
      aria-labelledby="pricing-heading"
    >
      <Container>
        <Reveal>
          <SectionHeading
            overline={pricingCopy.overline}
            title={pricingCopy.title}
            subtitle={pricingCopy.subtitle}
            titleId="pricing-heading"
          />
          <div className="mt-8 flex justify-center">
            <PricingToggle value={billing} onChange={setBilling} />
          </div>
        </Reveal>

        <span className="sr-only" aria-live="polite">
          Showing {billing} pricing plans
        </span>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={
                plan.highlighted ? "order-first mt-2 lg:order-none lg:mt-0" : undefined
              }
            >
              <PlanCard plan={plan} billing={billing} />
            </div>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-10 space-y-3 text-center">
            <p className="text-muted text-sm">
              {feesData.summary}{" "}
              <a
                href="/pricing"
                onClick={(event) => {
                  event.preventDefault();
                  navigate("/pricing");
                }}
                className="text-brand hover:text-brand-light focus-visible:ring-brand inline-flex items-center gap-1 rounded font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
              >
                {pricingCopy.comparisonLinkLabel}
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </p>
            <p className="text-ink flex items-start justify-center gap-2 text-sm font-medium sm:items-center">
              <ShieldCheck
                className="text-mint-dark mt-0.5 h-4 w-4 shrink-0 sm:mt-0"
                aria-hidden="true"
              />
              <span>{pricingCopy.guarantee}</span>
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
