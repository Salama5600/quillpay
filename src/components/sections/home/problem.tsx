import {
  Clock,
  FolderOpen,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { IconCircle } from "@/components/ui/icon-circle";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { images } from "@/data/images";
import { problemsData } from "@/data/problems";
import type { ProblemItem } from "@/types/feature";

const problemIcons: Record<ProblemItem["id"], LucideIcon> = {
  slow: Clock,
  awkward: MessageCircle,
  messy: FolderOpen,
};

export function Problem() {
  return (
    <Section tone="surface" aria-labelledby="problem-heading">
      <Container>
        <Reveal>
          <SectionHeading
            overline={problemsData.overline}
            title={problemsData.title}
            subtitle={problemsData.subtitle}
            titleId="problem-heading"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="border-line overflow-hidden rounded-[24px] border bg-white shadow-[0_14px_40px_rgba(47,46,158,0.1)]">
              <img
                src={images.problemDesk.src}
                alt={images.problemDesk.alt}
                width={images.problemDesk.width}
                height={images.problemDesk.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-center lg:aspect-[5/6]"
              />
            </div>
          </Reveal>

          <div className="space-y-4 lg:col-span-7">
            {problemsData.items.map((item, idx) => {
              const Icon = problemIcons[item.id];
              return (
                <Reveal key={item.id} delay={0.08 * (idx + 1)}>
                  <Card interactive className="flex items-start gap-3.5 p-4 sm:gap-4 sm:p-6">
                    <IconCircle tone="brand" size="md" aria-hidden="true">
                      <Icon className="h-5 w-5" />
                    </IconCircle>
                    <div className="min-w-0">
                      <p className="text-brand text-xs font-semibold tracking-[0.06em] uppercase">
                        {item.label}
                      </p>
                      <h3 className="font-heading text-ink mt-1 text-[20px] leading-[28px] font-bold md:text-[22px] md:leading-[30px]">
                        {item.title}
                      </h3>
                      <p className="text-muted mt-1.5 text-base leading-[26px]">
                        {item.description}
                      </p>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
