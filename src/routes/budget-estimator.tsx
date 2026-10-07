import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BudgetEstimator } from "@/components/site/BudgetEstimator";

export const Route = createFileRoute("/budget-estimator")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Budget Estimator — SmartAds Tools" },
      { name: "description", content: "Calculate optimal budget allocation across different media channels." },
      { property: "og:title", content: "Budget Estimator — SmartAds Tools" },
      { property: "og:description", content: "Calculate optimal budget allocation across different media channels." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <BudgetEstimator />
      </main>
      <Footer />
    </div>
  );
}
