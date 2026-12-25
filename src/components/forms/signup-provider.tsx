"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { SignupDialog } from "@/components/forms/signup-dialog";

type SignupContextValue = {
  openSignup: (source: string) => void;
};

const SignupContext = createContext<SignupContextValue>({
  openSignup: () => {},
});

export function SignupProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState("header");

  const openSignup = useCallback((nextSource: string) => {
    setSource(nextSource);
    setOpen(true);
  }, []);

  return (
    <SignupContext.Provider value={{ openSignup }}>
      {children}
      <SignupDialog open={open} onOpenChange={setOpen} source={source} />
    </SignupContext.Provider>
  );
}

export function useSignup() {
  return useContext(SignupContext);
}
