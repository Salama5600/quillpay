"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqCopy, faqs } from "@/data/faqs";
import { site } from "@/data/site";
import type { FaqItem } from "@/types/faq";

export type FaqProps = {
  items?: FaqItem[];
  id?: string;
};

export function Faq({ items = faqs, id = "faq" }: FaqProps) {
  return (
    <Section id={id} tone="white" aria-labelledby={`${id}-heading`}>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              overline={faqCopy.overline}
              title={faqCopy.title}
              align="left"
              titleId={`${id}-heading`}
            />
            <p className="text-muted mt-4 max-w-sm text-base leading-[26px]">
              {faqCopy.contactPrefix}{" "}
              <a
                href={`mailto:${site.email.support}`}
                className="text-brand hover:text-brand-light focus-visible:ring-brand rounded font-semibold break-words underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
              >
                {site.email.support}
              </a>{" "}
              {faqCopy.contactSuffix}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion.Root
              type="single"
              collapsible
              defaultValue={items[0]?.id}
              className="border-line divide-line divide-y border-y"
            >
              {items.map((item) => (
                <Accordion.Item key={item.id} value={item.id}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group text-ink hover:text-brand focus-visible:ring-brand flex w-full cursor-pointer items-center justify-between gap-4 rounded-md py-5 text-left text-[17px] leading-6 font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none md:text-[18px]">
                      <span>{item.question}</span>
                      <Plus
                        className="text-brand h-5 w-5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-45"
                        aria-hidden="true"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden pb-5">
                    <p className="text-muted max-w-[62ch] text-base leading-[26px]">
                      {item.answer}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
