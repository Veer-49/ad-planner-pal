import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ToolCard } from "@/components/site/ToolCard";
import { TOOLS, MEDIA_TYPES, TOOL_TYPES } from "@/lib/tools";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SmartAds Tools — Media Planning & Campaign Tools" },
      {
        name: "description",
        content:
          "Free media planning tools by SmartAds: CTV, Radio, Newspaper, DOOH, Programmatic, TV, Influencer, IPL and more.",
      },
      { property: "og:title", content: "SmartAds Tools — Media Planning & Campaign Tools" },
      { property: "og:description", content: "Comprehensive suite of advertising planning tools." },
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
        <section className="relative overflow-hidden bg-smartads-blue-soft">
          <div className="absolute inset-0 opacity-40 pointer-events-none" style={{
            backgroundImage: "radial-gradient(circle at 20% 30%, oklch(0.98 0 0) 0%, transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.98 0 0) 0%, transparent 50%)"
          }} />
          <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-smartads-red border border-white shadow-sm">
              नमस्ते भारत · Media Planning Tools
            </span>
            <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              Plan smarter campaigns.
              <br />
              <span className="text-smartads-red">Reach every Indian.</span>
            </h1>
            <p className="mt-5 max-w-2xl mx-auto text-lg text-foreground/70">
              A comprehensive suite of free advertising tools to plan, optimize, and analyze
              your media campaigns across every channel — CTV, Radio, Print, DOOH, TV and more.
            </p>

            {/* Filters */}
            <div className="mt-10 max-w-4xl mx-auto grid gap-3 md:grid-cols-[1fr_auto_auto]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search tools by name or use-case..."
                  className="w-full rounded-md border border-border bg-white pl-10 pr-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-smartads-red"
                />
              </div>
              <select
                value={media}
                onChange={(e) => setMedia(e.target.value)}
                className="rounded-md border border-border bg-white px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-smartads-red"
              >
                <option value="">All Media Types</option>
                {MEDIA_TYPES.map((m) => <option key={m}>{m}</option>)}
              </select>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="rounded-md border border-border bg-white px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-smartads-red"
              >
                <option value="">All Tool Types</option>
                {TOOL_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
        </section>

        {/* Ranking banner */}
        <section className="bg-white border-y">
          <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
            <div className="grid place-items-center h-14 w-14 rounded-full bg-smartads-gold text-foreground font-black text-2xl shadow">
              1
            </div>
            <p className="text-lg md:text-2xl font-bold">
              INDIA&apos;S Most Recommended{" "}
              <span className="text-smartads-red">Media Buying Agency</span>
            </p>
          </div>
        </section>

        {/* Tools grid */}
        <section className="mx-auto max-w-7xl px-4 py-16">
          <div className="mb-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">All Planning Tools</h2>
            <p className="mt-2 text-muted-foreground">Free. Instant. Built by media experts.</p>
          </div>
          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">
              No tools match your filters.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          )}
        </section>

        {/* How it works */}
        <section className="bg-smartads-blue-soft/60 border-y">
          <div className="mx-auto max-w-7xl px-4 py-16">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-smartads-red">Process</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold">How it works</h2>
              <p className="mt-3 text-muted-foreground">Plan a full campaign in four steps.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-4">
              {[
                ["01", "Pick a tool", "Choose the media channel you want to plan for."],
                ["02", "Enter your brief", "Budget, audience, geography, timing."],
                ["03", "Get estimates", "Instant reach, frequency and cost projections."],
                ["04", "Talk to an expert", "Refine the plan with our media specialists."],
              ].map(([n, t, d]) => (
                <div key={n} className="rounded-xl bg-white p-6 border shadow-sm">
                  <div className="text-smartads-red font-black text-3xl">{n}</div>
                  <h3 className="mt-2 font-semibold text-lg">{t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-4xl px-4 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Need a custom plan?</h2>
          <p className="mt-3 text-muted-foreground">
            Our media specialists have planned campaigns for 800+ brands across India.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex rounded-md bg-smartads-red px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow hover:bg-smartads-red-dark transition-colors"
          >
            Book a free consultation
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
