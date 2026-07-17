import { createFileRoute } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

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
        <ToolPageShell
          name="Newspaper Planner"
          category="Print"
          description={"Plan newspaper advertising campaigns with instant rate estimates and expert guidance."}
          icon={Newspaper}
        />
      </main>
      <Footer />
    </div>
  );
}
