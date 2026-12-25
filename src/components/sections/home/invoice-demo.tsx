"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SignupTrigger } from "@/components/forms/signup-trigger";
import { InvoiceCard } from "@/components/mockups/invoice-card";
import { demoData } from "@/data/demo";
import { dueDate, type PaymentTerms } from "@/lib/calculations";
import { formatDate } from "@/lib/format";
import { demoInvoiceSchema } from "@/lib/validators";
import { cn } from "@/lib/utils";

type DemoState = {
  clientName: string;
  description: string;
  amountText: string;
  terms: PaymentTerms;
  reminders: boolean;
};

export function InvoiceDemo() {
  const [state, setState] = useState<DemoState>({
    clientName: demoData.defaults.clientName,
    description: demoData.defaults.description,
    amountText: String(demoData.defaults.amount),
    terms: demoData.defaults.terms,
    reminders: demoData.defaults.reminders,
  });

  const issuedDate = useMemo(() => new Date(), []);

  const parsedAmount = Number(state.amountText);
  const validation = demoInvoiceSchema.safeParse({
    clientName: state.clientName,
    description: state.description,
    amount: state.amountText.trim() === "" ? NaN : parsedAmount,
    terms: state.terms,
    reminders: state.reminders,
  });

  const amountError =
    !validation.success
      ? validation.error.issues.find((issue) => issue.path[0] === "amount")
          ?.message
      : undefined;

  const safeAmount =
    Number.isFinite(parsedAmount) && parsedAmount >= 1 && parsedAmount <= 1000000
      ? parsedAmount
      : demoData.defaults.amount;

  const displayClient =
    state.clientName.trim() || demoData.defaults.clientName;
  const displayDescription =
    state.description.trim() || demoData.defaults.description;
  const computedDue = dueDate(issuedDate, state.terms);

  return (
    <Section id="demo" tone="tint" aria-labelledby="demo-heading">
      <Container>
        <Reveal>
          <SectionHeading
            overline={demoData.overline}
            title={demoData.title}
            subtitle={demoData.subtitle}
            titleId="demo-heading"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border-line mt-12 rounded-2xl border bg-white p-4 shadow-[0_14px_40px_rgba(47,46,158,0.08)] sm:p-6 md:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-5 lg:col-span-6">
                <div>
                  <label
                    htmlFor="demo-client"
                    className="text-ink mb-1.5 block text-sm font-semibold"
                  >
                    {demoData.labels.clientName}
                  </label>
                  <input
                    id="demo-client"
                    type="text"
                    maxLength={80}
                    value={state.clientName}
                    onChange={(event) =>
                      setState((prev) => ({
                        ...prev,
                        clientName: event.target.value,
                      }))
                    }
                    placeholder={demoData.defaults.clientName}
                    className="border-line text-ink placeholder:text-muted/70 focus-visible:ring-brand h-12 w-full rounded-[12px] border bg-white px-4 text-base focus-visible:ring-2 focus-visible:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-description"
                    className="text-ink mb-1.5 block text-sm font-semibold"
                  >
                    {demoData.labels.description}
                  </label>
                  <input
                    id="demo-description"
                    type="text"
                    maxLength={120}
                    value={state.description}
                    onChange={(event) =>
                      setState((prev) => ({
                        ...prev,
                        description: event.target.value,
                      }))
                    }
                    placeholder={demoData.defaults.description}
                    className="border-line text-ink placeholder:text-muted/70 focus-visible:ring-brand h-12 w-full rounded-[12px] border bg-white px-4 text-base focus-visible:ring-2 focus-visible:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-amount"
                    className="text-ink mb-1.5 block text-sm font-semibold"
                  >
                    {demoData.labels.amount}
                  </label>
                  <input
                    id="demo-amount"
                    type="number"
                    inputMode="decimal"
                    min={1}
                    max={1000000}
                    value={state.amountText}
                    onChange={(event) =>
                      setState((prev) => ({
                        ...prev,
                        amountText: event.target.value,
                      }))
                    }
                    aria-invalid={Boolean(amountError)}
                    aria-describedby={
                      amountError ? "demo-amount-error" : undefined
                    }
                    className={cn(
                      "text-ink focus-visible:ring-brand h-12 w-full rounded-[12px] border bg-white px-4 text-base tabular-nums focus-visible:ring-2 focus-visible:outline-none",
                      amountError ? "border-danger" : "border-line"
                    )}
                  />
                  {amountError ? (
                    <p
                      id="demo-amount-error"
                      role="alert"
                      className="text-danger mt-1.5 text-sm font-medium"
                    >
                      {amountError}
                    </p>
                  ) : null}
                </div>

                <div>
                  <p className="text-ink mb-2 block text-sm font-semibold">
                    {demoData.labels.terms}
                  </p>
                  <div
                    role="group"
                    aria-label={demoData.labels.terms}
                    className="grid grid-cols-3 gap-2"
                  >
                    {demoData.termOptions.map((option) => {
                      const active = state.terms === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              terms: option.value,
                            }))
                          }
                          className={cn(
                            "focus-visible:ring-brand h-11 cursor-pointer rounded-[12px] border px-1 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none sm:text-sm",
                            active
                              ? "border-brand bg-brand-tint text-brand"
                              : "border-line text-muted hover:text-ink bg-white"
                          )}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-line flex items-center justify-between gap-4 rounded-xl border bg-surface px-4 py-3.5">
                  <span
                    id="demo-reminders-label"
                    className="text-ink text-sm font-semibold"
                  >
                    {demoData.labels.reminders}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={state.reminders}
                    aria-labelledby="demo-reminders-label"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        reminders: !prev.reminders,
                      }))
                    }
                    className={cn(
                      "focus-visible:ring-brand relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
                      state.reminders ? "bg-mint" : "bg-line"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform",
                        state.reminders ? "translate-x-6" : "translate-x-1"
                      )}
                    />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <InvoiceCard
                  number={demoData.defaults.invoiceNumber}
                  fromName={demoData.defaults.fromName}
                  clientName={displayClient}
                  dueDateLabel={`Due ${formatDate(computedDue)} (Net ${state.terms})`}
                  status="awaiting"
                  items={[
                    { description: displayDescription, amount: safeAmount },
                  ]}
                  reminderNote={
                    state.reminders
                      ? demoData.labels.reminderSchedule
                      : undefined
                  }
                  showPayButton
                />
              </div>
            </div>

            <div className="border-line mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row">
              <p className="text-muted text-center text-sm sm:text-left">
                {demoData.footerNote}
              </p>
              <SignupTrigger
                source="invoice-demo"
                variant="primary"
                size="sm"
                className="w-full shrink-0 sm:w-auto"
              >
                {demoData.ctaLabel}
              </SignupTrigger>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
