import { createFileRoute } from "@tanstack/react-router";
import { MonitorPlay } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

export const Route = createFileRoute("/tv-planner")({
  head: () => ({
    meta: [
      { title: "TV Advertising Tool — SmartAds Tools" },
      { name: "description", content: "Master Indian TV advertising formats with interactive visualizer and comprehensive format guide." },
      { property: "og:title", content: "TV Advertising Tool — SmartAds Tools" },
      { property: "og:description", content: "Master Indian TV advertising formats with interactive visualizer and comprehensive format guide." },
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
          name="TV Advertising Tool"
          category="TV"
          description={"Master Indian TV advertising formats with interactive visualizer and comprehensive format guide."}
          icon={MonitorPlay}
        />
      </main>
      <Footer />
    </div>
  );
}
