import { LegalLayout } from "@/components/legal/legal-layout";
import { termsOfService } from "@/data/legal/terms";

export function TermsPage() {
  return <LegalLayout document={termsOfService} />;
}
