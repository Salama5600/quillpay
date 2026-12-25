import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureBento } from "@/components/sections/home/feature-bento";
import { FeatureTabs } from "@/components/sections/home/feature-tabs";
import { featuresData } from "@/data/features";

export function Features() {
  return (
    <Section id="features" tone="surface" aria-labelledby="features-heading">
      <Container>
        <Reveal>
          <SectionHeading
            overline={featuresData.overline}
            title={featuresData.title}
            subtitle={featuresData.subtitle}
            titleId="features-heading"
          />
        </Reveal>

        <div className="mt-12">
          <FeatureTabs />
        </div>

        <FeatureBento />
      </Container>
    </Section>
  );
}
