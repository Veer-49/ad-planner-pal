import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { NewspaperPlanner } from "@/components/site/NewspaperPlanner";

export const Route = createFileRoute("/newspaper-planner")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
        <NewspaperPlanner />
      </main>
      <Footer />
    </div>
  );
}
