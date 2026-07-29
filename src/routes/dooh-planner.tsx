import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { DOOHPlanner } from "@/components/site/DOOHPlanner";

export const Route = createFileRoute("/dooh-planner")({
  head: () => ({
    meta: [
      { title: "DOOH Planner — SmartAds Tools" },
      { name: "description", content: "Plan & Estimate Your DOOH Campaign in Minutes. SmartAds DOOH Planner lets you target by city, venue, screen type, and more." },
      { property: "og:title", content: "DOOH Planner — SmartAds Tools" },
      { property: "og:description", content: "Plan & Estimate Your DOOH Campaign in Minutes. SmartAds DOOH Planner lets you target by city, venue, screen type, and more." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <DOOHPlanner />
        </div>
      </main>
      <Footer />
    </div>
  );
}
