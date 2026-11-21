import { useEffect } from "react";
import { SITE } from "@/lib/seo-data";
import { buildHeadData } from "@/lib/schema";

function upsert(selector: string, create: () => Element, apply: (el: Element) => void) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  apply(el);
}

const meta = (attr: "name" | "property", key: string, content: string) =>
  upsert(
    `meta[${attr}="${key}"]`,
    () => {
      const el = document.createElement("meta");
      el.setAttribute(attr, key);
      return el;
    },
    (el) => el.setAttribute("content", content),
  );

/**
 * Keeps <head> in sync on client-side navigation. The same data is pre-rendered
 * into static HTML at build time (vite-plugins/seo-prerender.ts), so crawlers
 * that don't run JavaScript still see correct titles, canonicals and JSON-LD.
 */
export function Seo({ slug }: { slug: string }) {
  useEffect(() => {
    const h = buildHeadData(slug);

    document.title = h.title;
    meta("name", "description", h.description);
    meta("name", "keywords", h.keywords);
    meta("name", "robots", h.robots);

    meta("property", "og:type", h.ogType);
    meta("property", "og:site_name", SITE.name);
    meta("property", "og:locale", SITE.locale);
    meta("property", "og:title", h.title);
    meta("property", "og:description", h.description);
    meta("property", "og:url", h.canonical);
    meta("property", "og:image", h.ogImage);
    meta("property", "og:image:width", "1200");
    meta("property", "og:image:height", "630");
    meta("property", "og:image:alt", h.ogImageAlt);

    meta("name", "twitter:card", "summary_large_image");
    meta("name", "twitter:title", h.title);
    meta("name", "twitter:description", h.description);
    meta("name", "twitter:image", h.ogImage);
    meta("name", "twitter:image:alt", h.ogImageAlt);

    upsert(
      'link[rel="canonical"]',
      () => {
        const el = document.createElement("link");
        el.setAttribute("rel", "canonical");
        return el;
      },
      (el) => el.setAttribute("href", h.canonical),
    );

    upsert(
      'script[type="application/ld+json"]',
      () => {
        const el = document.createElement("script");
        el.setAttribute("type", "application/ld+json");
        return el;
      },
      (el) => {
        el.textContent = h.jsonLd;
      },
    );
  }, [slug]);

  return null;
}
