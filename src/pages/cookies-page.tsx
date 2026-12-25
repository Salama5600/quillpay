import { LegalLayout } from "@/components/legal/legal-layout";
import { cookieNotice } from "@/data/legal/cookies";

export function CookiesPage() {
  return <LegalLayout document={cookieNotice} />;
}
