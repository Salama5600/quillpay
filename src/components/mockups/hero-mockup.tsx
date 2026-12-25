import { Bell, CheckCircle2 } from "lucide-react";
import { DashboardCard } from "@/components/mockups/dashboard-card";
import { FloatingChip } from "@/components/mockups/floating-chip";
import { InvoiceCard } from "@/components/mockups/invoice-card";
import { heroData } from "@/data/hero";

export function HeroMockup() {
  const { invoice, dashboard, chips } = heroData.mockup;

  return (
    <div className="relative mx-auto w-full max-w-[460px] pt-2 pb-4 sm:pt-4 sm:pb-6">
      <div className="relative z-0 mb-3 sm:ml-auto sm:-mb-7 sm:w-[272px] lg:w-[280px]">
        <DashboardCard
          title={dashboard.title}
          metrics={dashboard.metrics}
          bars={dashboard.bars}
          className="sm:opacity-95"
        />
      </div>

      <div className="relative z-10 sm:mr-6 xl:mr-10">
        <InvoiceCard
          number={invoice.number}
          fromName={invoice.fromName}
          clientName={invoice.clientName}
          dueDateLabel={invoice.dueDate}
          status={invoice.status}
          items={[...invoice.items]}
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2 lg:mt-0">
        <FloatingChip
          tone="mint"
          text={chips.payment}
          icon={<CheckCircle2 className="h-3.5 w-3.5" />}
          className="lg:absolute lg:bottom-1 lg:left-0 lg:z-20 xl:-left-4"
        />
        <FloatingChip
          tone="brand"
          delayed
          text={chips.reminder}
          icon={<Bell className="h-3.5 w-3.5" />}
          className="lg:absolute lg:right-0 lg:bottom-12 lg:z-20 xl:-right-3"
        />
      </div>
    </div>
  );
}
