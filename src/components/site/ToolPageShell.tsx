import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  name: string;
  category: string;
  description: string;
  icon: LucideIcon;
  children?: ReactNode;
}

export function ToolPageShell({ name, category, description, icon: Icon, children }: Props) {
  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-3 text-sm text-muted-foreground flex items-center gap-1.5">
          <Link to="/" className="hover:text-smartads-blue">Tools</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">{name}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-smartads-blue to-smartads-blue-dark text-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="rounded-xl bg-white/15 p-3 backdrop-blur">
              <Icon className="h-8 w-8" />
            </div>
            <span className="text-xs uppercase tracking-widest opacity-80">{category}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold max-w-3xl">{name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">{description}</p>
        </div>
      </section>

      {/* Placeholder body */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        {children ?? (
          <div className="rounded-2xl border-2 border-dashed p-12 text-center">
            <h2 className="text-xl font-semibold">Tool coming soon</h2>
            <p className="mt-2 text-muted-foreground max-w-lg mx-auto">
              The interactive planner for {name} is being built. In the meantime, our team can walk you through a custom plan tailored to your campaign.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex rounded-md bg-smartads-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-smartads-blue-dark transition-colors"
            >
              Talk to an expert
            </a>
          </div>
        )}
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-smartads-blue hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all tools
        </Link>
      </div>
    </div>
  );
}
