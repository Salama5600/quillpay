"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { CheckList } from "@/components/ui/check-list";
import { SignupForm } from "@/components/forms/signup-form";
import { site } from "@/data/site";

export type SignupDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  source: string;
};

export function SignupDialog({
  open,
  onOpenChange,
  source,
}: SignupDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-xs" />
        <Dialog.Content className="border-line fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[440px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border bg-white p-5 shadow-[0_24px_60px_rgba(18,18,43,0.22)] focus:outline-none sm:p-6 md:p-8">
          <Dialog.Close
            aria-label="Close sign-up dialog"
            className="text-muted hover:bg-surface hover:text-ink focus-visible:ring-brand absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Dialog.Close>

          <p className="text-mint-dark mb-2 pr-8 text-xs font-semibold tracking-[0.08em] uppercase">
            Free 14-day trial
          </p>
          <Dialog.Title className="font-heading text-ink pr-6 text-xl font-bold tracking-tight sm:text-2xl">
            Start sending invoices in 60 seconds
          </Dialog.Title>
          <Dialog.Description className="text-muted mt-2 text-sm leading-6">
            Enter your email to try every Pro feature free. Nothing is charged
            and no credit card is needed.
          </Dialog.Description>

          <div className="mt-6">
            <SignupForm source={source} variant="light" layout="stacked" />
          </div>

          <div className="border-line mt-5 border-t pt-4">
            <CheckList
              items={[...site.trialMicrocopy]}
              size="sm"
              orientation="horizontal"
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
