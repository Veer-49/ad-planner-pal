import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolPageShell } from "@/components/site/ToolPageShell";

export const Route = createFileRoute("/competition-benchmarking")({
  head: () => ({
    meta: [
      { title: "Competition Benchmarking — SmartAds Tools" },
      { name: "description", content: "Analyze competitor strategies and benchmark your advertising performance." },
      { property: "og:title", content: "Competition Benchmarking — SmartAds Tools" },
      { property: "og:description", content: "Analyze competitor strategies and benchmark your advertising performance." },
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
          name="Competition Benchmarking"
          category="Analytics"
          description={"Analyze competitor strategies and benchmark your advertising performance."}
          icon={TrendingUp}
        />
      </main>
      <Footer />
    </div>
  );
}
