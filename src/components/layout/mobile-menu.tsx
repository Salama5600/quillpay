"use client";

import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { useSignup } from "@/components/forms/signup-provider";
import { navLinks } from "@/data/navigation";
import { useRouter } from "@/lib/router";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pendingHrefRef = useRef<string | null>(null);
  const pendingSignupRef = useRef(false);
  const { navigate } = useRouter();
  const { openSignup } = useSignup();

  const handleLinkClick = (href: string) => {
    pendingHrefRef.current = href;
    pendingSignupRef.current = false;
    setOpen(false);
  };

  const handleStartTrial = () => {
    pendingHrefRef.current = null;
    pendingSignupRef.current = true;
    setOpen(false);
  };

  const handleCloseAutoFocus = (event: Event) => {
    const href = pendingHrefRef.current;
    const shouldOpenSignup = pendingSignupRef.current;
    if (!href && !shouldOpenSignup) return;

    event.preventDefault();
    pendingHrefRef.current = null;
    pendingSignupRef.current = false;

    window.setTimeout(() => {
      if (href) {
        navigate(href);
      } else if (shouldOpenSignup) {
        openSignup("mobile-menu");
      }
    }, 20);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open navigation menu"
          className="text-ink hover:bg-surface focus-visible:ring-brand inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:ring-2 focus-visible:outline-none md:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-xs md:hidden" />
        <Dialog.Content
          onCloseAutoFocus={handleCloseAutoFocus}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] focus:outline-none sm:p-6 md:hidden"
        >
          <div className="flex items-center justify-between">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                handleLinkClick("/");
              }}
              aria-label="Quillpay home"
              className="focus-visible:ring-brand rounded-lg focus-visible:ring-2 focus-visible:outline-none"
            >
              <Logo />
            </a>
            <Dialog.Close
              aria-label="Close navigation menu"
              className="text-ink hover:bg-surface focus-visible:ring-brand inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <Dialog.Title className="sr-only">Navigation menu</Dialog.Title>
          <Dialog.Description className="sr-only">
            Browse Quillpay sections or start your free 14-day trial.
          </Dialog.Description>

          <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1 sm:mt-10 sm:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="font-heading text-ink hover:bg-surface hover:text-brand focus-visible:ring-brand rounded-xl px-3 py-3.5 text-xl font-bold transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-6 pb-2">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleStartTrial}
            >
              Start Free Trial
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
