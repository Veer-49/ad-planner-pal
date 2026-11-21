/**
 * Single source of truth for all SEO + structured-data content.
 *
 * IMPORTANT: this file (and ./schema.ts) must stay dependency-free — no imports
 * from "@/..." or from React/lucide. It is consumed by BOTH the browser
 * (components/site/Seo.tsx) and the Vite build step (vite-plugins/seo-prerender.ts)
 * that pre-renders each route's <head> + JSON-LD into static HTML.
 */

export const SITE = {
  url: "https://tools.smartads.in",
  name: "SmartAds Media Planning Tools",
  shortName: "SmartAds",
  parentUrl: "https://smartads.in",
  legalName: "SmartAds",
  logo: "https://tools.smartads.in/smartadslogo.png",
  defaultOgImage: "https://tools.smartads.in/og/home.png",
  locale: "en_IN",
  language: "en-IN",
  phone: "+91-900-400-1000",
  email: "support@smartads.in",
  address: {
    streetAddress: "B-21, Star Trade Center, Chamunda Circle, Borivali (W)",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400092",
    addressCountry: "IN",
  },
} as const;

/** Bump when tool content/rates meaningfully change. Used for dateModified + sitemap lastmod. */
export const LAST_MODIFIED = "2026-11-20";

export interface FaqItem {
  q: string;
  a: string;
}

export interface ToolSeo {
  slug: string;
  name: string;
  /** "live" = working calculator. "upcoming" = enquiry/preview page. */
  status: "live" | "upcoming";
  /** <title>. Aim for ≤ 60 characters. */
  title: string;
  /** Meta description. Aim for 120–160 characters. */
  description: string;
  keywords: string[];
  /** Must match the visible <h1> on the page. */
  h1: string;
  /** Short channel label used for breadcrumbs / schema (e.g. "Connected TV"). */
  channel: string;
  featureList: string[];
  /** Who the tool is for — feeds `audience` in schema. */
  audience: string;
  faqs: FaqItem[];
  /** Slugs of related tools (internal linking + schema `isRelatedTo`). */
  related: string[];
  /** Path under /og/ — generated 1200×630 social card. */
  ogImage: string;
  ogImageAlt: string;
}

const FREE_TOOL_FAQ = (name: string): FaqItem => ({
  q: `Is the ${name} free to use?`,
  a: `Yes. The ${name} is free to use and there is no obligation. You get an instant planning estimate, and you can optionally speak to a SmartAds media expert to refine and book the campaign.`,
});

const ESTIMATE_ACCURACY_FAQ = (what: string): FaqItem => ({
  q: `How accurate is the ${what} estimate?`,
  a: `The estimate is a planning-stage guide based on SmartAds rate cards and industry benchmarks. Final rates, availability and delivery depend on timing, inventory and negotiation with the media owner, and are confirmed by a SmartAds media planner before you book.`,
});

export const TOOL_SEO: ToolSeo[] = [
  /* ───────────────────────── LIVE TOOLS ───────────────────────── */
  {
    slug: "ctv-planner",
    name: "CTV Planner",
    status: "live",
    title: "CTV Ad Planner India – Free Campaign Estimate | SmartAds",
    description:
      "Plan a Connected TV campaign in India. Compare CTV platforms, target by city and audience, get an instant cost estimate and download your plan as a PDF.",
    keywords: [
      "CTV advertising India",
      "connected TV advertising planner",
      "CTV ad cost India",
      "OTT advertising planner",
      "smart TV advertising",
      "CTV media plan",
    ],
    h1: "Plan Your Connected TV Advertising Campaign with SmartAds",
    channel: "Connected TV",
    featureList: [
      "City-wise Connected TV campaign planning",
      "Guidance across streaming apps, smart-TV (OEM) platforms and broadband CTV",
      "Instant budget and reach estimate",
      "Downloadable PDF campaign estimate",
      "Optional review by a SmartAds media expert",
    ],
    audience: "Brand managers, marketers and agencies planning Connected TV advertising in India",
    faqs: [
      {
        q: "What is Connected TV (CTV) advertising?",
        a: "Connected TV advertising places video ads on internet-connected televisions and streaming devices — for example inside streaming apps, on smart-TV home screens and through broadband or set-top platforms — with targeting that traditional linear TV cannot offer.",
      },
      {
        q: "Which CTV inventory can I plan with this tool?",
        a: "The planner explains and covers the main CTV routes in India: entertainment and streaming apps, smart-TV (OEM) platforms and broadband-based CTV. You choose the cities and audience, and the tool builds an indicative plan around them.",
      },
      {
        q: "How much does CTV advertising cost in India?",
        a: "CTV is typically bought on a cost-per-thousand-impressions (CPM) basis, so the cost depends on the platform, targeting, cities, campaign duration and impressions required. The CTV Planner turns your inputs into an indicative budget; SmartAds confirms final pricing before booking.",
      },
      ESTIMATE_ACCURACY_FAQ("CTV"),
      FREE_TOOL_FAQ("CTV Planner"),
      {
        q: "Can I download my CTV campaign plan?",
        a: "Yes. After generating your estimate you can download it as a PDF to share with your team or client.",
      },
    ],
    related: ["tv-planner", "programmatic-planner", "budget-estimator"],
    ogImage: "ctv-planner.png",
    ogImageAlt: "SmartAds CTV Planner — Connected TV advertising estimate for India",
  },
  {
    slug: "radio-planner",
    name: "Radio Planner",
    status: "live",
    title: "Radio Ad Planner India – FM Rates & Estimate | SmartAds",
    description:
      "Plan FM radio advertising across 23 Indian cities. Pick stations, target an age group, and get spot rates, weekly impressions and a downloadable estimate.",
    keywords: [
      "radio advertising India",
      "FM radio ad rates",
      "radio campaign planner",
      "radio advertising cost",
      "radio spot rates by city",
      "radio media plan",
    ],
    h1: "SmartAds Radio Campaign Planner",
    channel: "Radio",
    featureList: [
      "Planning across 23 Indian cities",
      "City-wise FM station selection with station-level rates",
      "Estimated weekly impressions",
      "Age-group targeting (18–24, 25–34, 35–44, 45–54, 55+, or all ages)",
      "Downloadable PDF campaign estimate",
    ],
    audience: "Brands, marketers and agencies planning FM radio campaigns in India",
    faqs: [
      {
        q: "How much does radio advertising cost in India?",
        a: "Radio is priced per spot and varies by city, FM station, spot length, time band and campaign duration. The Radio Planner shows indicative station-wise rates for the cities you pick and totals them into a campaign budget.",
      },
      {
        q: "Which cities does the Radio Planner cover?",
        a: "It covers 23 cities, including Mumbai, Delhi, Bangalore, Chennai, Kolkata, Pune, Hyderabad, Ahmedabad, Surat, Jaipur, Lucknow, Nagpur, Indore, Bhopal and Kochi, with city-specific FM stations.",
      },
      {
        q: "Can I target a specific age group on radio?",
        a: "Yes. You can plan for all ages or target 18–24, 25–34, 35–44, 45–54 or 55+ years. Targeted plans are priced differently from all-age plans because they are more selective.",
      },
      ESTIMATE_ACCURACY_FAQ("radio"),
      FREE_TOOL_FAQ("Radio Planner"),
      {
        q: "Can I download the radio plan?",
        a: "Yes. Once your estimate is generated you can download it as a PDF.",
      },
    ],
    related: ["newspaper-planner", "budget-estimator", "dooh-planner"],
    ogImage: "radio-planner.png",
    ogImageAlt: "SmartAds Radio Planner — FM radio advertising estimate for India",
  },
  {
    slug: "newspaper-planner",
    name: "Newspaper Planner",
    status: "live",
    title: "Newspaper Ad Planner India – Instant Rate Estimate | SmartAds",
    description:
      "Plan newspaper advertising in India. Compare ad formats, get instant rate estimates for major cities and download your campaign estimate as a PDF.",
    keywords: [
      "newspaper advertising India",
      "newspaper ad rates",
      "print advertising planner",
      "newspaper ad cost calculator",
      "newspaper ad formats",
      "print media plan",
    ],
    h1: "Plan & Estimate Your Newspaper Ad Campaign Instantly",
    channel: "Newspaper",
    featureList: [
      "Newspaper ad format comparison",
      "Instant rate estimates for major Indian cities",
      "Campaign duration and budget planning",
      "Downloadable PDF campaign estimate",
      "Expert guidance from SmartAds print specialists",
    ],
    audience: "Advertisers and agencies planning newspaper and print campaigns in India",
    faqs: [
      {
        q: "How much does a newspaper ad cost in India?",
        a: "Newspaper rates depend on the publication, city, edition, ad format and size, and insertion dates. The Newspaper Planner gives you an instant, indicative estimate for the options you select so you can compare before speaking to a planner.",
      },
      {
        q: "What newspaper ad formats can I compare?",
        a: "The planner explains the common print formats so you can compare them side by side and choose the one that fits your message and budget.",
      },
      ESTIMATE_ACCURACY_FAQ("newspaper"),
      FREE_TOOL_FAQ("Newspaper Planner"),
      {
        q: "Can I download my newspaper campaign estimate?",
        a: "Yes. You can download the estimate as a PDF to share internally or with a client.",
      },
    ],
    related: ["radio-planner", "budget-estimator", "dooh-planner"],
    ogImage: "newspaper-planner.png",
    ogImageAlt: "SmartAds Newspaper Planner — newspaper ad rate estimate for India",
  },
  {
    slug: "dooh-planner",
    name: "DOOH Planner",
    status: "live",
    title: "DOOH Advertising Planner India – Screens & Cost | SmartAds",
    description:
      "Plan Digital Out-of-Home campaigns in India. Target by city, venue and screen type, get a campaign estimate in minutes and download it as a PDF.",
    keywords: [
      "DOOH advertising India",
      "digital out of home planner",
      "digital billboard advertising cost",
      "DOOH campaign estimate",
      "outdoor advertising planner",
      "digital screen advertising",
    ],
    h1: "Plan & Estimate Your DOOH Campaign in Minutes",
    channel: "Digital Out-of-Home",
    featureList: [
      "Targeting by city, venue and screen type",
      "Expert planning tips at every step",
      "Campaign estimate in minutes",
      "Downloadable PDF campaign estimate",
    ],
    audience: "Marketers and agencies planning Digital Out-of-Home (DOOH) campaigns in India",
    faqs: [
      {
        q: "What is DOOH advertising?",
        a: "Digital Out-of-Home (DOOH) advertising shows ads on digital screens in public places — such as malls, transit hubs, roadsides and office complexes — letting you reach people where they live, work and shop with flexible, scheduled creative.",
      },
      {
        q: "How do I choose the right DOOH screens?",
        a: "Start with the audience and the cities you want to reach, then narrow by venue type and screen format. The DOOH Planner walks you through each choice with SmartAds expert tips.",
      },
      {
        q: "How much does DOOH advertising cost in India?",
        a: "Cost depends on city, venue, screen type, spot frequency and campaign duration. The planner produces an indicative budget for your selections; SmartAds confirms final pricing and availability before booking.",
      },
      FREE_TOOL_FAQ("DOOH Planner"),
    ],
    related: ["radio-planner", "newspaper-planner", "budget-estimator"],
    ogImage: "dooh-planner.png",
    ogImageAlt: "SmartAds DOOH Planner — Digital Out-of-Home campaign estimate for India",
  },
  {
    slug: "programmatic-planner",
    name: "Programmatic Planner",
    status: "live",
    title: "Programmatic Ad Planner India – Plan & Estimate | SmartAds",
    description:
      "Plan programmatic campaigns across display, video, native and audio. Set audience, city and device targeting and get CPM, reach and conversion estimates.",
    keywords: [
      "programmatic advertising India",
      "programmatic media planner",
      "programmatic CPM India",
      "display and video advertising planner",
      "digital media planning tool",
      "omnichannel campaign planning",
    ],
    h1: "Programmatic Media Planning",
    channel: "Programmatic",
    featureList: [
      "Display, video, native and audio formats",
      "Audience-segment, age, gender and income targeting",
      "City targeting across 8 major metros",
      "Device targeting: desktop, mobile, tablet and Connected TV",
      "CPM, reach, CTR and conversion estimates",
    ],
    audience: "Digital marketers and agencies planning programmatic advertising in India",
    faqs: [
      {
        q: "What is programmatic advertising?",
        a: "Programmatic advertising uses automated, data-driven buying to place ads — across display, video, native and audio — in front of defined audiences in real time, usually priced on a CPM basis.",
      },
      {
        q: "Which formats and devices can I plan?",
        a: "You can plan display, video, native and audio campaigns and target desktop, mobile, tablet and Connected TV devices.",
      },
      {
        q: "What outputs does the Programmatic Planner give me?",
        a: "It estimates CPM, reach, click-through rate and conversion for your chosen audience, formats, cities and budget, so you can compare scenarios before committing spend.",
      },
      ESTIMATE_ACCURACY_FAQ("programmatic"),
      FREE_TOOL_FAQ("Programmatic Planner"),
    ],
    related: ["ctv-planner", "budget-estimator", "ipl-budget-estimator"],
    ogImage: "programmatic-planner.png",
    ogImageAlt: "SmartAds Programmatic Planner — programmatic advertising estimate for India",
  },
  {
    slug: "ipl-budget-estimator",
    name: "IPL Budget Estimator",
    status: "live",
    title: "IPL Advertising Budget Calculator | TV & OTT | SmartAds",
    description:
      "Estimate your IPL advertising budget. Plan TV, digital OTT, on-ground and team jersey branding and get a customised IPL media plan in minutes.",
    keywords: [
      "IPL advertising cost",
      "IPL advertising budget calculator",
      "IPL ad rates",
      "cricket advertising India",
      "IPL sponsorship budget",
      "IPL media plan",
    ],
    h1: "SmartAds IPL Advertising Budget Calculator",
    channel: "IPL",
    featureList: [
      "TV, digital OTT and combined match-format planning",
      "On-ground branding and team jersey branding options",
      "Customised IPL budget and media plan",
      "Downloadable PDF campaign estimate",
    ],
    audience: "Brands and agencies planning IPL cricket advertising in India",
    faqs: [
      {
        q: "How much does IPL advertising cost?",
        a: "IPL advertising cost varies widely by format — TV, digital OTT, on-ground branding or team jersey branding — plus spot length and number of matches. The IPL Budget Estimator builds an indicative budget from the options you select.",
      },
      {
        q: "Which IPL advertising options can I plan?",
        a: "You can plan TV, digital OTT, a combined TV-and-digital plan, on-ground branding and team jersey branding.",
      },
      ESTIMATE_ACCURACY_FAQ("IPL"),
      FREE_TOOL_FAQ("IPL Budget Estimator"),
      {
        q: "Can I download my IPL media plan?",
        a: "Yes. Your estimate can be downloaded as a PDF.",
      },
    ],
    related: ["tv-planner", "ctv-planner", "budget-estimator"],
    ogImage: "ipl-budget-estimator.png",
    ogImageAlt: "SmartAds IPL Budget Estimator — IPL advertising budget calculator",
  },
  {
    slug: "budget-estimator",
    name: "Budget Estimator",
    status: "live",
    title: "Advertising Budget Estimator India – Multi-Channel | SmartAds",
    description:
      "Calculate your advertising budget across digital, TV, radio, print, outdoor, cinema and airport media. Get expert recommendations and a downloadable report.",
    keywords: [
      "advertising budget calculator",
      "media budget estimator India",
      "marketing budget allocation",
      "multi-channel media plan",
      "advertising cost estimate",
      "campaign budget planner",
    ],
    h1: "SmartAds Advertising Budget Estimator",
    channel: "Multi-channel",
    featureList: [
      "Digital, TV, radio, print, outdoor, cinema and airport media",
      "Budget split by brand stage and campaign objective",
      "Expert recommendations and cost breakdowns",
      "Downloadable PDF report",
    ],
    audience: "Marketers, founders and agencies allocating advertising budgets across media channels in India",
    faqs: [
      {
        q: "How accurate are the budget estimates?",
        a: "Estimates are based on current market rates and industry benchmarks. Actual costs may vary based on specific requirements, timing and negotiations with media owners.",
      },
      {
        q: "What's the minimum budget for multi-channel campaigns?",
        a: "SmartAds recommends a minimum of ₹2–3 lakh for an effective multi-channel campaign. That allows a meaningful presence across two to three channels with enough frequency.",
      },
      {
        q: "Should I focus on awareness or performance marketing?",
        a: "It depends on your objective. New brands typically need roughly 70% awareness and 30% performance, while established brands can split 50/50 or lean more towards performance marketing.",
      },
      {
        q: "When should I increase my advertising budget?",
        a: "Consider increasing budget during peak seasons, when launching a product, when entering new markets, or when current campaigns show positive ROI with room to scale.",
      },
      {
        q: "How do I measure campaign effectiveness?",
        a: "Track metrics that match your objective: brand-lift studies for awareness, conversion rate for performance, reach and frequency for brand building, and ROAS for direct response.",
      },
    ],
    related: ["ipl-budget-estimator", "ctv-planner", "radio-planner"],
    ogImage: "budget-estimator.png",
    ogImageAlt: "SmartAds Budget Estimator — multi-channel advertising budget calculator",
  },
  {
    slug: "tv-planner",
    name: "TV Advertising Tool",
    status: "live",
    title: "TV Ad Formats in India – L-Band, Ticker & More | SmartAds",
    description:
      "Explore Indian TV ad formats — video FCT, L-Band, Aston band, scroller, logo bug, property branding and teleshopping — with an interactive visualiser.",
    keywords: [
      "TV advertising formats India",
      "L-band advertising",
      "TV ad types",
      "television advertising planner",
      "scroller ticker ads",
      "TV branding formats",
    ],
    h1: "Master Indian TV Advertising Formats",
    channel: "Television",
    featureList: [
      "Interactive visualiser for each TV ad format",
      "Video ad (FCT), L-Band, Aston band, scroller/ticker and logo bug",
      "Laptop / property branding and teleshopping formats",
      "Plain-language guide to when each format works best",
    ],
    audience: "Marketers and agencies learning and planning television advertising in India",
    faqs: [
      {
        q: "What TV advertising formats are available in India?",
        a: "Beyond the standard video commercial (FCT), Indian television offers L-Band overlays, Aston bands and strips, scrollers and tickers, logo bugs, laptop or property branding, and long-form teleshopping.",
      },
      {
        q: "What is an L-Band ad?",
        a: "An L-Band is a two-part overlay — one vertical and one horizontal band — that squeezes the programme video into a corner and uses the L-shaped space to carry brand messaging.",
      },
      {
        q: "What is a scroller or ticker ad?",
        a: "A scroller (or ticker) ad is a brand message that crawls along the bottom of the screen while a programme is on air, which makes it an unobtrusive but visible format.",
      },
      FREE_TOOL_FAQ("TV Advertising Tool"),
    ],
    related: ["ctv-planner", "ipl-budget-estimator", "budget-estimator"],
    ogImage: "tv-planner.png",
    ogImageAlt: "SmartAds TV Advertising Tool — Indian TV ad formats visualiser",
  },

  /* ─────────────────────── UPCOMING TOOLS ─────────────────────── */
  {
    slug: "influencer-planner",
    name: "Influencer Planner",
    status: "upcoming",
    title: "Influencer Marketing Planner India – Request a Plan | SmartAds",
    description:
      "Plan influencer campaigns in India. Get creator category recommendations, location-wise opportunities, budget and expected reach from SmartAds experts.",
    keywords: [
      "influencer marketing India",
      "influencer campaign planner",
      "influencer marketing budget",
      "creator marketing planning",
      "influencer campaign cost",
    ],
    h1: "Plan Your Next Influencer Campaign",
    channel: "Influencer",
    featureList: [
      "Recommended influencer categories",
      "Location-wise creator opportunities",
      "Estimated campaign investment",
      "Expected reach and engagement",
      "Suggested campaign approach",
    ],
    audience: "Brands and agencies planning influencer marketing campaigns in India",
    faqs: [
      {
        q: "Is the Influencer Planner available yet?",
        a: "The automated tool is coming soon. In the meantime the SmartAds media team can prepare a tailored influencer plan based on your audience, location, budget and campaign goals.",
      },
      {
        q: "What will I get in an influencer plan?",
        a: "You'll receive recommended influencer categories, location-wise creator opportunities, an estimated investment, expected reach and engagement, and a suggested campaign approach.",
      },
    ],
    related: ["programmatic-planner", "budget-estimator", "mash-insights"],
    ogImage: "influencer-planner.png",
    ogImageAlt: "SmartAds Influencer Planner — influencer campaign planning for India",
  },
  {
    slug: "mash-insights",
    name: "MASH Insights",
    status: "upcoming",
    title: "MASH Insights – Media Analytics for Advertisers | SmartAds",
    description:
      "Turn market data into action. MASH Insights delivers audience insights, market trends and location-level analysis for Indian advertisers. Request yours.",
    keywords: [
      "media analytics India",
      "audience insights",
      "market trends advertising",
      "advertising analytics tool",
      "campaign insights",
    ],
    h1: "Turn Your Market Data Into Actionable Insights",
    channel: "Analytics",
    featureList: [
      "Audience insights",
      "Market trends",
      "Location-level analysis",
      "Campaign opportunities",
      "Actionable recommendations",
    ],
    audience: "Marketers and agencies seeking media and audience intelligence for Indian markets",
    faqs: [
      {
        q: "What is MASH Insights?",
        a: "MASH Insights is a SmartAds media analytics offering that turns audience, market and campaign data into actionable recommendations for Indian advertisers.",
      },
      {
        q: "Is MASH Insights available now?",
        a: "It is currently being prepared. You can share your requirements and the SmartAds team will explore the insights most relevant to your business.",
      },
    ],
    related: ["competition-benchmarking", "budget-estimator", "influencer-planner"],
    ogImage: "mash-insights.png",
    ogImageAlt: "SmartAds MASH Insights — media analytics for Indian advertisers",
  },
  {
    slug: "competition-benchmarking",
    name: "Competition Benchmarking",
    status: "upcoming",
    title: "Competition Benchmarking for Advertisers | SmartAds",
    description:
      "See where your brand stands. Compare competitor media presence, positioning and campaign activity in your market. Request benchmarking from SmartAds.",
    keywords: [
      "competitor advertising analysis",
      "competition benchmarking",
      "share of voice advertising",
      "competitor media activity",
      "brand positioning analysis",
    ],
    h1: "See Where Your Brand Stands",
    channel: "Benchmarking",
    featureList: [
      "Competitor comparison",
      "Market positioning",
      "Media presence",
      "Campaign activity",
      "Key opportunities",
    ],
    audience: "Brands and agencies benchmarking advertising performance against competitors in India",
    faqs: [
      {
        q: "What does Competition Benchmarking cover?",
        a: "It compares your brand with competitors on market positioning, media presence and campaign activity, and highlights the key opportunities that follow.",
      },
      {
        q: "Is Competition Benchmarking available yet?",
        a: "The automated tool is coming soon. Tell SmartAds about your market and competitors and the team can help you understand the competitive landscape in the meantime.",
      },
    ],
    related: ["mash-insights", "budget-estimator", "tv-planner"],
    ogImage: "competition-benchmarking.png",
    ogImageAlt: "SmartAds Competition Benchmarking — competitor advertising analysis",
  },
];

export const HOME_SEO = {
  title: "Free Ad Planning Tools for India | Media Planner | SmartAds",
  description:
    "Plan, price and pace ad campaigns across TV, CTV, radio, DOOH, newspaper, programmatic and IPL with free media planning tools from SmartAds, Mumbai.",
  keywords: [
    "media planning tools India",
    "advertising planner",
    "ad campaign cost calculator",
    "TV advertising planner",
    "CTV planner",
    "radio advertising planner",
    "DOOH planner",
    "newspaper advertising planner",
    "programmatic advertising planner",
    "IPL advertising budget",
    "SmartAds",
  ],
  h1: "Smarter media plans. Stronger campaigns.",
  faqs: [
    {
      q: "What are SmartAds media planning tools?",
      a: "They are free online planners that help Indian advertisers plan, price and pace campaigns across TV, Connected TV, radio, newspaper, DOOH, programmatic and IPL, and estimate budgets across channels.",
    },
    {
      q: "Are the SmartAds planning tools free?",
      a: "Yes. Every tool is free to use and gives you an immediate planning estimate. You can optionally book a consultation with a SmartAds media expert.",
    },
    {
      q: "Which media channels can I plan?",
      a: "You can plan Connected TV, radio, newspaper, Digital Out-of-Home, programmatic, IPL and TV formats, and use the Budget Estimator for multi-channel budgets. Influencer, analytics and competition benchmarking tools are coming soon.",
    },
    {
      q: "How accurate are the estimates?",
      a: "Estimates are planning-stage guides based on SmartAds rate cards and industry benchmarks. Final rates and availability are confirmed by a SmartAds media planner before you book.",
    },
  ] as FaqItem[],
};

export function getToolSeo(slug: string): ToolSeo | undefined {
  return TOOL_SEO.find((t) => t.slug === slug);
}

export const toolUrl = (slug: string) => (slug ? `${SITE.url}/${slug}` : `${SITE.url}/`);
export const ogImageUrl = (file: string) => `${SITE.url}/og/${file}`;
