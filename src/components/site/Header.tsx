import { Link, useLocation } from "@tanstack/react-router";
import { Phone, Menu, X, Terminal, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { TOOLS } from "@/lib/tools";
import { ContactModal } from "@/components/site/ContactModal";

const PRIMARY_NAV = [
  { label: "About", href: "https://smartads.in/about-us" },
  { label: "Services", href: "https://smartads.in/services" },
  { label: "Blog", href: "https://smartads.in/blogs" },
  { label: "Contact", href: "https://smartads.in/contact-us" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const location = useLocation();

  // Get current tool name if on a tool page
  const currentTool = TOOLS.find(tool => tool.route === location.pathname || tool.route === location.pathname.replace(/\/$/, ""));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 py-5">
        <div className="flex flex-col shrink-0 group">
          <a href="https://smartads.in/" className="mb-1">
            <img src="/smartadslogo.webp" alt="SmartAds Logo" className="h-12 w-50" />
          </a>
          <div className="mono-label text-muted-foreground">
            {currentTool ? (
              <>
                <a href="https://smartads.in/" className="hover:text-primary">SmartAds</a>
                <span> · </span>
                <Link to="/" className="hover:text-primary">Tools</Link>
                <span> · </span>
                <span className="text-foreground">{currentTool.name}</span>
              </>
            ) : (
              <>
                <a href="https://smartads.in/" className="hover:text-primary">SmartAds</a>
                <span> · </span>
                <span className="text-foreground">Tools</span>
              </>
            )}
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-foreground/85">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3 py-2 rounded-sm hover:bg-muted hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button className="px-3 py-2 rounded-sm hover:bg-muted hover:text-primary transition-colors flex items-center gap-1.5">
              Tools
              <span className="mono-label text-primary">{TOOLS.length.toString().padStart(2, "0")}</span>
            </button>
            {toolsOpen && (
              <div className="absolute left-0 top-full pt-3 w-[640px]">
                <div className="rounded-sm border border-border bg-card/95 backdrop-blur p-2 shadow-2xl grid grid-cols-2 gap-1">
                  {TOOLS.map((t, i) => (
                    <Link
                      key={t.slug}
                      to={t.route}
                      className="flex items-start gap-3 rounded-sm p-2.5 hover:bg-muted group/item"
                    >
                      <span className="mono-label text-muted-foreground mt-1 w-6 shrink-0">
                        {(i + 1).toString().padStart(2, "0")}
                      </span>
                      <t.icon className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-foreground truncate">{t.name}</div>
                        <div className="mono-label text-muted-foreground mt-0.5">
                          {t.category} · {t.type}
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 mt-1 text-muted-foreground opacity-0 group-hover/item:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href="tel:+919004001000"
            className="hidden md:flex items-center gap-2 px-3 py-2 rounded-sm border border-border hover:border-primary hover:text-primary transition-colors text-sm"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="font-mono text-xs tracking-tight">9004001000</span>
          </a>
          <ContactModal>
            <button className="hidden sm:inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
              Get Quote
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </ContactModal>
          <button
            className="lg:hidden p-2 rounded-sm border border-border"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-card px-4 py-3 space-y-1">
          {PRIMARY_NAV.map((item) => (
            <a key={item.label} href={item.href} className="block rounded-sm p-2 text-sm hover:bg-muted">
              {item.label}
            </a>
          ))}
          <div className="pt-3 pb-1 mono-label text-muted-foreground">// Tools</div>
          {TOOLS.map((t) => (
            <Link
              key={t.slug}
              to={t.route}
              className="flex items-center gap-2 rounded-sm p-2 hover:bg-muted text-sm"
              onClick={() => setMobileOpen(false)}
            >
              <t.icon className="h-4 w-4 text-primary" />
              {t.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
