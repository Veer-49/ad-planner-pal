import { ArrowLeft, type LucideIcon } from "lucide-react";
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
      <section className="border-b border-border bg-smartads-blue">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center md:py-20">
          <div className="mb-5 text-xs font-bold uppercase text-smartads-blue-dark">{category} planning tool</div>
          <div className="flex flex-col items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-background text-primary shadow-sm">
              <Icon className="h-7 w-7" strokeWidth={1.75} />
            </div>
            <h1 className="text-4xl font-bold text-foreground md:text-6xl">{name}</h1>
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground/75">{description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:py-16">
        {children ?? (
          <div className="rounded-lg border border-border bg-card p-12 text-center shadow-sm">
            <div className="mono-label text-primary mb-3">// status: in_development</div>
            <h2 className="text-xl font-semibold">Tool coming online</h2>
            <p className="mt-2 text-muted-foreground max-w-lg mx-auto">
              The interactive planner for {name} is being wired up. Talk to our team for a bespoke plan in the meantime.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-smartads-red-dark transition-colors"
            >
              Talk to an expert →
            </a>
          </div>
        )}
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-16 text-center">
        <a href="/">
          <Button variant="outline" className="gap-2">
            Back to All Tools <ArrowLeft className="h-4 w-4" />
          </Button>
        </a>
      </div>
    </div>
  );
}
