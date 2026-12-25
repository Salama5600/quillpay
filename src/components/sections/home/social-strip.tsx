import {
  Briefcase,
  Camera,
  Code2,
  Film,
  PenTool,
  Type,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { socialStrip, type ProfessionId } from "@/data/navigation";

const professionIcons: Record<ProfessionId, LucideIcon> = {
  designers: PenTool,
  developers: Code2,
  writers: Type,
  photographers: Camera,
  consultants: Briefcase,
  "video-editors": Film,
};

export function SocialStrip() {
  return (
    <section
      aria-label="Who uses Quillpay"
      className="border-line border-y bg-white py-8"
    >
      <Container>
        <p className="text-muted text-center text-sm font-medium">
          {socialStrip.caption}
        </p>
        <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 sm:gap-x-6 lg:flex lg:flex-wrap lg:items-center lg:justify-between">
          {socialStrip.professions.map((item) => {
            const Icon = professionIcons[item.id];
            return (
              <li
                key={item.id}
                className="text-ink flex items-center justify-center gap-2 text-sm font-semibold sm:text-base lg:justify-start"
              >
                <Icon
                  className="text-brand h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
