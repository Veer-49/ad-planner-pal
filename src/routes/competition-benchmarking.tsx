import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { UpcomingToolExperience } from "@/components/site/UpcomingToolExperience";

export const Route = createFileRoute("/competition-benchmarking")({
  head: () => ({
    meta: [
      { title: "Competition Benchmarking — SmartAds Tools" },
      { name: "description", content: "Understand your competitive media landscape, market position and growth opportunities." },
      { property: "og:title", content: "Competition Benchmarking — SmartAds Tools" },
      { property: "og:description", content: "Understand your competitive media landscape, market position and growth opportunities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1"><UpcomingToolExperience kind="benchmarking" /></main>
      <Footer />
    </div>
  );
}
