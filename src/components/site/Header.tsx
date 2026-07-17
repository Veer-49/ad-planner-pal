import { Link } from "@tanstack/react-router";
import { Phone, Facebook, Twitter, Linkedin, Instagram, Menu, X } from "lucide-react";
import { useState } from "react";
import { TOOLS } from "@/lib/tools";

const PRIMARY_NAV = [
  "Non-Traditional",
  "Digital",
  "Outdoor",
  "Magazine",
  "Newspaper",
  "Radio",
  "Television",
  "Cinema",
  "Airline",
  "Airport",
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="bg-smartads-blue text-white text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
          <div className="flex items-center gap-4">
            <a href="tel:+919090700970" className="flex items-center gap-1.5 hover:opacity-80">
              <Phone className="h-3.5 w-3.5" />
              <span>+91 9090700970</span>
            </a>
            <a href="#" className="hidden sm:inline hover:opacity-80">
              Support &amp; Login
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="hover:opacity-80"><Facebook className="h-3.5 w-3.5" /></a>
            <a href="#" aria-label="Twitter" className="hover:opacity-80"><Twitter className="h-3.5 w-3.5" /></a>
            <a href="#" aria-label="LinkedIn" className="hover:opacity-80"><Linkedin className="h-3.5 w-3.5" /></a>
            <a href="#" aria-label="Instagram" className="hover:opacity-80"><Instagram className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white border-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl font-bold text-foreground">
              sm<span className="text-smartads-blue">◉</span>rtads
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-foreground/80">
            {PRIMARY_NAV.map((item) => (
              <a
                key={item}
                href="https://smartads.in"
                className="hover:text-smartads-blue transition-colors uppercase text-[11px] tracking-wide"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="relative hidden md:block"
              onMouseEnter={() => setToolsOpen(true)}
              onMouseLeave={() => setToolsOpen(false)}
            >
              <button className="rounded-md bg-smartads-blue px-4 py-2 text-sm font-semibold text-white hover:bg-smartads-blue-dark transition-colors">
                TOOLS ▾
              </button>
              {toolsOpen && (
                <div className="absolute right-0 top-full pt-2 w-[560px]">
                  <div className="rounded-lg border bg-white p-4 shadow-xl grid grid-cols-2 gap-1">
                    {TOOLS.map((t) => (
                      <Link
                        key={t.slug}
                        to={t.route}
                        className="flex items-start gap-2 rounded-md p-2 hover:bg-accent"
                      >
                        <t.icon className="h-4 w-4 mt-0.5 text-smartads-blue shrink-0" />
                        <div>
                          <div className="text-sm font-medium">{t.name}</div>
                          <div className="text-xs text-muted-foreground line-clamp-1">{t.category} · {t.type}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <a
              href="#contact"
              className="hidden md:inline-flex rounded-md border border-smartads-blue px-4 py-2 text-sm font-semibold text-smartads-blue hover:bg-smartads-blue hover:text-white transition-colors"
            >
              Contact Expert
            </a>
            <button
              className="xl:hidden p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden border-t bg-white px-4 py-3 space-y-1">
            {TOOLS.map((t) => (
              <Link
                key={t.slug}
                to={t.route}
                className="flex items-center gap-2 rounded-md p-2 hover:bg-accent text-sm"
                onClick={() => setMobileOpen(false)}
              >
                <t.icon className="h-4 w-4 text-smartads-blue" />
                {t.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
