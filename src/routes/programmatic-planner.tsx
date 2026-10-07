import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ProgrammaticPlanner } from "@/components/site/ProgrammaticPlanner";

export const Route = createFileRoute("/programmatic-planner")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Programmatic Planner — SmartAds Tools" },
      { name: "description", content: "AI-powered programmatic media planning with data-driven insights for omnichannel campaigns." },
      { property: "og:title", content: "Programmatic Planner — SmartAds Tools" },
      { property: "og:description", content: "AI-powered programmatic media planning with data-driven insights for omnichannel campaigns." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProgrammaticPlanner />
      </main>
      <Footer />
    </div>
  );
}
