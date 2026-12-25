import { Badge } from "@/components/ui/badge";

export type InvoiceStatus = "paid" | "pending" | "awaiting" | "overdue";

const statusConfig: Record<
  InvoiceStatus,
  { label: string; variant: "mint" | "amber" | "danger" }
> = {
  paid: { label: "Paid", variant: "mint" },
  pending: { label: "Pending", variant: "amber" },
  awaiting: { label: "Awaiting payment", variant: "amber" },
  overdue: { label: "Overdue", variant: "danger" },
};

export type StatusChipProps = {
  status: InvoiceStatus;
  className?: string;
};

export function StatusChip({ status, className }: StatusChipProps) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}
