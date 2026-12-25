"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { IconCircle } from "@/components/ui/icon-circle";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ComparisonTable } from "@/components/pricing/comparison-table";
import { FeeExample } from "@/components/pricing/fee-example";
import { PlanCard } from "@/components/pricing/plan-card";
import { PricingToggle } from "@/components/pricing/pricing-toggle";
import { Faq } from "@/components/sections/home/faq";
import { FinalCta } from "@/components/sections/home/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { pricingFaqs } from "@/data/faqs";
import { feesData } from "@/data/fees";
import { plans, pricingCopy } from "@/data/plans";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import type { BillingPeriod } from "@/types/plan";

export function PricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>("annual");
  const origin =
    typeof window !== "undefined" ? window.location.origin : undefined;

  return (
    <>
      <JsonLd
        id="pricing"
        data={[
          buildBreadcrumbSchema(
            [
              { name: "Home", path: "/" },
              { name: "Pricing", path: "/pricing" },
            ],
            origin
          ),
          buildFaqSchema(pricingFaqs),
        ]}
      />
      <Section tone="tint-to-white" spacing="compact" className="pt-14 pb-16 md:pt-20">
        <Container>
          <SectionHeading
            as="h1"
            overline={pricingCopy.overline}
            title={pricingCopy.pageTitle}
            subtitle={pricingCopy.pageSubtitle}
            titleId="pricing-page-heading"
          />
          <div className="mt-8 flex justify-center">
            <PricingToggle value={billing} onChange={setBilling} />
          </div>

          <span className="sr-only" aria-live="polite">
            Showing {billing} pricing plans
          </span>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={
                  plan.highlighted
                    ? "order-first mt-2 lg:order-none lg:mt-0"
                    : undefined
                }
              >
                <PlanCard plan={plan} billing={billing} />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white" aria-labelledby="compare-heading">
        <Container>
          <Reveal>
            <SectionHeading
              overline="Compare plans"
              title="Every feature side by side"
              titleId="compare-heading"
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-10">
            <ComparisonTable />
          </Reveal>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="fees-heading">
        <Container>
          <Reveal>
            <SectionHeading
              overline="Transparent fees"
              title={feesData.exampleHeading}
              subtitle={feesData.exampleSubtitle}
              titleId="fees-heading"
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-10">
            <FeeExample />
          </Reveal>

          <Reveal delay={0.14} className="mt-8">
            <div className="border-line flex flex-col items-start gap-4 rounded-2xl border bg-white p-6 sm:flex-row sm:items-center md:p-7">
              <IconCircle tone="mint" size="lg" aria-hidden="true">
                <ShieldCheck className="h-6 w-6" />
              </IconCircle>
              <div>
                <h3 className="font-heading text-ink text-lg font-bold">
                  {feesData.guaranteeTitle}
                </h3>
                <p className="text-muted mt-1 text-sm leading-6">
                  {feesData.guaranteeBody}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Faq items={pricingFaqs} id="pricing-faq" />
      <FinalCta />
    </>
  );
}
