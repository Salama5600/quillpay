import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialsSlider } from "@/components/sections/home/testimonials-slider";
import { testimonialsData } from "@/data/testimonials";

export function Testimonials() {
  return (
    <Section tone="surface" aria-labelledby="testimonials-heading">
      <Container>
        <Reveal>
          <SectionHeading
            overline={testimonialsData.overline}
            title={testimonialsData.title}
            titleId="testimonials-heading"
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <TestimonialsSlider items={testimonialsData.items} />
        </Reveal>
      </Container>
    </Section>
  );
}
