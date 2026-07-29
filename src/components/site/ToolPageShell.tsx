import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronRight, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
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
      <div className="border-b border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-4 py-3 mono-label text-muted-foreground flex items-center gap-2">
          <Link to="/" className="hover:text-primary">tools</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{name.toLowerCase().replace(/\s+/g, "-")}</span>
        </div>
      </div>

      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "radial-gradient(600px 300px at 15% 20%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 60%)"
        }} />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-24">
          <div className="flex items-center gap-3 mb-5">
            <span className="mono-label text-primary">{category}</span>
            <span className="h-px w-10 bg-border" />
            <span className="mono-label text-muted-foreground">planner · v1.0</span>
          </div>
          <div className="flex items-start gap-5">
            <div className="grid place-items-center h-14 w-14 rounded-sm border border-primary/40 bg-primary/10 text-primary shrink-0">
              <Icon className="h-7 w-7" strokeWidth={1.75} />
            </div>
            <h1 className="font-display text-5xl md:text-7xl tracking-tight text-foreground">{name}</h1>
          </div>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        {children ?? (
          <div className="rounded-sm border border-dashed border-border p-12 text-center bg-card/40">
            <div className="mono-label text-primary mb-3">// status: in_development</div>
            <h2 className="text-xl font-semibold">Tool coming online</h2>
            <p className="mt-2 text-muted-foreground max-w-lg mx-auto">
              The interactive planner for {name} is being wired up. Talk to our team for a bespoke plan in the meantime.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Talk to an expert →
            </a>
          </div>
        )}
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-16 text-center">
        <Link to="/">
          <Button variant="outline" className="gap-2">
            Back to All Tools <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
