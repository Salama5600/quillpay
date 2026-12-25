export type StatItem = {
  id: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export const statsData: StatItem[] = [
  {
    id: "freelancers",
    value: 18000,
    suffix: "+",
    label: "freelancers using Quillpay",
  },
  {
    id: "volume",
    value: 240,
    prefix: "$",
    suffix: "M+",
    label: "in invoices sent",
  },
  {
    id: "faster",
    value: 9,
    suffix: " days",
    label: "faster payment on average",
  },
  {
    id: "rating",
    value: 4.8,
    decimals: 1,
    suffix: "/5",
    label: "average rating from 1,200+ reviews",
  },
];
