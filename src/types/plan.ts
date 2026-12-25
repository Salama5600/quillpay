export type PlanId = "free" | "pro" | "business";

export type BillingPeriod = "monthly" | "annual";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPricePerMonth: number;
  annualTotal: number;
  highlighted: boolean;
  badge?: string;
  cta: {
    label: string;
    variant: "primary" | "secondary";
  };
  features: string[];
};

export type ComparisonValue = string | boolean;

export type ComparisonRow = {
  feature: string;
  free: ComparisonValue;
  pro: ComparisonValue;
  business: ComparisonValue;
};
