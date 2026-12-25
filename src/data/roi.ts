export const roiData = {
  overline: "Your savings",
  title: "How much time and money could you save?",
  subtitle: "Adjust the sliders to match your business.",
  footnote: "Estimates based on average Quillpay customer results.",
  ctaLabel: "Start Free Trial",
  sliders: {
    invoices: {
      id: "roi-invoices",
      label: "Invoices per month",
      min: 1,
      max: 50,
      step: 1,
      defaultValue: 12,
    },
    averageValue: {
      id: "roi-average-value",
      label: "Average invoice value",
      min: 100,
      max: 10000,
      step: 50,
      defaultValue: 1500,
    },
    minutesToday: {
      id: "roi-minutes",
      label: "Minutes you spend per invoice today",
      min: 10,
      max: 90,
      step: 5,
      defaultValue: 45,
    },
  },
  results: {
    hoursMonthLabel: "Hours saved per month",
    hoursYearLabel: "Hours saved per year",
    cashPrefix: "Cash arriving about 9 days sooner on",
    cashSuffix: "per month",
  },
} as const;
