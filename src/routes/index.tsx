import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Zap, Radar, Activity, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolCard } from "@/components/site/ToolCard";
import { ContactForm } from "@/components/site/ContactForm";
import { ContactModal } from "@/components/site/ContactModal";
import { TOOLS, MEDIA_TYPES, TOOL_TYPES } from "@/lib/tools";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/smartads-hero.jpg";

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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
        <section className="border-b border-border bg-smartads-blue">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div>
              <div className="mb-5 text-xs font-bold uppercase text-smartads-blue-dark">India’s media planning platform</div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] md:text-7xl">
                Smarter media plans. <span className="text-primary">Stronger campaigns.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/75 md:text-xl">
                Plan, price and pace campaigns across every major Indian media channel with practical tools built by experienced media specialists.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg"><a href="#tools">Explore tools <ArrowUpRight /></a></Button>
                <ContactModal><Button variant="outline" size="lg">Book a consultation</Button></ContactModal>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border border-background/70 bg-background shadow-md">
              <img src={heroImage} alt="SmartAds team planning campaigns across Indian media channels" width={1200} height={900} className="aspect-[4/3] h-auto w-full object-cover" />
            </div>
            <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-border bg-background shadow-sm md:col-span-2 md:grid-cols-4">
              {[
                ["800+", "Brands planned"],
                ["11", "Live planners"],
                ["14yr", "In market"],
                ["₹1200Cr", "Media handled"],
              ].map(([v, l]) => (
                <div key={l} className="border-b border-r border-border p-5 last:border-r-0 md:border-b-0">
                  <div className="text-2xl font-bold text-foreground md:text-3xl">{v}</div>
                  <div className="mt-1 text-xs font-semibold uppercase text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="tools" className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="mb-3 text-xs font-bold uppercase text-primary">Media planning tools</div>
              <h2 className="text-3xl font-bold md:text-4xl">Choose the right tool for your campaign</h2>
              <p className="mt-2 text-muted-foreground max-w-xl">
              Search by channel or planner type. Every tool is free to use and gives you an immediate planning estimate.
              </p>
            </div>
            <div className="text-sm font-medium text-muted-foreground">
              Showing <span className="font-bold text-foreground">{filtered.length}</span> of {TOOLS.length} tools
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
                placeholder="Search tools by name, channel or use case"
                className="w-full rounded-md border border-border bg-card py-3 pl-10 pr-4 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <select
              value={media}
              onChange={(e) => setMedia(e.target.value)}
              className="rounded-md border border-border bg-card px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">All channels</option>
              {MEDIA_TYPES.map((m) => <option key={m}>{m}</option>)}
            </select>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-md border border-border bg-card px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">All types</option>
              {TOOL_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border p-16 text-center">
              <div className="mb-2 text-xs font-bold uppercase text-muted-foreground">No matches</div>
              <p className="text-muted-foreground">Try clearing a filter or changing the query.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((tool, i) => (
                <ToolCard key={tool.slug} tool={tool} index={i} />
              ))}
            </div>
          )}
          </div>
        </section>

        {/* How it works */}
        <section className="border-y border-border bg-smartads-blue-soft">
          <div className="mx-auto max-w-7xl px-4 py-20">
            <div className="mb-14 max-w-2xl">
              <div className="mb-3 text-xs font-bold uppercase text-primary">How it works</div>
              <h2 className="text-3xl font-bold md:text-4xl">
                From brief to media plan in four simple steps
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-4">
              {[
                { n: "01", i: Radar, t: "Pick a channel", d: "Choose the medium you want to plan for." },
                { n: "02", i: Zap, t: "Enter the brief", d: "Budget, audience, geography, timing." },
                { n: "03", i: Activity, t: "Get estimates", d: "Instant reach, frequency and cost projections." },
                { n: "04", i: ArrowUpRight, t: "Ship it", d: "Refine with our specialists and go live." },
              ].map(({ n, i: Icon, t, d }) => (
                <div key={n} className="group rounded-lg border border-border bg-background p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-bold text-primary">{n}</span>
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
        <section className="bg-background px-4 py-20">
          <div className="mx-auto max-w-5xl rounded-lg border border-border bg-muted p-8 shadow-sm md:p-14">
            <div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
