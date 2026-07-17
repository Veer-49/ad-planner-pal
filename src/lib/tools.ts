import type { LucideIcon } from "lucide-react";
import {
  Tv,
  Radio,
  Newspaper,
  Monitor,
  Cpu,
  Users,
  Trophy,
  Calculator,
  BarChart3,
  TrendingUp,
  MonitorPlay,
} from "lucide-react";

export type ToolBadge = "New" | "Popular" | "Featured" | "Seasonal" | "Exclusive";

export interface Tool {
  slug: string;
  route: string;
  name: string;
  description: string;
  category: string;
  type: string;
  badges: ToolBadge[];
  icon: LucideIcon;
}

export const TOOLS: Tool[] = [
  {
    slug: "ctv-planner",
    route: "/ctv-planner",
    name: "CTV Planner",
    description:
      "Plan and optimize Connected TV advertising campaigns with advanced targeting options.",
    category: "CTV",
    type: "Planner",
    badges: ["Popular", "Featured"],
    icon: Tv,
  },
  {
    slug: "radio-planner",
    route: "/radio-planner",
    name: "Radio Planner",
    description:
      "Create comprehensive radio advertising strategies with reach and frequency analysis.",
    category: "Radio",
    type: "Planner",
    badges: ["Popular"],
    icon: Radio,
  },
  {
    slug: "influencer-planner",
    route: "/influencer-planner",
    name: "Influencer Tool",
    description:
      "Plan and budget influencer marketing campaigns with ROI projections.",
    category: "Influencer",
    type: "Planner",
    badges: ["New"],
    icon: Users,
  },
  {
    slug: "mash-insights",
    route: "/mash-insights",
    name: "MASH Insights",
    description:
      "Comprehensive media analytics suite with advanced insights and data visualization.",
    category: "Analytics",
    type: "Analytics",
    badges: ["Exclusive"],
    icon: BarChart3,
  },
  {
    slug: "competition-benchmarking",
    route: "/competition-benchmarking",
    name: "Competition Benchmarking",
    description:
      "Analyze competitor strategies and benchmark your advertising performance.",
    category: "Analytics",
    type: "Benchmarking",
    badges: ["New", "Featured"],
    icon: TrendingUp,
  },
  {
    slug: "ipl-budget-estimator",
    route: "/ipl-budget-estimator",
    name: "IPL Budget Estimator",
    description:
      "Plan and budget your IPL cricket campaign with specialized targeting and reach estimates.",
    category: "Campaign",
    type: "Estimator",
    badges: ["Seasonal", "Popular"],
    icon: Trophy,
  },
  {
    slug: "budget-estimator",
    route: "/budget-estimator",
    name: "Budget Estimator",
    description: "Calculate optimal budget allocation across different media channels.",
    category: "Budget",
    type: "Estimator",
    badges: ["Popular"],
    icon: Calculator,
  },
  {
    slug: "newspaper-planner",
    route: "/newspaper-planner",
    name: "Newspaper Planner",
    description:
      "Plan newspaper advertising campaigns with instant rate estimates and expert guidance.",
    category: "Print",
    type: "Planner",
    badges: ["New"],
    icon: Newspaper,
  },
  {
    slug: "dooh-planner",
    route: "/dooh-planner",
    name: "DOOH Planner",
    description:
      "Digital Out-of-Home advertising planner for maximum visibility and impact.",
    category: "DOOH",
    type: "Planner",
    badges: ["New"],
    icon: Monitor,
  },
  {
    slug: "programmatic-planner",
    route: "/programmatic-planner",
    name: "Programmatic Planner",
    description:
      "Automated ad buying and optimization for digital programmatic campaigns.",
    category: "Digital",
    type: "Planner",
    badges: ["New"],
    icon: Cpu,
  },
  {
    slug: "tv-planner",
    route: "/tv-planner",
    name: "TV Advertising Tool",
    description:
      "Master Indian TV advertising formats with interactive visualizer and comprehensive format guide.",
    category: "TV",
    type: "Planner",
    badges: ["New", "Featured"],
    icon: MonitorPlay,
  },
];

export const MEDIA_TYPES = Array.from(new Set(TOOLS.map((t) => t.category)));
export const TOOL_TYPES = Array.from(new Set(TOOLS.map((t) => t.type)));

export function getTool(slug: string) {
  return TOOLS.find((t) => t.slug === slug);
}
