import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CTVPlanner } from "@/components/site/CTVPlanner";

export const Route = createFileRoute("/ctv-planner")({
  head: () => ({
    meta: [
      { title: "CTV Planner — SmartAds Tools" },
      { name: "description", content: "Plan Your Connected TV Advertising Campaign with SmartAds. Create interactive, highly targeted CTV ad campaigns across India's 300+ million connected TV audience." },
      { property: "og:title", content: "CTV Planner — SmartAds Tools" },
      { property: "og:description", content: "Plan Your Connected TV Advertising Campaign with SmartAds. Create interactive, highly targeted CTV ad campaigns across India's 300+ million connected TV audience." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <CTVPlanner />
        </div>
      </main>
      <Footer />
    </div>
  );
}
