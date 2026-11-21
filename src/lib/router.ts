import { useSyncExternalStore } from "react";
import { TOOL_SEO } from "./seo-data";

/**
 * Minimal History-API router.
 *
 * Tools live at real paths (/ctv-planner) instead of /#ctv-planner so every tool
 * has its own crawlable, indexable URL. Legacy hash URLs are upgraded in place.
 */

const NAV_EVENT = "smartads:navigate";
const KNOWN = new Set(TOOL_SEO.map((t) => t.slug));

export function slugFromPath(pathname: string): string {
  return pathname.replace(/^\/+|\/+$/g, "").split("/")[0] ?? "";
}

export function currentSlug(): string {
  return slugFromPath(window.location.pathname);
}

/** Old links looked like https://tools.smartads.in/#ctv-planner — rewrite to /ctv-planner. */
export function upgradeLegacyHash(): void {
  const hash = window.location.hash.replace(/^#/, "").split("?")[0];
  if (window.location.pathname === "/" && KNOWN.has(hash)) {
    window.history.replaceState(null, "", `/${hash}`);
  }
}

export function navigate(path: string): void {
  if (path === window.location.pathname + window.location.hash) return;
  window.history.pushState(null, "", path);
  window.dispatchEvent(new Event(NAV_EVENT));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(NAV_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(NAV_EVENT, cb);
  };
}

export function useSlug(): string {
  return useSyncExternalStore(subscribe, currentSlug, () => "");
}

/** Turns plain <a href="/ctv-planner"> clicks into client-side navigation. */
export function installLinkInterceptor(): void {
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    const href = a.getAttribute("href") ?? "";
    if (!href.startsWith("/") || href.startsWith("//")) return;
    const path = href.split(/[?#]/)[0];
    const slug = slugFromPath(path);
    // Only intercept the home page and known tool routes; let files (/sitemap.xml) etc. load normally.
    if (slug !== "" && !KNOWN.has(slug)) return;
    e.preventDefault();
    navigate(href);
  });
}
