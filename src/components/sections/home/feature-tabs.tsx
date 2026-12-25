"use client";

import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { motion, useReducedMotion } from "motion/react";
import { CheckList } from "@/components/ui/check-list";
import { FeaturePanel } from "@/components/mockups/feature-panels";
import { featuresData } from "@/data/features";
import { cn } from "@/lib/utils";
import type { FeatureTabId } from "@/types/feature";

export function FeatureTabs() {
  const [activeTab, setActiveTab] = useState<FeatureTabId>(
    featuresData.tabs[0].id
  );
  const prefersReducedMotion = useReducedMotion();

  return (
    <Tabs.Root
      value={activeTab}
      onValueChange={(value) => setActiveTab(value as FeatureTabId)}
      className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
    >
      <Tabs.List
        aria-label="Core Quillpay features"
        className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {featuresData.tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              className={cn(
                "shrink-0 cursor-pointer snap-start rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none lg:w-full lg:rounded-r-xl lg:border-l-[3px] lg:px-5 lg:py-4 lg:text-base",
                isActive
                  ? "border-brand bg-white text-brand shadow-[0_8px_24px_rgba(47,46,158,0.08)] max-lg:ring-1 max-lg:ring-brand"
                  : "text-muted hover:text-ink border-transparent bg-white/60 hover:bg-white lg:bg-transparent lg:hover:bg-white/60"
              )}
            >
              <span className="font-heading block">{tab.label}</span>
              <span className="text-muted mt-1 hidden text-sm font-normal lg:block">
                {tab.title}
              </span>
            </Tabs.Trigger>
          );
        })}
      </Tabs.List>

      <div className="lg:col-span-8">
        {featuresData.tabs.map((tab) => (
          <Tabs.Content
            key={tab.id}
            value={tab.id}
            className="focus-visible:ring-brand rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
          >
            <motion.div
              key={tab.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
              className="border-line from-brand-tint grid grid-cols-1 items-center gap-6 rounded-2xl border bg-gradient-to-br via-white to-white p-5 shadow-[0_12px_36px_rgba(47,46,158,0.08)] sm:p-6 md:grid-cols-12 md:p-8"
            >
              <div className="md:col-span-6">
                <h3 className="font-heading text-ink text-[22px] leading-[30px] font-bold">
                  {tab.title}
                </h3>
                <p className="text-muted mt-2.5 text-base leading-[26px]">
                  {tab.description}
                </p>
                <div className="mt-5">
                  <CheckList items={tab.checks} size="sm" />
                </div>
              </div>
              <div className="md:col-span-6">
                <FeaturePanel tabId={tab.id} />
              </div>
            </motion.div>
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  );
}
