import { createFileRoute } from "@tanstack/react-router";
import { BarChart3 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

export const Route = createFileRoute("/mash-insights")({
  head: () => ({
    meta: [
      { title: "MASH Insights — SmartAds Tools" },
      { name: "description", content: "Comprehensive media analytics suite with advanced insights and data visualization." },
      { property: "og:title", content: "MASH Insights — SmartAds Tools" },
      { property: "og:description", content: "Comprehensive media analytics suite with advanced insights and data visualization." },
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
          name="MASH Insights"
          category="Analytics"
          description={"Comprehensive media analytics suite with advanced insights and data visualization."}
          icon={BarChart3}
        />
      </main>
      <Footer />
    </div>
  );
}
