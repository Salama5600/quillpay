import { Hero } from "@/components/sections/home/hero";
import { SocialStrip } from "@/components/sections/home/social-strip";
import { Problem } from "@/components/sections/home/problem";
import { HowItWorks } from "@/components/sections/home/how-it-works";
import { Features } from "@/components/sections/home/features";
import { InvoiceDemo } from "@/components/sections/home/invoice-demo";
import { StatsBand } from "@/components/sections/home/stats-band";
import { Testimonials } from "@/components/sections/home/testimonials";
import { RoiCalculator } from "@/components/sections/home/roi-calculator";
import { SecurityIntegrations } from "@/components/sections/home/security-integrations";
import { PricingSection } from "@/components/sections/home/pricing-section";
import { Faq } from "@/components/sections/home/faq";
import { FinalCta } from "@/components/sections/home/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/data/faqs";
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildSoftwareApplicationSchema,
} from "@/lib/schema";

export function HomePage() {
  const origin =
    typeof window !== "undefined" ? window.location.origin : undefined;

  return (
    <>
      <JsonLd
        id="home"
        data={[
          buildOrganizationSchema(origin),
          buildSoftwareApplicationSchema(origin),
          buildFaqSchema(faqs),
        ]}
      />
      <Hero />
      <SocialStrip />
      <Problem />
      <HowItWorks />
      <Features />
      <InvoiceDemo />
      <StatsBand />
      <Testimonials />
      <RoiCalculator />
      <SecurityIntegrations />
      <PricingSection />
      <Faq />
      <FinalCta />
    </>
  );
}
