"use client";

import { useEffect, useState } from "react";
import { SignupTrigger } from "@/components/forms/signup-trigger";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { useRouter } from "@/lib/router";
import { cn } from "@/lib/utils";

export function StickyMobileCta() {
  const scrollY = useScrollPosition();
  const { pathname } = useRouter();
  const [finalCtaVisible, setFinalCtaVisible] = useState(false);

  const isConversionPage = pathname === "/" || pathname === "/pricing";

  useEffect(() => {
    setFinalCtaVisible(false);
    if (!isConversionPage) return;

    const targets = [
      document.getElementById("final-cta"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const intersecting = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target);
          } else {
            intersecting.delete(entry.target);
          }
        }
        setFinalCtaVisible(intersecting.size > 0);
      },
      { threshold: 0.05 }
    );

    for (const target of targets) {
      observer.observe(target);
    }
    return () => observer.disconnect();
  }, [pathname, isConversionPage]);

  const visible = isConversionPage && scrollY > 520 && !finalCtaVisible;

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "border-line fixed right-0 bottom-0 left-0 z-30 border-t bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(18,18,43,0.08)] backdrop-blur-sm transition-transform duration-200 md:hidden",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      )}
    >
      <div className="flex items-center gap-3">
        <span className="text-muted shrink-0 text-xs font-semibold">
          14 days free
        </span>
        <SignupTrigger
          source="sticky-mobile"
          variant="primary"
          size="sm"
          className="w-full"
          tabIndex={visible ? 0 : -1}
        >
          Start Free Trial
        </SignupTrigger>
      </div>
    </div>
  );
}
