/**
 * JSON-LD builders. Dependency-free: used by the browser (Seo.tsx) AND the
 * Vite prerender plugin so both emit identical structured data.
 */
import {
  HOME_SEO,
  LAST_MODIFIED,
  SITE,
  TOOL_SEO,
  getToolSeo,
  ogImageUrl,
  toolUrl,
  type FaqItem,
  type ToolSeo,
} from "./seo-data";

type Json = Record<string, unknown>;

const ID = {
  org: `${SITE.parentUrl}/#organization`,
  website: `${SITE.url}/#website`,
  page: (slug: string) => `${toolUrl(slug)}#webpage`,
  app: (slug: string) => `${toolUrl(slug)}#application`,
  service: (slug: string) => `${toolUrl(slug)}#service`,
  breadcrumb: (slug: string) => `${toolUrl(slug)}#breadcrumb`,
  faq: (slug: string) => `${toolUrl(slug)}#faq`,
};

export function organizationSchema(): Json {
  return {
    "@type": "Organization",
    "@id": ID.org,
    name: SITE.legalName,
    url: SITE.parentUrl,
    logo: { "@type": "ImageObject", url: SITE.logo, width: 2019, height: 779 },
    email: SITE.email,
    telephone: SITE.phone,
    address: { "@type": "PostalAddress", ...SITE.address },
    areaServed: { "@type": "Country", name: "India" },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: SITE.phone,
        email: SITE.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
  };
}

export function websiteSchema(): Json {
  return {
    "@type": "WebSite",
    "@id": ID.website,
    url: `${SITE.url}/`,
    name: SITE.name,
    description: HOME_SEO.description,
    inLanguage: SITE.language,
    publisher: { "@id": ID.org },
  };
}

function breadcrumb(slug: string, name?: string): Json {
  const items: Json[] = [
    { "@type": "ListItem", position: 1, name: "SmartAds Tools", item: `${SITE.url}/` },
  ];
  if (slug && name) {
    items.push({ "@type": "ListItem", position: 2, name, item: toolUrl(slug) });
  }
  return { "@type": "BreadcrumbList", "@id": ID.breadcrumb(slug), itemListElement: items };
}

function faqSchema(slug: string, faqs: FaqItem[]): Json {
  return {
    "@type": "FAQPage",
    "@id": ID.faq(slug),
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function webApplicationSchema(t: ToolSeo): Json {
  return {
    "@type": "WebApplication",
    "@id": ID.app(t.slug),
    name: t.name,
    url: toolUrl(t.slug),
    description: t.description,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: `${t.channel} media planning`,
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript",
    inLanguage: SITE.language,
    isAccessibleForFree: true,
    featureList: t.featureList,
    audience: { "@type": "BusinessAudience", audienceType: t.audience },
    areaServed: { "@type": "Country", name: "India" },
    image: ogImageUrl(t.ogImage),
    provider: { "@id": ID.org },
    publisher: { "@id": ID.org },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };
}

/** Upcoming tools are not yet a working app, so they're described as a Service (expert-assisted). */
function serviceSchema(t: ToolSeo): Json {
  return {
    "@type": "Service",
    "@id": ID.service(t.slug),
    name: t.name,
    serviceType: `${t.channel} planning`,
    description: t.description,
    url: toolUrl(t.slug),
    areaServed: { "@type": "Country", name: "India" },
    provider: { "@id": ID.org },
    audience: { "@type": "BusinessAudience", audienceType: t.audience },
  };
}

function toolWebPage(t: ToolSeo): Json {
  const mainEntity = t.status === "live" ? ID.app(t.slug) : ID.service(t.slug);
  return {
    "@type": "WebPage",
    "@id": ID.page(t.slug),
    url: toolUrl(t.slug),
    name: t.title,
    description: t.description,
    inLanguage: SITE.language,
    isPartOf: { "@id": ID.website },
    breadcrumb: { "@id": ID.breadcrumb(t.slug) },
    primaryImageOfPage: { "@type": "ImageObject", url: ogImageUrl(t.ogImage) },
    mainEntity: { "@id": mainEntity },
    dateModified: LAST_MODIFIED,
    relatedLink: t.related.map((s) => toolUrl(s)),
  };
}

function homeWebPage(): Json {
  return {
    "@type": ["WebPage", "CollectionPage"],
    "@id": ID.page(""),
    url: `${SITE.url}/`,
    name: HOME_SEO.title,
    description: HOME_SEO.description,
    inLanguage: SITE.language,
    isPartOf: { "@id": ID.website },
    breadcrumb: { "@id": ID.breadcrumb("") },
    primaryImageOfPage: { "@type": "ImageObject", url: SITE.defaultOgImage },
    mainEntity: { "@id": `${SITE.url}/#tool-list` },
    dateModified: LAST_MODIFIED,
  };
}

function toolItemList(): Json {
  return {
    "@type": "ItemList",
    "@id": `${SITE.url}/#tool-list`,
    name: "SmartAds media planning tools",
    numberOfItems: TOOL_SEO.length,
    itemListElement: TOOL_SEO.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: toolUrl(t.slug),
      name: t.name,
    })),
  };
}

/** Returns the complete `@graph` document for a route ("" = homepage). */
export function buildJsonLd(slug: string): Json {
  const tool = getToolSeo(slug);

  if (!tool) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema(),
        websiteSchema(),
        homeWebPage(),
        breadcrumb(""),
        toolItemList(),
        faqSchema("", HOME_SEO.faqs),
      ],
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      websiteSchema(),
      toolWebPage(tool),
      breadcrumb(tool.slug, tool.name),
      tool.status === "live" ? webApplicationSchema(tool) : serviceSchema(tool),
      faqSchema(tool.slug, tool.faqs),
    ],
  };
}

/** Everything that goes in <head> for a route, as plain data. */
export interface HeadData {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  robots: string;
  ogType: string;
  ogImage: string;
  ogImageAlt: string;
  jsonLd: string;
}

export function buildHeadData(slug: string): HeadData {
  const tool = getToolSeo(slug);
  return {
    title: tool ? tool.title : HOME_SEO.title,
    description: tool ? tool.description : HOME_SEO.description,
    keywords: (tool ? tool.keywords : HOME_SEO.keywords).join(", "),
    canonical: toolUrl(tool ? tool.slug : ""),
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogType: "website",
    ogImage: tool ? ogImageUrl(tool.ogImage) : SITE.defaultOgImage,
    ogImageAlt: tool ? tool.ogImageAlt : "SmartAds media planning tools for Indian advertisers",
    jsonLd: JSON.stringify(buildJsonLd(tool ? tool.slug : "")),
  };
}
