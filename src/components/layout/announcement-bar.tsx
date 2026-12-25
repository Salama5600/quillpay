"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { site } from "@/data/site";
import { useRouter } from "@/lib/router";

const STORAGE_KEY = "quillpay_announcement_dismissed";

export function AnnouncementBar() {
  const { navigate } = useRouter();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  if (dismissed) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  };

  return (
    <div className="bg-brand-dark text-white">
      <Container className="relative flex min-h-10 items-center justify-center py-2 pr-10 text-center text-xs leading-5 sm:text-sm">
        <p className="min-w-0">
          <span className="hidden sm:inline">{site.announcement.text}</span>
          <span className="sm:hidden">{site.announcement.mobileText}</span>{" "}
          <a
            href={site.announcement.href}
            onClick={(event) => {
              event.preventDefault();
              navigate(site.announcement.href);
            }}
            className="text-mint hover:text-mint/85 focus-visible:ring-mint font-medium whitespace-nowrap underline underline-offset-4 focus-visible:ring-2 focus-visible:outline-none"
          >
            {site.announcement.ctaLabel}
          </a>
        </p>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="hover:text-mint focus-visible:ring-mint absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-white/80 transition-colors focus-visible:ring-2 focus-visible:outline-none sm:right-4"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </Container>
    </div>
  );
}
