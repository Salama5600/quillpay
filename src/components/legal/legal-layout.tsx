import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LegalSection } from "@/components/legal/legal-section";
import type { LegalDocument } from "@/data/legal/privacy";
import { useRouter } from "@/lib/router";

export function LegalLayout({ document }: { document: LegalDocument }) {
  const { navigate } = useRouter();

  return (
    <div className="bg-white py-12 md:py-20">
      <Container>
        <div className="border-line border-b pb-8">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              navigate("/");
            }}
            className="text-brand hover:text-brand-light focus-visible:ring-brand inline-flex items-center gap-1.5 rounded text-sm font-semibold focus-visible:ring-2 focus-visible:outline-none"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </a>
          <h1 className="font-heading text-ink mt-5 text-[28px] leading-[34px] font-extrabold tracking-tight sm:text-[34px] sm:leading-[40px] md:text-[44px] md:leading-[52px]">
            {document.title}
          </h1>
          <p className="text-muted mt-3 max-w-[720px] text-base leading-[26px]">
            {document.subtitle}
          </p>
          <p className="text-muted mt-3 text-sm font-medium">
            Last updated: {document.lastUpdated}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
          <details className="border-line bg-surface rounded-2xl border p-4 sm:p-5 lg:hidden">
            <summary className="text-ink cursor-pointer text-xs font-bold tracking-[0.08em] uppercase focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none">
              On this page
            </summary>
            <nav aria-label="Document sections" className="mt-3">
              <ul className="space-y-2 text-sm">
                {document.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-muted hover:text-brand focus-visible:ring-brand block rounded leading-5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>

          <aside
            aria-label="Table of contents"
            className="hidden lg:col-span-4 lg:block"
          >
            <div className="border-line bg-surface sticky top-24 rounded-2xl border p-6">
              <p className="text-ink text-xs font-bold tracking-[0.08em] uppercase">
                On this page
              </p>
              <nav aria-label="Document sections" className="mt-4">
                <ul className="space-y-2.5 text-sm">
                  {document.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-muted hover:text-brand focus-visible:ring-brand block rounded leading-5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <article className="min-w-0 max-w-[720px] space-y-10 break-words lg:col-span-8">
            {document.sections.map((section) => (
              <LegalSection key={section.id} section={section} />
            ))}
          </article>
        </div>
      </Container>
    </div>
  );
}
