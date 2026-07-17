import { createFileRoute } from "@tanstack/react-router";
import { Radio } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

export const Route = createFileRoute("/radio-planner")({
  head: () => ({
    meta: [
      { title: "Radio Planner — SmartAds Tools" },
      { name: "description", content: "Create comprehensive radio advertising strategies with reach and frequency analysis." },
      { property: "og:title", content: "Radio Planner — SmartAds Tools" },
      { property: "og:description", content: "Create comprehensive radio advertising strategies with reach and frequency analysis." },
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
          name="Radio Planner"
          category="Radio"
          description={"Create comprehensive radio advertising strategies with reach and frequency analysis."}
          icon={Radio}
        />
      </main>
      <Footer />
    </div>
  );
}
