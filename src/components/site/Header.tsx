import { useState, useEffect } from "react";
import { Phone, Menu, X, ArrowUpRight, ArrowLeft } from "lucide-react";
import { TOOLS, getTool } from "@/lib/tools";
import { ContactModal } from "@/components/site/ContactModal";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ACTIVE_PLANNERS = TOOLS;

const PRIMARY_NAV = [
  { label: "About", href: "https://smartads.in/about-us" },
  { label: "Services", href: "https://smartads.in/services" },
  { label: "Blog", href: "https://smartads.in/blogs" },
  { label: "Contact", href: "https://smartads.in/contact-us" },
];

export function Header({ activeTool: initialTool }: { activeTool?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentTool, setCurrentTool] = useState(initialTool || "");

  // Keep breadcrumb in sync with hash changes
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "").split("?")[0];
      setCurrentTool(hash);
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const activeToolObj = getTool(currentTool);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-smartads-blue shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 flex-col items-start gap-1 shrink-0">
          <a href="#">
            <img src="/smartadslogo.webp" alt="SmartAds" className="h-auto w-28 sm:w-32 md:w-40" />
          </a>

          {/* Mobile Breadcrumb */}
          <div className="flex max-w-full text-xs font-semibold uppercase text-muted-foreground sm:hidden items-center gap-1.5">
            {activeToolObj ? (
              <>
                <a href="#" className="flex items-center gap-1 hover:text-primary transition-colors">
                  <ArrowLeft className="h-3 w-3" />
                  Tools
                </a>
                <span>/</span>
                <span className="text-foreground font-bold truncate max-w-[120px]">{activeToolObj.name}</span>
              </>
            ) : (
              <span className="text-foreground">Tools</span>
            )}
          </div>

          {/* Desktop Breadcrumb */}
          <div className="hidden max-w-full text-xs font-semibold uppercase text-muted-foreground sm:flex items-center gap-1.5">
            <a href="https://smartads.in/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
              SmartAds
            </a>
            <span>/</span>
            {activeToolObj ? (
              <>
                <a href="#" className="hover:text-primary transition-colors">
                  Tools
                </a>
                <span>/</span>
                <span className="text-foreground font-bold">{activeToolObj.name}</span>
              </>
            ) : (
              <span className="text-foreground">Tools</span>
            )}
          </div>
        </div>

        <nav className="hidden lg:flex shrink-0 items-center gap-1 text-xs font-semibold uppercase text-foreground/85">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-3 py-2 hover:bg-secondary/60 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Select
            value={currentTool || undefined}
            onValueChange={(value) => (window.location.hash = value)}
          >
            <SelectTrigger className="w-[140px] rounded-full h-9 text-xs font-semibold uppercase">
              <SelectValue placeholder="Tools" />
            </SelectTrigger>
            <SelectContent>
              {ACTIVE_PLANNERS.map((tool) => (
                <SelectItem key={tool.slug} value={tool.slug}>
                  {tool.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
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
            className="lg:hidden"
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
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="lg:hidden border-t border-border bg-card px-4 py-3 space-y-1 max-h-[calc(100dvh-6rem)] overflow-y-auto">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md p-2.5 text-sm font-medium hover:bg-muted text-foreground"
            >
              {item.label}
            </a>
          ))}
          <div className="border-t border-border my-2 pt-2">
            <div className="text-xs font-semibold uppercase text-muted-foreground px-3 py-1">Tools</div>
            {ACTIVE_PLANNERS.map((tool) => (
              <a
                key={tool.slug}
                href={`#${tool.slug}`}
                onClick={() => setMobileOpen(false)}
                className="block rounded-md p-2.5 text-sm font-medium hover:bg-muted text-foreground"
              >
                {tool.name}
              </a>
            ))}
          </div>
          <div className="flex gap-3 py-2 sm:hidden">
            <Button asChild variant="outline"><a href="tel:+919004001000"><Phone /> Call us</a></Button>
            <ContactModal><Button>Get Quote <ArrowUpRight /></Button></ContactModal>
          </div>
        </nav>
      )}
    </header>
  );
}
