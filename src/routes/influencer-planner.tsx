import { createFileRoute } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

export const Route = createFileRoute("/influencer-planner")({
  head: () => ({
    meta: [
      { title: "Influencer Tool — SmartAds Tools" },
      { name: "description", content: "Plan and budget influencer marketing campaigns with ROI projections." },
      { property: "og:title", content: "Influencer Tool — SmartAds Tools" },
      { property: "og:description", content: "Plan and budget influencer marketing campaigns with ROI projections." },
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
          name="Influencer Tool"
          category="Influencer"
          description={"Plan and budget influencer marketing campaigns with ROI projections."}
          icon={Users}
        />
      </main>
      <Footer />
    </div>
  );
}
