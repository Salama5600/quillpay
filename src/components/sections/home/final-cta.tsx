import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SignupForm } from "@/components/forms/signup-form";
import { images } from "@/data/images";
import { site } from "@/data/site";

export function FinalCta() {
  return (
    <Section
      id="final-cta"
      tone="dark"
      className="relative overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      <div
        aria-hidden="true"
        className="bg-mint/18 pointer-events-none absolute -top-24 -right-24 h-[340px] w-[340px] rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-light/30 pointer-events-none absolute -bottom-24 -left-24 h-[340px] w-[340px] rounded-full blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h2
              id="final-cta-heading"
              className="font-heading text-[26px] leading-[32px] font-extrabold tracking-tight text-white sm:text-[30px] sm:leading-[36px] md:text-[42px] md:leading-[50px]"
            >
              {site.finalCta.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[26px] text-[#C9CBF5] md:text-[18px] md:leading-[28px]">
              {site.finalCta.subtitle}
            </p>

            <div className="mt-8 max-w-lg">
              <SignupForm source="final-cta" variant="dark" layout="inline" />
            </div>

            <div className="mt-5">
              <CheckList
                items={[...site.trialMicrocopy]}
                size="sm"
                tone="dark"
                orientation="horizontal"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="hidden sm:block lg:col-span-5">
            <div className="overflow-hidden rounded-[24px] border border-white/15 bg-white/5 shadow-[0_20px_50px_rgba(18,18,43,0.3)]">
              <img
                src={images.ctaRelaxed.src}
                alt={images.ctaRelaxed.alt}
                width={images.ctaRelaxed.width}
                height={images.ctaRelaxed.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
