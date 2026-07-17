import { Link } from "@tanstack/react-router";
import type { Tool, ToolBadge } from "@/lib/tools";
import { ArrowRight } from "lucide-react";

const BADGE_STYLES: Record<ToolBadge, string> = {
  New: "bg-emerald-500 text-white",
  Popular: "bg-foreground text-background",
  Featured: "bg-smartads-red text-white",
  Seasonal: "bg-smartads-gold text-foreground",
  Exclusive: "bg-purple-600 text-white",
};

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  return (
    <div className="group flex flex-col rounded-xl border bg-card p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-smartads-red/40 transition-all">
      <div className="flex items-start justify-between mb-5">
        <div className="rounded-xl bg-smartads-blue-soft p-3.5">
          <Icon className="h-6 w-6 text-smartads-red" />
        </div>
        <div className="flex flex-wrap gap-1.5 justify-end">
          {tool.badges.map((b) => (
            <span
              key={b}
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${BADGE_STYLES[b]}`}
            >
              {b}
            </span>
          ))}
        </div>
      </div>
      <h3 className="text-lg font-bold leading-tight">{tool.name}</h3>
      <p className="text-xs text-muted-foreground mt-1 font-medium">
        {tool.category} • {tool.type}
      </p>
      <p className="text-sm text-muted-foreground mt-4 flex-1">{tool.description}</p>
      <Link
        to={tool.route}
        className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-md bg-smartads-red px-4 py-2.5 text-sm font-semibold text-white hover:bg-smartads-red-dark transition-colors group-hover:gap-2.5"
      >
        Launch Tool <ArrowRight className="h-4 w-4 transition-all" />
      </Link>
    </div>
  );
}
