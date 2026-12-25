import { Container } from "@/components/ui/container";
import { CountUp } from "@/components/ui/count-up";
import { Section } from "@/components/ui/section";
import { statsData } from "@/data/stats";
import { cn } from "@/lib/utils";

export function StatsBand() {
  return (
    <Section tone="dark" spacing="compact" aria-label="Quillpay results">
      <Container>
        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:gap-y-0">
          {statsData.map((stat, idx) => (
            <div
              key={stat.id}
              className={cn(
                "px-2 text-center sm:px-4 lg:px-6",
                idx > 0 && "md:border-l md:border-white/15"
              )}
            >
              <p className="font-heading text-[28px] leading-[34px] font-extrabold tracking-tight text-white sm:text-[34px] sm:leading-[40px] md:text-[38px] md:leading-[46px] lg:text-[48px] lg:leading-[56px]">
                <CountUp
                  value={stat.value}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-2 text-xs leading-5 text-[#C9CBF5] sm:text-[14px] md:text-[15px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
