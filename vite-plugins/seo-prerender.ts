import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { HOME_SEO, LAST_MODIFIED, SITE, TOOL_SEO, getToolSeo, toolUrl } from "../src/lib/seo-data";
import { buildHeadData, type HeadData } from "../src/lib/schema";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Replace the SEO block of the built index.html with route-specific tags. */
function headTags(h: HeadData): string {
  return [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<meta name="keywords" content="${esc(h.keywords)}" />`,
    `<meta name="robots" content="${h.robots}" />`,
    `<link rel="canonical" href="${h.canonical}" />`,
    `<meta property="og:type" content="${h.ogType}" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:image" content="${h.ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(h.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${h.ogImage}" />`,
    `<meta name="twitter:image:alt" content="${esc(h.ogImageAlt)}" />`,
    // </script> inside JSON would end the tag early; escape "<" defensively.
    `<script type="application/ld+json">${h.jsonLd.replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

/** Crawlable fallback markup inside #root. React replaces it on load (createRoot clears the node). */
function fallbackBody(slug: string): string {
  const tool = getToolSeo(slug);
  if (!tool) {
    return `<main>
      <h1>${esc(HOME_SEO.h1)}</h1>
      <p>${esc(HOME_SEO.description)}</p>
      <h2>Media planning tools</h2>
      <ul>${TOOL_SEO.map((t) => `<li><a href="/${t.slug}">${esc(t.name)}</a> — ${esc(t.description)}</li>`).join("")}</ul>
      <h2>Frequently asked questions</h2>
      ${HOME_SEO.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
    </main>`;
  }
  return `<main>
      <nav aria-label="Breadcrumb"><a href="/">SmartAds Tools</a> › ${esc(tool.name)}</nav>
      <h1>${esc(tool.h1)}</h1>
      <p>${esc(tool.description)}</p>
      <h2>What you can do</h2>
      <ul>${tool.featureList.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <h2>Frequently asked questions</h2>
      ${tool.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
      <h2>Related tools</h2>
      <ul>${tool.related
        .map((s) => getToolSeo(s))
        .filter(Boolean)
        .map((t) => `<li><a href="/${t!.slug}">${esc(t!.name)}</a></li>`)
        .join("")}</ul>
    </main>`;
}

function render(template: string, slug: string): string {
  const head = headTags(buildHeadData(slug));
  let html = template;
  // strip any existing SEO tags from the source index.html
  html = html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name="(description|keywords|robots|twitter:[^"]+)"[^>]*>\s*/gi, "")
    .replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "");
  html = html.replace("</head>", `    ${head}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${fallbackBody(slug)}</div>`);
  return html;
}

function sitemap(): string {
  const urls = [
    { loc: `${SITE.url}/`, priority: "1.0", freq: "weekly" },
    ...TOOL_SEO.map((t) => ({
      loc: toolUrl(t.slug),
      priority: t.status === "live" ? "0.9" : "0.6",
      freq: t.status === "live" ? "monthly" : "monthly",
    })),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
}

export function seoPrerender(): Plugin {
  let outDir = "dist";
  let root = process.cwd();
  return {
    name: "smartads-seo-prerender",
    apply: "build",
    configResolved(cfg) {
      outDir = path.resolve(cfg.root, cfg.build.outDir);
      root = cfg.root;
    },
    closeBundle() {
      const indexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(indexPath)) return;
      const template = fs.readFileSync(indexPath, "utf8");

      // Homepage
      fs.writeFileSync(indexPath, render(template, ""));
      // One static HTML file per tool → served at /<slug> (see vercel.json cleanUrls)
      for (const t of TOOL_SEO) {
        const dir = path.join(outDir, t.slug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), render(template, t.slug));
      }
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap());
      console.log(`\n[seo-prerender] wrote ${TOOL_SEO.length + 1} pages + sitemap.xml (${path.relative(root, outDir)}/)`);
    },
  };
}
