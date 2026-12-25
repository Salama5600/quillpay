"use client";

import type { ReactNode } from "react";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { cn } from "@/lib/utils";

export function NavbarShell({ children }: { children: ReactNode }) {
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 12;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-[72px] w-full bg-white/80 backdrop-blur-md transition-[border-color,box-shadow] duration-200",
        isScrolled
          ? "border-line border-b shadow-[0_2px_12px_rgba(18,18,43,0.04)]"
          : "border-b border-transparent"
      )}
    >
      {children}
    </header>
  );
}
