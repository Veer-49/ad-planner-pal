import { createFileRoute } from "@tanstack/react-router";
import { Monitor } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

export const Route = createFileRoute("/dooh-planner")({
  head: () => ({
    meta: [
      { title: "DOOH Planner — SmartAds Tools" },
      { name: "description", content: "Digital Out-of-Home advertising planner for maximum visibility and impact." },
      { property: "og:title", content: "DOOH Planner — SmartAds Tools" },
      { property: "og:description", content: "Digital Out-of-Home advertising planner for maximum visibility and impact." },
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
          name="DOOH Planner"
          category="DOOH"
          description={"Digital Out-of-Home advertising planner for maximum visibility and impact."}
          icon={Monitor}
        />
      </main>
      <Footer />
    </div>
  );
}
