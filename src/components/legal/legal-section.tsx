import type { LegalSectionData } from "@/data/legal/privacy";

export function LegalSection({ section }: { section: LegalSectionData }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className="scroll-mt-24"
    >
      <h2
        id={`${section.id}-heading`}
        className="font-heading text-brand text-[22px] leading-[30px] font-bold"
      >
        {section.heading}
      </h2>
      <div className="mt-3 space-y-4">
        {section.paragraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className="text-ink text-[17px] leading-[28px]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
