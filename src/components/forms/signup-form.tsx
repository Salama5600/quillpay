"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { subscribeEmail } from "@/actions/subscribe";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import {
  isLikelyBot,
  signupEmailSchema,
  type SignupEmailInput,
} from "@/lib/validators";

export type SignupFormProps = {
  source: string;
  variant?: "light" | "dark";
  layout?: "stacked" | "inline";
  onSuccess?: () => void;
  className?: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

export function SignupForm({
  source,
  variant = "light",
  layout = "stacked",
  onSuccess,
  className,
}: SignupFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const startedAtRef = useRef<number>(Date.now());
  const inputId = `signup-email-${source}`;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SignupEmailInput>({
    resolver: zodResolver(signupEmailSchema),
    defaultValues: {
      email: "",
      source,
      company: "",
      startedAt: startedAtRef.current,
    },
  });

  const onSubmit = async (values: SignupEmailInput) => {
    setErrorMessage("");
    if (isLikelyBot(values.company, startedAtRef.current)) {
      setStatus("success");
      return;
    }

    setStatus("submitting");

    const result = await subscribeEmail({
      ...values,
      source,
      startedAt: startedAtRef.current,
    });

    if (result.ok) {
      setStatus("success");
      reset();
      onSuccess?.();
      return;
    }

    setStatus("error");
    setErrorMessage(
      result.error ||
        `Something went wrong. Please email ${site.email.support} and we'll get you started.`
    );
  };

  const isDark = variant === "dark";
  const isInline = layout === "inline";

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "flex items-start gap-3 rounded-xl border p-4",
          isDark
            ? "border-mint/40 bg-white/10 text-white"
            : "border-mint/40 bg-mint-tint text-ink",
          className
        )}
      >
        <CheckCircle2
          className={cn(
            "mt-0.5 h-5 w-5 shrink-0",
            isDark ? "text-mint" : "text-mint-dark"
          )}
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold">
            You&apos;re in! Check your inbox for next steps.
          </p>
          <p
            className={cn(
              "mt-1 text-sm",
              isDark ? "text-[#C9CBF5]" : "text-muted"
            )}
          >
            This is a front-end concept demo—no real account was created.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn("w-full", className)}
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${inputId}-company`}>Company</label>
        <input
          id={`${inputId}-company`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <label
        htmlFor={inputId}
        className={cn(
          "mb-1.5 block text-sm font-medium",
          isDark ? "text-[#C9CBF5]" : "text-ink"
        )}
      >
        Work email
      </label>

      <div
        className={cn(
          isInline ? "flex flex-col gap-3 sm:flex-row" : "flex flex-col gap-3"
        )}
      >
        <input
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@studio.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${inputId}-error` : undefined}
          className={cn(
            "h-[52px] w-full rounded-[12px] border bg-white px-4 text-base text-ink placeholder:text-muted/70 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none",
            errors.email ? "border-danger" : "border-line"
          )}
          {...register("email")}
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className={cn(isInline ? "shrink-0" : "w-full")}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Starting...
            </>
          ) : (
            "Start Free Trial"
          )}
        </Button>
      </div>

      {errors.email ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          className={cn(
            "mt-2 text-sm font-medium",
            isDark ? "text-[#FFD1D3]" : "text-danger"
          )}
        >
          {errors.email.message}
        </p>
      ) : null}

      {status === "error" && errorMessage ? (
        <p
          role="alert"
          className={cn(
            "mt-2 text-sm font-medium",
            isDark ? "text-[#FFD1D3]" : "text-danger"
          )}
        >
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
}
