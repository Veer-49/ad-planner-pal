import { useState } from "react";
import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { TOOLS } from "@/lib/tools";
import { ContactModal } from "@/components/site/ContactModal";
import { Button } from "@/components/ui/button";

const PRIMARY_NAV = [
  { label: "About", href: "https://smartads.in/about-us" },
  { label: "Services", href: "https://smartads.in/services" },
  { label: "Blog", href: "https://smartads.in/blogs" },
  { label: "Contact", href: "https://smartads.in/contact-us" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-smartads-blue shadow-sm backdrop-blur">
      <div className="mx-auto grid grid-cols-[minmax(0,1fr)_auto] max-w-7xl items-center gap-3 px-4 py-3 xl:flex xl:gap-6">
        <div className="flex min-w-0 flex-col items-start gap-1 xl:shrink-0">
          <a href="https://smartads.in/">
            <img src="/smartadslogo.webp" alt="SmartAds" className="h-auto w-40 sm:w-48" />
          </a>
          <div className="hidden max-w-full text-xs font-semibold uppercase text-muted-foreground sm:block">
            <a href="https://smartads.in/" className="hover:text-primary">SmartAds</a>
            <span> / </span>
            <span className="text-foreground">Tools</span>
          </div>
        </div>

        <nav className="hidden xl:flex shrink-0 items-center gap-1 text-xs font-semibold uppercase text-foreground/85">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-3 py-2 hover:bg-secondary/60 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href="tel:+919004001000"
            className="hidden md:flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="text-xs font-semibold">9004001000</span>
          </a>
          <ContactModal>
            <Button className="hidden sm:inline-flex gap-2">
              Get Quote
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </ContactModal>
          <Button
            variant="outline"
            size="icon"
            className="xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="xl:hidden border-t border-border bg-card px-4 py-3 space-y-1 max-h-[calc(100dvh-6rem)] overflow-y-auto">
          {PRIMARY_NAV.map((item) => (
            <a key={item.label} href={item.href} className="block rounded-sm p-3 text-sm hover:bg-muted">
              {item.label}
            </a>
          ))}
          <div className="flex gap-3 py-2 sm:hidden">
            <Button asChild variant="outline"><a href="tel:+919004001000"><Phone /> Call us</a></Button>
            <ContactModal><Button>Get Quote <ArrowUpRight /></Button></ContactModal>
          </div>
        </nav>
      )}
    </header>
  );
}
