import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { IconCircle } from "@/components/ui/icon-circle";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SignupTrigger } from "@/components/forms/signup-trigger";
import {
  StepSendSnippet,
  StepTemplateSnippet,
  StepTimelineSnippet,
} from "@/components/mockups/step-snippets";
import { stepsData } from "@/data/steps";
import type { StepItem } from "@/types/feature";

function renderStepSnippet(id: StepItem["id"]) {
  switch (id) {
    case "create":
      return <StepTemplateSnippet />;
    case "send":
      return <StepSendSnippet />;
    case "paid":
      return <StepTimelineSnippet />;
  }
}

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="white" aria-labelledby="how-heading">
      <Container>
        <Reveal>
          <SectionHeading
            overline={stepsData.overline}
            title={stepsData.title}
            titleId="how-heading"
          />
        </Reveal>

        <div className="relative mt-14">
          {/* Desktop dashed connector line */}
          <div
            aria-hidden="true"
            className="border-brand/30 pointer-events-none absolute top-6 right-[16%] left-[16%] hidden border-t-2 border-dashed lg:block"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-7">
            {stepsData.items.map((step, idx) => (
              <Reveal key={step.id} delay={0.1 * idx} className="relative">
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                  <div className="relative z-10 mb-5 rounded-full bg-white p-1 lg:mx-auto">
                    <IconCircle
                      tone="solid"
                      size="lg"
                      className="font-heading text-lg font-extrabold"
                    >
                      {step.number}
                    </IconCircle>
                  </div>

                  <Card className="flex h-full w-full flex-col justify-between p-4 text-left sm:p-6">
                    <div>
                      <h3 className="font-heading text-ink text-[20px] leading-[28px] font-bold md:text-[22px] md:leading-[30px]">
                        {step.title}
                      </h3>
                      <p className="text-muted mt-2 text-base leading-[26px]">
                        {step.description}
                      </p>
                    </div>
                    <div className="mt-5">{renderStepSnippet(step.id)}</div>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex justify-center">
            <SignupTrigger source="how-it-works" variant="ghost" size="sm">
              {stepsData.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SignupTrigger>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
