import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { UpcomingToolExperience } from "@/components/site/UpcomingToolExperience";

export const Route = createFileRoute("/influencer-planner")({
  head: () => ({
    meta: [
      { title: "Influencer Tool — SmartAds Tools" },
      { name: "description", content: "Plan your next influencer campaign with tailored creator, reach and budget recommendations." },
      { property: "og:title", content: "Influencer Tool — SmartAds Tools" },
      { property: "og:description", content: "Plan your next influencer campaign with tailored creator, reach and budget recommendations." },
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
      <main className="flex-1"><UpcomingToolExperience kind="influencer" /></main>
      <Footer />
    </div>
  );
}
