import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Zap, Radar, Activity, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolCard } from "@/components/site/ToolCard";
import { TOOLS, MEDIA_TYPES, TOOL_TYPES } from "@/lib/tools";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "smartads/lab — Media Planning Systems" },
      {
        name: "description",
        content:
          "Precision media planning tools by SmartAds: CTV, Radio, Newspaper, DOOH, Programmatic, TV, Influencer, IPL and more.",
      },
      { property: "og:title", content: "smartads/lab — Media Planning Systems" },
      { property: "og:description", content: "A precision toolkit for planning, pricing and pacing campaigns across every Indian channel." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [query, setQuery] = useState("");
  const [media, setMedia] = useState("");
  const [type, setType] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((t) => {
      if (media && t.category !== media) return false;
      if (type && t.type !== type) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [query, media, type]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[120px] pointer-events-none" />

          <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-24 md:pt-28 md:pb-32">
            <div className="flex items-center gap-3 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="mono-label text-primary">signal live · {TOOLS.length.toString().padStart(2, "0")} planners online</span>
            </div>

            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl tracking-tight leading-[0.92]">
              Media planning,<br />
              <em className="text-primary not-italic font-display italic">engineered</em> for India.
            </h1>

            <div className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr] items-end">
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                A precision toolkit for planning, pricing and pacing campaigns across every Indian channel — from CTV and programmatic to newspaper and IPL. Free to use. Built by media engineers.
              </p>
              <div className="flex md:justify-end gap-3">
                <a
                  href="#tools"
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Browse tools <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
                >
                  Book a call
                </a>
              </div>
            </div>

            {/* metric strip */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-sm overflow-hidden">
              {[
                ["800+", "Brands planned"],
                ["11", "Live planners"],
                ["14yr", "In market"],
                ["₹1200Cr", "Media handled"],
              ].map(([v, l]) => (
                <div key={l} className="bg-background/80 p-5">
                  <div className="text-2xl md:text-3xl font-semibold text-foreground">{v}</div>
                  <div className="mono-label text-muted-foreground mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools grid */}
        <section id="tools" className="mx-auto max-w-7xl px-4 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="mono-label text-primary mb-3">// index</div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Planning surface</h2>
              <p className="mt-2 text-muted-foreground max-w-xl">
                Filter by channel or planner type. Every tool is free, instant, and produces a share-ready plan.
              </p>
            </div>
            <div className="mono-label text-muted-foreground">
              showing <span className="text-foreground">{filtered.length.toString().padStart(2, "0")}</span> / {TOOLS.length.toString().padStart(2, "0")}
            </div>
          </div>

          {/* Filters */}
          <div className="grid gap-3 md:grid-cols-[1fr_auto_auto] mb-10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="grep tools by name, channel, use-case..."
                className="w-full rounded-sm border border-border bg-card/60 pl-10 pr-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>
            <select
              value={media}
              onChange={(e) => setMedia(e.target.value)}
              className="rounded-sm border border-border bg-card/60 px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
            >
              <option value="">All channels</option>
              {MEDIA_TYPES.map((m) => <option key={m}>{m}</option>)}
            </select>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-sm border border-border bg-card/60 px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
            >
              <option value="">All types</option>
              {TOOL_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="border border-dashed border-border rounded-sm p-16 text-center">
              <div className="mono-label text-muted-foreground mb-2">// no matches</div>
              <p className="text-muted-foreground">Try clearing a filter or changing the query.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((tool, i) => (
                <ToolCard key={tool.slug} tool={tool} index={i} />
              ))}
            </div>
          )}
        </section>

        {/* How it works */}
        <section className="relative border-y border-border bg-card/40">
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="relative mx-auto max-w-7xl px-4 py-20">
            <div className="mb-14 max-w-2xl">
              <div className="mono-label text-primary mb-3">// workflow</div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                From brief to plan in four moves.
              </h2>
            </div>
            <div className="grid gap-px bg-border border border-border rounded-sm overflow-hidden md:grid-cols-4">
              {[
                { n: "01", i: Radar, t: "Pick a channel", d: "Choose the medium you want to plan for." },
                { n: "02", i: Zap, t: "Enter the brief", d: "Budget, audience, geography, timing." },
                { n: "03", i: Activity, t: "Get estimates", d: "Instant reach, frequency and cost projections." },
                { n: "04", i: ArrowUpRight, t: "Ship it", d: "Refine with our specialists and go live." },
              ].map(({ n, i: Icon, t, d }) => (
                <div key={n} className="bg-background/70 p-7 hover:bg-background transition-colors group">
                  <div className="flex items-center justify-between mb-6">
                    <span className="mono-label text-primary">{n}</span>
                    <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-semibold text-lg">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-5xl px-4 py-24">
          <div className="relative overflow-hidden rounded-sm border border-primary/40 bg-card/40 p-10 md:p-14">
            <div className="absolute inset-0 pointer-events-none" style={{
              backgroundImage: "radial-gradient(400px 200px at 90% 10%, color-mix(in oklab, var(--primary) 25%, transparent), transparent 60%)"
            }} />
            <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-xl">
                <div className="mono-label text-primary mb-3">// custom_plan()</div>
              <h2 className="font-display text-4xl md:text-6xl tracking-tight">
                Need a bespoke campaign plan?
              </h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  Our specialists have shipped 800+ brand campaigns across India. We'll design one for yours.
                </p>
              </div>
              <a
                href="#contact"
                className="shrink-0 inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Book consultation <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
