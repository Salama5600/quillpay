"use client";

import { Button, type ButtonProps } from "@/components/ui/button";
import { useSignup } from "@/components/forms/signup-provider";

export type SignupTriggerProps = Omit<ButtonProps, "onClick"> & {
  source: string;
};

export function SignupTrigger({
  source,
  children,
  ...props
}: SignupTriggerProps) {
  const { openSignup } = useSignup();

  return (
    <Button onClick={() => openSignup(source)} {...props}>
      {children}
    </Button>
  );
}
