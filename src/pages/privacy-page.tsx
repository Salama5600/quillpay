import { LegalLayout } from "@/components/legal/legal-layout";
import { privacyPolicy } from "@/data/legal/privacy";

export function PrivacyPage() {
  return <LegalLayout document={privacyPolicy} />;
}
