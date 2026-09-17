import { Link, useLocation } from "@tanstack/react-router";
import { Phone, Menu, X, ArrowUpRight, UserRound } from "lucide-react";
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
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 py-3">
        <div className="flex shrink-0 items-center gap-3">
          <a href="https://smartads.in/">
            <img src="/smartadslogo.webp" alt="SmartAds" className="h-12 w-auto" />
          </a>
          <div className="hidden border-l border-border pl-3 text-xs font-semibold uppercase text-muted-foreground sm:block">
            {currentTool ? (
              <>
                <a href="https://smartads.in/" className="hover:text-primary">SmartAds</a>
                <span> / </span>
                <Link to="/" className="hover:text-primary">Tools</Link>
                <span> / </span>
                <span className="text-foreground">{currentTool.name}</span>
              </>
            ) : (
              <>
                <a href="https://smartads.in/" className="hover:text-primary">SmartAds</a>
                <span> / </span>
                <span className="text-foreground">Tools</span>
              </>
            )}
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1 text-xs font-semibold uppercase text-foreground/85">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-3 py-2 hover:bg-secondary/60 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button className="flex items-center gap-1.5 rounded-full px-3 py-2 hover:bg-secondary/60 hover:text-primary transition-colors">
              Tools
              <span className="mono-label text-primary">{TOOLS.length.toString().padStart(2, "0")}</span>
            </button>
            {toolsOpen && (
              <div className="absolute left-0 top-full pt-3 w-[640px]">
                <div className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-card p-3 shadow-md">
                  {TOOLS.map((t, i) => (
                    <Link
                      key={t.slug}
                      to={t.route}
                       className="group/item flex items-start gap-3 rounded-md p-2.5 hover:bg-secondary/50"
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
            className="hidden md:flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="text-xs font-semibold">9004001000</span>
          </a>
          <a href="https://smartads.in/login" className="hidden items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary md:flex">
            <UserRound className="h-3.5 w-3.5" /> Login
          </a>
          <ContactModal>
            <button className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-smartads-red-dark transition-colors">
              Get Quote
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </ContactModal>
          <button
            className="rounded-full border border-border p-2 lg:hidden"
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
