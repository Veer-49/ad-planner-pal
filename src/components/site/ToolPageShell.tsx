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
      <div className="border-b bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-3 text-sm text-muted-foreground flex items-center gap-1.5">
          <Link to="/" className="hover:text-smartads-red">Tools</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">{name}</span>
        </div>
      </div>

      <section className="bg-smartads-blue-soft">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-20">
          <div className="flex items-center gap-4 mb-4">
            <div className="rounded-xl bg-white p-3 shadow-sm">
              <Icon className="h-8 w-8 text-smartads-red" />
            </div>
            <span className="text-xs uppercase tracking-widest font-semibold text-smartads-red">{category}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold max-w-3xl text-foreground">{name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground/70">{description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        {children ?? (
          <div className="rounded-2xl border-2 border-dashed border-border p-12 text-center bg-card">
            <h2 className="text-xl font-semibold">Tool coming soon</h2>
            <p className="mt-2 text-muted-foreground max-w-lg mx-auto">
              The interactive planner for {name} is being built. In the meantime, our team can walk you through a custom plan tailored to your campaign.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex rounded-md bg-smartads-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-smartads-red-dark transition-colors"
            >
              Talk to an expert
            </a>
          </div>
        )}
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-smartads-red hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all tools
        </Link>
      </div>
    </div>
  );
}
