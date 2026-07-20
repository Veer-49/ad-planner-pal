import { Link } from "@tanstack/react-router";
import type { Tool, ToolBadge } from "@/lib/tools";
import { ArrowUpRight } from "lucide-react";

const BADGE_STYLES: Record<ToolBadge, string> = {
  New: "border-primary/60 text-primary",
  Popular: "border-foreground/40 text-foreground",
  Featured: "border-accent/60 text-accent",
  Seasonal: "border-smartads-gold/60 text-smartads-gold",
  Exclusive: "border-fuchsia-400/60 text-fuchsia-300",
};

export function ToolCard({ tool, index }: { tool: Tool; index?: number }) {
  const Icon = tool.icon;
  return (
    <Link
      to={tool.route}
      className="group relative flex flex-col rounded-sm border border-border bg-card/60 p-6 transition-all hover:border-primary/60 hover:bg-card hover:-translate-y-0.5"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
      />
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="grid place-items-center h-11 w-11 rounded-sm border border-border bg-background text-primary">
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
        <span className="mono-label text-primary group-hover:tracking-[0.28em] transition-all">Launch →</span>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
      </div>
    </Link>
  );
}
