import { createFileRoute } from "@tanstack/react-router";

export interface ToolMetadata {
  title: string;
  description: string;
}

export const toolMetadata: Record<string, ToolMetadata> = {
  "budget-estimator": {
    title: "Budget Estimator — SmartAds Tools",
    description: "Calculate optimal budget allocation across different media channels."
  },
  "competition-benchmarking": {
    title: "Competition Benchmarking — SmartAds Tools",
    description: "Benchmark your advertising campaigns against competitors."
  },
  "ctv-planner": {
    title: "CTV Planner — SmartAds Tools",
    description: "Plan Your Connected TV Advertising Campaign with SmartAds. Create interactive, highly targeted CTV ad campaigns across India's 300+ million connected TV audience."
  },
  "dooh-planner": {
    title: "DOOH Planner — SmartAds Tools",
    description: "Plan & Estimate Your DOOH Campaign in Minutes. SmartAds DOOH Planner lets you target by city, venue, screen type, and more."
  },
  "influencer-planner": {
    title: "Influencer Planner — SmartAds Tools",
    description: "Plan and manage your influencer marketing campaigns with SmartAds."
  },
  "ipl-budget-estimator": {
    title: "IPL Budget Estimator — SmartAds Tools",
    description: "Plan and budget your IPL cricket campaign with specialized targeting and reach estimates."
  },
  "mash-insights": {
    title: "MASH Insights — SmartAds Tools",
    description: "Get insights and analytics for your advertising campaigns."
  },
  "newspaper-planner": {
    title: "Newspaper Planner — SmartAds Tools",
    description: "Plan your newspaper advertising campaigns with SmartAds."
  },
  "programmatic-planner": {
    title: "Programmatic Planner — SmartAds Tools",
    description: "Plan your programmatic advertising campaigns with SmartAds."
  },
  "radio-planner": {
    title: "Radio Planner — SmartAds Tools",
    description: "Plan your radio advertising campaigns with SmartAds."
  },
  "tv-planner": {
    title: "TV Advertising Tool — SmartAds Tools",
    description: "Master Indian TV advertising formats with interactive visualizer and comprehensive format guide."
  }
};

export function createToolRoute(routePath: string) {
  const metadata = toolMetadata[routePath];
  
  if (!metadata) {
    throw new Error(`No metadata found for route: ${routePath}`);
  }

  return createFileRoute(`/${routePath}`)({
    head: () => ({
      meta: [
        { title: metadata.title },
        { name: "description", content: metadata.description },
        { property: "og:title", content: metadata.title },
        { property: "og:description", content: metadata.description },
      ],
    }),
  });
}
