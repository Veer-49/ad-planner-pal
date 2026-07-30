import { createFileRoute } from "@tanstack/react-router";
import { BudgetEstimator } from "@/components/site/BudgetEstimator";

export const Route = createFileRoute("/budget-estimator")({
  head: () => ({
    meta: [
      { title: "Budget Estimator — SmartAds Tools" },
      { name: "description", content: "Calculate optimal budget allocation across different media channels." },
      { property: "og:title", content: "Budget Estimator — SmartAds Tools" },
      { property: "og:description", content: "Calculate optimal budget allocation across different media channels." },
    ],
  }),
  component: Page,
});

function Page() {
  return <BudgetEstimator />;
}
