import { Link } from "@tanstack/react-router";
import { Phone, Search, Heart, LogIn, Menu, X } from "lucide-react";
import { useState } from "react";
import { TOOLS } from "@/lib/tools";

const PRIMARY_NAV = [
  { label: "About Us", href: "https://smartads.in/about" },
  { label: "Services", href: "https://smartads.in/services" },
  { label: "Blog", href: "https://smartads.in/blog" },
  { label: "Contact", href: "https://smartads.in/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border/60 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl md:text-3xl font-bold tracking-tight">
            sm<span className="text-smartads-red">◉</span>rt<span className="text-smartads-red">ads</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-foreground/85">
          {PRIMARY_NAV.map((item) => (
            <a key={item.label} href={item.href} className="hover:text-smartads-red transition-colors">
              {item.label}
            </a>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button className="flex items-center gap-1 hover:text-smartads-red transition-colors">
              Tools ▾
            </button>
            {toolsOpen && (
              <div className="absolute left-0 top-full pt-3 w-[600px]">
                <div className="rounded-lg border bg-white p-4 shadow-xl grid grid-cols-2 gap-1">
                  {TOOLS.map((t) => (
                    <Link
                      key={t.slug}
                      to={t.route}
                      className="flex items-start gap-2 rounded-md p-2 hover:bg-smartads-blue-soft"
                    >
                      <t.icon className="h-4 w-4 mt-0.5 text-smartads-red shrink-0" />
                      <div>
                        <div className="text-sm font-medium text-foreground">{t.name}</div>
                        <div className="text-xs text-muted-foreground line-clamp-1">
                          {t.category} · {t.type}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <button aria-label="Search" className="hidden md:grid place-items-center h-9 w-9 rounded-full border border-border hover:bg-muted transition-colors">
            <Search className="h-4 w-4" />
          </button>
          <a href="tel:+919004001000" className="hidden md:flex items-center gap-2 text-sm">
            <span className="grid place-items-center h-9 w-9 rounded-full border border-border">
              <Phone className="h-4 w-4 text-smartads-red" />
            </span>
            <span className="font-semibold">+91 900 400 1000</span>
          </a>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm">
            <span className="grid place-items-center h-9 w-9 rounded-full border border-border">
              <LogIn className="h-4 w-4" />
            </span>
            <span className="font-semibold">LOGIN</span>
          </a>
          <button aria-label="Favorites" className="hidden md:grid place-items-center h-9 w-9 rounded-full border border-border hover:bg-muted transition-colors">
            <Heart className="h-4 w-4" />
          </button>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-smartads-red px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-sm hover:bg-smartads-red-dark transition-colors leading-tight text-center"
          >
            Free<br className="hidden xl:inline" /> Quote
          </a>
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t bg-white px-4 py-3 space-y-1">
          {PRIMARY_NAV.map((item) => (
            <a key={item.label} href={item.href} className="block rounded-md p-2 text-sm hover:bg-muted">
              {item.label}
            </a>
          ))}
          <div className="pt-2 pb-1 text-xs uppercase font-semibold text-muted-foreground">Tools</div>
          {TOOLS.map((t) => (
            <Link
              key={t.slug}
              to={t.route}
              className="flex items-center gap-2 rounded-md p-2 hover:bg-muted text-sm"
              onClick={() => setMobileOpen(false)}
            >
              <t.icon className="h-4 w-4 text-smartads-red" />
              {t.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
