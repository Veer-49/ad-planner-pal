import { createFileRoute } from "@tanstack/react-router";
import { Calculator } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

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
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ToolPageShell
          name="Budget Estimator"
          category="Budget"
          description={"Calculate optimal budget allocation across different media channels."}
          icon={Calculator}
        />
      </main>
      <Footer />
    </div>
  );
}
