import { createFileRoute } from "@tanstack/react-router";
import { Cpu } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

export const Route = createFileRoute("/programmatic-planner")({
  head: () => ({
    meta: [
      { title: "Programmatic Planner — SmartAds Tools" },
      { name: "description", content: "Automated ad buying and optimization for digital programmatic campaigns." },
      { property: "og:title", content: "Programmatic Planner — SmartAds Tools" },
      { property: "og:description", content: "Automated ad buying and optimization for digital programmatic campaigns." },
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
          name="Programmatic Planner"
          category="Digital"
          description={"Automated ad buying and optimization for digital programmatic campaigns."}
          icon={Cpu}
        />
      </main>
      <Footer />
    </div>
  );
}
