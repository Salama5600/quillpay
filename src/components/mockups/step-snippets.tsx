import { Check, Copy, Link2, Mail, Send } from "lucide-react";
import { stepsData } from "@/data/steps";
import { cn } from "@/lib/utils";

export function StepTemplateSnippet() {
  const { templates, selectedTemplate } = stepsData.snippets;

  return (
    <div className="bg-brand-tint/60 rounded-xl p-3 sm:p-4" aria-hidden="true">
      <div className="border-line rounded-xl border bg-white p-2.5 shadow-xs sm:p-3">
        <p className="text-muted text-[11px] font-semibold tracking-wide uppercase">
          Choose template
        </p>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:gap-2">
          {templates.map((template) => {
            const active = template === selectedTemplate;
            return (
              <div
                key={template}
                className={cn(
                  "min-w-0 rounded-lg border p-1.5 sm:p-2",
                  active
                    ? "border-brand bg-brand-tint/40"
                    : "border-line bg-surface"
                )}
              >
                <div
                  className={cn(
                    "mb-1.5 h-1.5 w-6 rounded-full",
                    active ? "bg-brand" : "bg-line"
                  )}
                />
                <div className="bg-line mb-1 h-1 w-full rounded-full" />
                <div className="bg-line h-1 w-2/3 rounded-full" />
                <p
                  className={cn(
                    "mt-2 truncate text-[10px] font-semibold",
                    active ? "text-brand" : "text-muted"
                  )}
                >
                  {template}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function StepSendSnippet() {
  const { sendRecipient, shareLink } = stepsData.snippets;

  return (
    <div className="bg-brand-tint/60 rounded-xl p-3 sm:p-4" aria-hidden="true">
      <div className="border-line rounded-xl border bg-white p-2.5 shadow-xs sm:p-3">
        <div className="border-line flex items-center gap-2 rounded-lg border bg-surface px-2.5 py-2 text-xs">
          <Mail className="text-brand h-3.5 w-3.5 shrink-0" />
          <span className="text-ink truncate font-medium">{sendRecipient}</span>
        </div>
        <div className="border-line mt-2 flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs">
          <span className="text-muted flex min-w-0 items-center gap-1.5">
            <Link2 className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{shareLink}</span>
          </span>
          <Copy className="text-brand h-3.5 w-3.5 shrink-0" />
        </div>
        <div className="bg-mint text-ink mt-2.5 flex h-8 items-center justify-center gap-1.5 rounded-lg text-xs font-semibold">
          <Send className="h-3 w-3" />
          Send invoice
        </div>
      </div>
    </div>
  );
}

export function StepTimelineSnippet() {
  const { timeline } = stepsData.snippets;

  return (
    <div className="bg-brand-tint/60 rounded-xl p-3 sm:p-4" aria-hidden="true">
      <div className="border-line rounded-xl border bg-white p-2.5 shadow-xs sm:p-3">
        <ul className="space-y-2.5">
          {timeline.map((item, idx) => {
            const isPaid = idx === timeline.length - 1;
            return (
              <li
                key={item.label}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                      isPaid
                        ? "bg-mint-tint text-mint-dark"
                        : "bg-brand-tint text-brand"
                    )}
                  >
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <span
                    className={cn(
                      "truncate font-semibold",
                      isPaid ? "text-mint-dark" : "text-ink"
                    )}
                  >
                    {item.label}
                  </span>
                </span>
                <span className="text-muted shrink-0 text-[11px]">
                  {item.detail}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
