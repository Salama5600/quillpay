"use client";

import { useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SignupTrigger } from "@/components/forms/signup-trigger";
import { roiData } from "@/data/roi";
import {
  hoursSavedPerMonth,
  hoursSavedPerYear,
  monthlyVolume,
} from "@/lib/calculations";
import { formatCurrency, formatHours } from "@/lib/format";

type SliderRowProps = {
  id: string;
  label: string;
  valueLabel: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
};

function RoiSliderRow({
  id,
  label,
  valueLabel,
  value,
  min,
  max,
  step,
  onChange,
}: SliderRowProps) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-ink min-w-0 text-sm font-semibold">
          {label}
        </label>
        <span className="font-heading text-brand shrink-0 text-base font-extrabold whitespace-nowrap tabular-nums sm:text-lg">
          {valueLabel}
        </span>
      </div>
      <Slider.Root
        id={id}
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([next]) => {
          if (typeof next === "number") onChange(next);
        }}
        className="relative flex h-6 w-full touch-none items-center select-none"
      >
        <Slider.Track className="bg-brand/20 relative h-2 w-full grow overflow-hidden rounded-full">
          <Slider.Range className="bg-mint absolute h-full" />
        </Slider.Track>
        <Slider.Thumb
          aria-label={label}
          className="border-brand focus-visible:ring-brand block h-5 w-5 cursor-grab rounded-full border-2 bg-white shadow-md transition-transform focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-110 active:cursor-grabbing"
        />
      </Slider.Root>
      <div className="text-muted mt-1 flex justify-between text-xs tabular-nums">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export function RoiCalculator() {
  const { sliders, results } = roiData;
  const [invoices, setInvoices] = useState<number>(
    sliders.invoices.defaultValue
  );
  const [averageValue, setAverageValue] = useState<number>(
    sliders.averageValue.defaultValue
  );
  const [minutesToday, setMinutesToday] = useState<number>(
    sliders.minutesToday.defaultValue
  );

  const savedMonth = hoursSavedPerMonth(invoices, minutesToday);
  const savedYear = hoursSavedPerYear(invoices, minutesToday);
  const volume = monthlyVolume(invoices, averageValue);

  return (
    <Section tone="white" aria-labelledby="roi-heading">
      <Container>
        <Reveal>
          <SectionHeading
            overline={roiData.overline}
            title={roiData.title}
            subtitle={roiData.subtitle}
            titleId="roi-heading"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border-line mt-12 overflow-hidden rounded-2xl border bg-white shadow-[0_14px_40px_rgba(47,46,158,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="bg-brand-tint/70 space-y-7 p-5 sm:p-6 md:p-9 lg:col-span-7">
                <RoiSliderRow
                  id={sliders.invoices.id}
                  label={sliders.invoices.label}
                  valueLabel={String(invoices)}
                  value={invoices}
                  min={sliders.invoices.min}
                  max={sliders.invoices.max}
                  step={sliders.invoices.step}
                  onChange={setInvoices}
                />
                <RoiSliderRow
                  id={sliders.averageValue.id}
                  label={sliders.averageValue.label}
                  valueLabel={formatCurrency(averageValue, {
                    maximumFractionDigits: 0,
                  })}
                  value={averageValue}
                  min={sliders.averageValue.min}
                  max={sliders.averageValue.max}
                  step={sliders.averageValue.step}
                  onChange={setAverageValue}
                />
                <RoiSliderRow
                  id={sliders.minutesToday.id}
                  label={sliders.minutesToday.label}
                  valueLabel={`${minutesToday} min`}
                  value={minutesToday}
                  min={sliders.minutesToday.min}
                  max={sliders.minutesToday.max}
                  step={sliders.minutesToday.step}
                  onChange={setMinutesToday}
                />
              </div>

              <div
                aria-live="polite"
                className="bg-brand-dark flex flex-col justify-between p-5 text-white sm:p-6 md:p-9 lg:col-span-5"
              >
                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-medium text-[#C9CBF5]">
                      {results.hoursMonthLabel}
                    </p>
                    <p className="font-heading text-mint mt-1 text-[34px] leading-[40px] font-extrabold tabular-nums sm:text-[40px] sm:leading-[46px] lg:text-[44px] lg:leading-[48px]">
                      {formatHours(savedMonth)} hrs
                    </p>
                  </div>

                  <div className="border-t border-white/15 pt-5">
                    <p className="text-sm font-medium text-[#C9CBF5]">
                      {results.hoursYearLabel}
                    </p>
                    <p className="font-heading text-mint mt-1 text-[34px] leading-[40px] font-extrabold tabular-nums sm:text-[40px] sm:leading-[46px] lg:text-[44px] lg:leading-[48px]">
                      {formatHours(savedYear)} hrs
                    </p>
                  </div>

                  <div className="border-t border-white/15 pt-5">
                    <p className="text-sm leading-6 text-white/95">
                      {results.cashPrefix}{" "}
                      <strong className="text-mint font-bold tabular-nums">
                        {formatCurrency(volume, { maximumFractionDigits: 0 })}
                      </strong>{" "}
                      {results.cashSuffix}.
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <SignupTrigger
                    source="roi-calculator"
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    {roiData.ctaLabel}
                  </SignupTrigger>
                  <p className="text-center text-xs text-[#C9CBF5]">
                    {roiData.footnote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
