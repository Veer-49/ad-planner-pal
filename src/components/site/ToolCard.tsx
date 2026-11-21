import type { Tool, ToolBadge } from "@/lib/tools";
import { ArrowUpRight } from "lucide-react";

const BADGE_STYLES: Record<ToolBadge, string> = {
  New: "border-primary/60 text-primary",
  Popular: "border-foreground/40 text-foreground",
  Featured: "border-primary/40 text-primary",
  Seasonal: "border-smartads-gold/60 text-smartads-gold",
  Exclusive: "border-smartads-blue-dark/40 text-smartads-blue-dark",
};

export function ToolCard({ tool, index }: { tool: Tool; index?: number }) {
  const Icon = tool.icon;
  return (
    <a
      href={`/${tool.slug}`}
      className="group relative flex flex-col rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-1 rounded-b-full bg-primary opacity-0 transition-opacity group-hover:opacity-100"
      />
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-lg bg-secondary text-smartads-blue-dark transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </div>
          {typeof index === "number" && (
            <span className="mono-label text-muted-foreground">
              {(index + 1).toString().padStart(3, "0")}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1 justify-end">
          {tool.badges.map((b) => (
            <span
              key={b}
              className={`mono-label rounded-sm border px-1.5 py-0.5 bg-background/40 ${BADGE_STYLES[b]}`}
            >
              {b}
            </span>
          ))}
        </div>
      </div>
      <h3 className="text-lg font-semibold leading-tight text-foreground">{tool.name}</h3>
      <div className="mono-label text-muted-foreground mt-1.5">
        {tool.category} · {tool.type}
      </div>
      <p className="text-sm text-muted-foreground mt-4 flex-1 leading-relaxed">{tool.description}</p>
      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
        <span className="text-sm font-semibold text-primary">Explore tool</span>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
      </div>
    </a>
  );
}
