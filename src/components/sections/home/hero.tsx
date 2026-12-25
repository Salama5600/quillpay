import { ArrowDownRight } from "lucide-react";
import { AvatarStack } from "@/components/ui/avatar-stack";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { CheckList } from "@/components/ui/check-list";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { SignupTrigger } from "@/components/forms/signup-trigger";
import { HeroMockup } from "@/components/mockups/hero-mockup";
import { heroData } from "@/data/hero";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="from-surface to-brand-tint relative overflow-hidden bg-gradient-to-br py-14 md:py-20"
    >
      {/* Subtle decorative dot grid and blurred brand orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(47,46,158,0.08)_1px,transparent_1px)] [background-size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="bg-brand/18 pointer-events-none absolute -top-28 -right-24 h-[420px] w-[420px] rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-mint/14 pointer-events-none absolute -bottom-24 -left-20 h-[360px] w-[360px] rounded-full blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:min-h-[600px] lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="hero-fade-1">
              <Badge variant="tint">{heroData.badge}</Badge>
            </div>

            <h1
              id="hero-heading"
              className="hero-fade-1 font-heading text-ink mt-5 text-[32px] leading-[38px] font-extrabold tracking-tight min-[390px]:text-[36px] min-[390px]:leading-[42px] sm:text-[42px] sm:leading-[48px] md:text-[56px] md:leading-[64px]"
            >
              <span className="from-brand to-brand-light bg-gradient-to-r bg-clip-text text-transparent">
                {heroData.headlineAccent}
              </span>{" "}
              {heroData.headlineRest}
            </h1>

            <p className="hero-fade-2 text-muted mt-5 max-w-[540px] text-base leading-[26px] sm:text-[17px] sm:leading-[28px] md:text-[19px] md:leading-[30px]">
              {heroData.subtitle}
            </p>

            <div className="hero-fade-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <SignupTrigger
                source="hero"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {heroData.primaryCta}
              </SignupTrigger>
              <a
                href={heroData.secondaryHref}
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                {heroData.secondaryCta}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="hero-fade-3 mt-5">
              <CheckList
                items={[...site.trialMicrocopy]}
                size="sm"
                orientation="horizontal"
              />
            </div>

            <div className="hero-fade-4 mt-8 flex flex-wrap items-center gap-3.5">
              <AvatarStack avatars={images.heroAvatars} size="sm" />
              <div className="flex flex-col gap-0.5">
                <StarRating
                  rating={heroData.rating.score}
                  size="sm"
                  label={heroData.rating.ariaLabel}
                />
                <p className="text-muted text-xs font-medium">
                  {heroData.rating.summary}
                </p>
              </div>
            </div>
          </div>

          <div className="hero-fade-3 lg:col-span-5">
            <HeroMockup />
          </div>
        </div>
      </Container>
    </section>
  );
}
