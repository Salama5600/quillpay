import type { ProblemItem } from "@/types/feature";

export const problemsData = {
  overline: "The problem",
  title: "Invoicing shouldn't feel like a second job",
  subtitle:
    "Between spreadsheets, bank details and awkward follow-up emails, getting paid takes more effort than the work itself.",
  items: [
    {
      id: "slow",
      label: "Slow",
      title: "Hours lost every month.",
      description:
        "Building invoices by hand in documents and spreadsheets eats the evenings that should be yours.",
    },
    {
      id: "awkward",
      label: "Awkward",
      title: "Chasing money feels uncomfortable.",
      description:
        "Every reminder email risks the relationship you worked hard to build.",
    },
    {
      id: "messy",
      label: "Messy",
      title: "Records scattered everywhere.",
      description:
        "Bank transfers, emails and spreadsheets make it hard to know who owes what, especially at tax time.",
    },
  ] satisfies ProblemItem[],
};
