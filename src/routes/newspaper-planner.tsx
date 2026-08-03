import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { NewspaperPlanner } from "@/components/site/NewspaperPlanner";

export const Route = createFileRoute("/newspaper-planner")({
  head: () => ({
    meta: [
      { title: "Newspaper Planner — SmartAds Tools" },
      { name: "description", content: "Plan newspaper advertising campaigns with instant rate estimates and expert guidance." },
      { property: "og:title", content: "Newspaper Planner — SmartAds Tools" },
      { property: "og:description", content: "Plan newspaper advertising campaigns with instant rate estimates and expert guidance." },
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
          <NewspaperPlanner />
        </div>
      </main>
      <Footer />
    </div>
  );
}
