import { plans } from "@/data/plans";
import { site } from "@/data/site";
import type { FaqItem } from "@/types/faq";

export function buildOrganizationSchema(siteUrl: string = site.domain) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    url: siteUrl,
    email: site.email.general,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1200 Lamar Blvd, Suite 210",
      addressLocality: "Austin",
      addressRegion: "TX",
      postalCode: "78703",
      addressCountry: "US",
    },
  };
}

export function buildSoftwareApplicationSchema(siteUrl: string = site.domain) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: site.description,
    url: siteUrl,
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: `${site.name} ${plan.name}`,
      price: String(plan.annualPricePerMonth),
      priceCurrency: "USD",
      description: plan.tagline,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "1200",
    },
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: { name: string; path: string }[],
  siteUrl: string = site.domain
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${siteUrl}${crumb.path}`,
    })),
  };
}
