import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { RadioPlanner } from "@/components/site/RadioPlanner";

export const Route = createFileRoute("/radio-planner")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Radio Planner — SmartAds Tools" },
      { name: "description", content: "Plan optimized radio campaigns in minutes, powered by AI and industry experts." },
      { property: "og:title", content: "Radio Planner — SmartAds Tools" },
      { property: "og:description", content: "Plan optimized radio campaigns in minutes, powered by AI and industry experts." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <RadioPlanner />
      </main>
      <Footer />
    </div>
  );
}
