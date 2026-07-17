import { createFileRoute } from "@tanstack/react-router";
import { Trophy } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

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
        <ToolPageShell
          name="IPL Budget Estimator"
          category="Campaign"
          description={"Plan and budget your IPL cricket campaign with specialized targeting and reach estimates."}
          icon={Trophy}
        />
      </main>
      <Footer />
    </div>
  );
}
