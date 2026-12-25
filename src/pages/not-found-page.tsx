import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { useRouter } from "@/lib/router";
import { cn } from "@/lib/utils";

export function NotFoundPage() {
  const { navigate } = useRouter();

  return (
    <Section
      tone="tint-to-white"
      className="flex min-h-[calc(100vh-220px)] items-center py-20"
    >
      <Container className="flex flex-col items-center text-center">
        {/* Code-built invoice illustration with Coral "Not found" stamp */}
        <div
          aria-hidden="true"
          className="border-line relative mb-8 w-full max-w-[280px] overflow-hidden rounded-2xl border bg-white p-5 text-left shadow-[0_14px_40px_rgba(47,46,158,0.1)]"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="bg-brand h-2.5 w-16 rounded-full" />
            <span className="text-muted font-mono text-xs">INV-404</span>
          </div>
          <div className="space-y-2.5">
            <div className="bg-line/80 h-2.5 w-full rounded-full" />
            <div className="bg-line/70 h-2.5 w-4/5 rounded-full" />
            <div className="bg-line/60 h-2.5 w-2/3 rounded-full" />
          </div>
          <div className="border-line mt-5 flex items-center justify-between border-t pt-3">
            <span className="bg-line/80 h-2.5 w-14 rounded-full" />
            <span className="font-heading text-ink text-sm font-bold">$0.00</span>
          </div>
          <div className="border-danger/60 text-danger/75 pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-lg border-2 px-3 py-1 font-heading text-lg font-extrabold tracking-widest uppercase">
            Not found
          </div>
        </div>

        <h1 className="font-heading text-ink text-[28px] leading-[34px] font-extrabold tracking-tight sm:text-[34px] sm:leading-[40px] md:text-[44px] md:leading-[52px]">
          This page doesn&apos;t exist
        </h1>
        <p className="text-muted mt-3 max-w-md text-base leading-[26px]">
          The link may be broken or the page may have moved.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              navigate("/");
            }}
            className={cn(
              buttonVariants({ variant: "primary", size: "lg" }),
              "w-full sm:w-auto"
            )}
          >
            Back to Home
          </a>
          <a
            href="/pricing"
            onClick={(event) => {
              event.preventDefault();
              navigate("/pricing");
            }}
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "w-full sm:w-auto"
            )}
          >
            View Pricing
          </a>
        </div>
      </Container>
    </Section>
  );
}
