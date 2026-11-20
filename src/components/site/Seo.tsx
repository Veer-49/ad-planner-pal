import { useEffect } from "react";
import { TOOLS } from "@/lib/tools";

const SITE_URL = "https://tools.smartads.in";
const SITE_NAME = "SmartAds Media Planning Tools";
const DEFAULT_DESCRIPTION =
  "Plan, price and pace ad campaigns across every major Indian media channel — TV, CTV, radio, DOOH, newspaper, programmatic, IPL, budget and more — with free planning tools by SmartAds.";
const DEFAULT_TITLE = "SmartAds - Ad Planning Tools";

const UPCOMING_TOOLS: Record<string, { title: string; description: string }> = {
  "influencer-planner": {
    title: "Influencer Planner",
    description:
      "Plan and budget influencer marketing campaigns with ROI projections, creator recommendations and location-wise opportunities across India.",
  },
  "mash-insights": {
    title: "MASH Insights",
    description:
      "Comprehensive media analytics suite with audience insights, market trends and actionable campaign recommendations for Indian advertisers.",
  },
  "competition-benchmarking": {
    title: "Competition Benchmarking",
    description:
      "Analyze competitor strategies and benchmark your advertising performance across media channels, share of voice and market positioning.",
  },
};

interface SeoProps {
  slug: string;
}

function setMeta(selector: string, create: () => HTMLMetaElement | HTMLLinkElement, apply: (el: HTMLMetaElement | HTMLLinkElement) => void) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  apply(el);
}

export function Seo({ slug }: SeoProps) {
  useEffect(() => {
    const tool = TOOLS.find((t) => t.slug === slug);
    const upcoming = UPCOMING_TOOLS[slug];

    const title = tool
      ? `${tool.name} | ${SITE_NAME}`
      : upcoming
        ? `${upcoming.title} | ${SITE_NAME}`
        : DEFAULT_TITLE;
    const description = tool?.description ?? upcoming?.description ?? DEFAULT_DESCRIPTION;
    const url = slug ? `${SITE_URL}/#${slug}` : `${SITE_URL}/`;

    document.title = title;

    setMeta('meta[name="description"]', () => {
      const el = document.createElement("meta");
      el.setAttribute("name", "description");
      return el;
    }, (el) => el.setAttribute("content", description));

    const metaProps: Array<{ attr: "property" | "name"; name: string; content: string }> = [
      { attr: "property", name: "og:title", content: title },
      { attr: "property", name: "og:description", content: description },
      { attr: "property", name: "og:type", content: "website" },
      { attr: "property", name: "og:url", content: url },
      { attr: "property", name: "og:site_name", content: SITE_NAME },
      { attr: "name", name: "twitter:card", content: "summary_large_image" },
      { attr: "name", name: "twitter:title", content: title },
      { attr: "name", name: "twitter:description", content: description },
    ];
    metaProps.forEach(({ attr, name, content }) => {
      setMeta(`meta[${attr}="${name}"]`, () => {
        const el = document.createElement("meta");
        el.setAttribute(attr, name);
        return el;
      }, (el) => el.setAttribute("content", content));
    });

    setMeta('link[rel="canonical"]', () => {
      const el = document.createElement("link");
      el.setAttribute("rel", "canonical");
      return el;
    }, (el) => el.setAttribute("href", url));
  }, [slug]);

  return null;
}
