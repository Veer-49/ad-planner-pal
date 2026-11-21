# SEO & structured data

All SEO content lives in **`src/lib/seo-data.ts`** (titles, descriptions, keywords, FAQs, feature lists, OG images).
JSON-LD is built from it by **`src/lib/schema.ts`**. Both are dependency-free so the browser (`Seo.tsx`) and the build
(`vite-plugins/seo-prerender.ts`) emit identical output.

`npm run build` pre-renders a static `dist/<slug>/index.html` for every route (title, description, canonical, Open Graph,
Twitter, JSON-LD, crawlable fallback content) and generates `dist/sitemap.xml`. Vercel serves them at `/<slug>` via `cleanUrls`.

## Adding a tool
1. Add it to `src/lib/tools.ts` (UI card) and `TOOLS_MAP` in `src/main.tsx`.
2. Add an entry to `TOOL_SEO` in `src/lib/seo-data.ts` (title <= 60-62 chars, description 120-160, `h1` must match the page's `<h1>`).
3. Add a row to `CARDS` in `scripts/generate-og-images.py` and run `python3 scripts/generate-og-images.py`.
4. Make sure the page has exactly one `<h1>`. Build: sitemap and prerendered page are automatic.

## Maintenance
- Bump `LAST_MODIFIED` in `seo-data.ts` when rates or tool content change (feeds `dateModified` and sitemap `lastmod`).
- Keep FAQ answers factual and consistent with what the tool actually does; they are published as FAQPage schema.
- Validate after deploy: Google Rich Results Test, Schema Markup Validator (validator.schema.org), Search Console URL Inspection.
