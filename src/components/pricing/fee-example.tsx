import { CreditCard, Landmark } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { feesData } from "@/data/fees";
import { achFee, cardFee } from "@/lib/calculations";
import { formatCurrency } from "@/lib/format";

export function FeeExample() {
  const sample = feesData.exampleInvoiceAmount;
  const sampleCardFee = cardFee(sample);
  const sampleAchFee = achFee(sample);

  const cards = [
    {
      id: "card",
      icon: CreditCard,
      title: "Card payment",
      rate: feesData.cardRateLabel,
      detail: feesData.cardDetail,
      feeAmount: sampleCardFee,
      netAmount: sample - sampleCardFee,
    },
    {
      id: "ach",
      icon: Landmark,
      title: "ACH bank transfer",
      rate: feesData.achRateLabel,
      detail: feesData.achDetail,
      feeAmount: sampleAchFee,
      netAmount: sample - sampleAchFee,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {cards.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.id} className="p-5 sm:p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <IconCircle tone="brand" size="md" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </IconCircle>
                <div className="min-w-0">
                  <h3 className="font-heading text-ink text-lg font-bold">
                    {item.title}
                  </h3>
                  <p className="text-mint-dark text-sm font-semibold">
                    {item.rate}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-muted mt-3 text-sm leading-6">{item.detail}</p>

            <div className="border-line bg-surface mt-5 space-y-2 rounded-xl border p-3.5 text-sm sm:p-4">
              <div className="flex justify-between gap-2">
                <span className="text-muted">Example invoice</span>
                <span className="text-ink shrink-0 font-semibold tabular-nums">
                  {formatCurrency(sample, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted">Processing fee</span>
                <span className="text-ink shrink-0 font-semibold tabular-nums">
                  &minus;
                  {formatCurrency(item.feeAmount, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="border-line flex justify-between gap-2 border-t pt-2">
                <span className="text-ink font-bold">You keep</span>
                <span className="font-heading text-mint-dark shrink-0 text-base font-extrabold tabular-nums">
                  {formatCurrency(item.netAmount, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
