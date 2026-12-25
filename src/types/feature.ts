export type FeatureTabId =
  | "invoice-builder"
  | "online-payments"
  | "automatic-reminders"
  | "recurring-time";

export type FeatureTab = {
  id: FeatureTabId;
  label: string;
  title: string;
  description: string;
  checks: string[];
};

export type BentoFeatureId =
  | "estimates"
  | "client-portal"
  | "multi-currency"
  | "reports"
  | "integrations";

export type BentoFeature = {
  id: BentoFeatureId;
  title: string;
  description: string;
  span: "wide" | "narrow";
  tone: "light" | "dark";
};

export type StepItem = {
  number: number;
  id: "create" | "send" | "paid";
  title: string;
  description: string;
};

export type ProblemItem = {
  id: "slow" | "awkward" | "messy";
  label: string;
  title: string;
  description: string;
};

export type SecurityItem = {
  id: "encryption" | "pci" | "two-factor" | "backups";
  title: string;
  description: string;
};
