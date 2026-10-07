import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { IPLPlanner } from "@/components/site/IPLPlanner";

export const Route = createFileRoute("/ipl-budget-estimator")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
        <IPLPlanner />
      </main>
      <Footer />
    </div>
  );
}
