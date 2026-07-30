import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { IPLPlanner } from "@/components/site/IPLPlanner";

export const Route = createFileRoute("/ipl-budget-estimator")({
  head: () => ({
    meta: [
      { title: "IPL Budget Estimator — SmartAds Tools" },
      { name: "description", content: "Plan and budget your IPL cricket campaign with specialized targeting and reach estimates." },
      { property: "og:title", content: "IPL Budget Estimator — SmartAds Tools" },
      { property: "og:description", content: "Plan and budget your IPL cricket campaign with specialized targeting and reach estimates." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <IPLPlanner />
        </div>
      </main>
      <Footer />
    </div>
  );
}
