import { createFileRoute } from "@tanstack/react-router";
import { Tv } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

export const Route = createFileRoute("/ctv-planner")({
  head: () => ({
    meta: [
      { title: "CTV Planner — SmartAds Tools" },
      { name: "description", content: "Plan and optimize Connected TV advertising campaigns with advanced targeting options." },
      { property: "og:title", content: "CTV Planner — SmartAds Tools" },
      { property: "og:description", content: "Plan and optimize Connected TV advertising campaigns with advanced targeting options." },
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
          name="CTV Planner"
          category="CTV"
          description={"Plan and optimize Connected TV advertising campaigns with advanced targeting options."}
          icon={Tv}
        />
      </main>
      <Footer />
    </div>
  );
}
