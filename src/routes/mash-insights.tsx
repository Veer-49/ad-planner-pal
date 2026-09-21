import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { UpcomingToolExperience } from "@/components/site/UpcomingToolExperience";

export const Route = createFileRoute("/mash-insights")({
  head: () => ({
    meta: [
      { title: "MASH Insights — SmartAds Tools" },
      { name: "description", content: "Turn market and audience data into actionable media and campaign insights." },
      { property: "og:title", content: "MASH Insights — SmartAds Tools" },
      { property: "og:description", content: "Turn market and audience data into actionable media and campaign insights." },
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
      <main className="flex-1"><UpcomingToolExperience kind="insights" /></main>
      <Footer />
    </div>
  );
}
