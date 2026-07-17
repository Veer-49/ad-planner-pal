import { Link } from "@tanstack/react-router";
import type { Tool, ToolBadge } from "@/lib/tools";

const BADGE_STYLES: Record<ToolBadge, string> = {
  New: "bg-emerald-500 text-white",
  Popular: "bg-slate-800 text-white",
  Featured: "bg-smartads-blue text-white",
  Seasonal: "bg-amber-500 text-white",
  Exclusive: "bg-purple-600 text-white",
};

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  return (
    <div className="group flex flex-col rounded-xl border bg-card p-5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="rounded-lg bg-smartads-blue/10 p-3">
          <Icon className="h-6 w-6 text-smartads-blue" />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold leading-tight">{tool.name}</h3>
        <p className="text-xs text-muted-foreground mt-1">
          {tool.category} • {tool.type}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {tool.badges.map((b) => (
            <span
              key={b}
              className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${BADGE_STYLES[b]}`}
            >
              {b}
            </span>
          ))}
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-4 flex-1">{tool.description}</p>
      <Link
        to={tool.route}
        className="mt-5 inline-flex items-center justify-center rounded-md bg-smartads-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-smartads-blue-dark transition-colors"
      >
        Launch Tool
      </Link>
    </div>
  );
}
