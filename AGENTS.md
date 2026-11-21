<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Shared estimate PDFs paginate measured DOM blocks before rendering each page, keeping cards intact and repeating headers for oversized tables; screenshot slicing cannot honor page-break rules.
- Shared CardContent uses equal vertical padding when it is the card's only child; suppress top padding only after CardHeader to avoid duplicate spacing.

- SEO lives in src/lib/seo-data.ts; vite-plugins/seo-prerender.ts prerenders per-tool pages and sitemap at build — edit SEO there, not index.html.
- Tools use real paths (/ctv-planner) via src/lib/router.ts; old #hash links auto-upgrade.
