import {
  DatabaseBackup,
  KeyRound,
  Lock,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { IconCircle } from "@/components/ui/icon-circle";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { integrationsData } from "@/data/integrations";
import { securityData } from "@/data/security";
import type { SecurityItem } from "@/types/feature";

const securityIcons: Record<SecurityItem["id"], LucideIcon> = {
  encryption: Lock,
  pci: ShieldCheck,
  "two-factor": KeyRound,
  backups: DatabaseBackup,
};

export function SecurityIntegrations() {
  return (
    <Section tone="white" aria-labelledby="security-heading">
      <Container>
        <Reveal>
          <SectionHeading
            overline={securityData.overline}
            title={securityData.title}
            titleId="security-heading"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {securityData.items.map((item, idx) => {
            const Icon = securityIcons[item.id];
            return (
              <Reveal key={item.id} delay={0.06 * idx}>
                <Card className="h-full p-6">
                  <IconCircle tone="brand" size="md" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </IconCircle>
                  <h3 className="font-heading text-ink mt-4 text-lg leading-6 font-bold">
                    {item.title}
                  </h3>
                  <p className="text-muted mt-2 text-sm leading-6">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {securityData.badges.map((badge) => (
              <Badge key={badge} variant="outline" className="px-4 py-1.5 text-xs">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {badge}
              </Badge>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="border-line mt-12 border-t pt-8 text-center">
            <p className="text-muted text-sm font-medium">
              {integrationsData.caption}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {integrationsData.items.map((name) => (
                <span
                  key={name}
                  className="border-line bg-surface text-muted rounded-full border px-4 py-1.5 text-sm font-semibold"
                >
                  {name}
                </span>
              ))}
              <span className="border-line text-muted/80 rounded-full border border-dashed px-4 py-1.5 text-sm font-medium">
                {integrationsData.comingSoon}
              </span>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
