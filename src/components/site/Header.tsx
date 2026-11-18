import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Clapperboard,
  FileText,
  Film,
  Menu,
  Monitor,
  Newspaper,
  Plane,
  Radio,
  Tv,
  Users,
  X,
  Phone,
} from "lucide-react";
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

const PRIMARY_NAV = [
  { label: "About Us", href: "https://smartads.in/about-us" },
  { label: "Services", href: "https://smartads.in/services" },
  { label: "Blog", href: "https://smartads.in/blogs" },
  { label: "Contact", href: "https://smartads.in/contact-us" },
];

const SERVICE_NAV = [
  { label: "BTL", href: "traditional", icon: Users },
  { label: "Digital", href: "digital", icon: Monitor },
  { label: "Outdoor", href: "outdoor", icon: Building2 },
  { label: "Magazine", href: "magazine", icon: FileText },
  { label: "Newspaper", href: "newspaper", icon: Newspaper },
  { label: "Radio", href: "radio", icon: Radio },
  { label: "Television", href: "television", icon: Tv },
  { label: "Cinema", href: "cinema", icon: Film },
  { label: "Airline", href: "airline", icon: Plane },
  { label: "Airport", href: "airport", icon: Plane },
  { label: "Media Production", href: "media-production", icon: Clapperboard },
];

export function Header({ activeTool: initialTool }: { activeTool?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentTool, setCurrentTool] = useState(initialTool || "");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "").split("?")[0];
      setCurrentTool(hash);
      setMobileOpen(false);
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const activeTool = getTool(currentTool);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-smartads-blue shadow-sm">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-3 px-3 py-2 sm:px-5 lg:gap-5">
        <div className="flex min-w-0 shrink-0 flex-col items-start gap-1">
          <a href="#" aria-label="SmartAds Tools home" className="block">
            <img
              src="/smartadslogo.webp"
              alt="SmartAds"
              className="h-auto w-28 sm:w-32 lg:w-36"
            />
          </a>
          <nav aria-label="Breadcrumb" className="flex max-w-full items-center gap-1 text-[10px] font-semibold uppercase text-muted-foreground sm:text-[11px]">
            <a href="https://smartads.in/" className="transition-colors hover:text-primary">
              SmartAds
            </a>
            <span aria-hidden="true">/</span>
            {activeTool ? (
              <>
                <a href="#" className="transition-colors hover:text-primary">Tools</a>
                <span aria-hidden="true">/</span>
                <span className="max-w-[130px] truncate text-foreground">{activeTool.name}</span>
              </>
            ) : (
              <span className="text-foreground">Tools</span>
            )}
          </nav>
        </div>

        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-background/50 hover:text-primary 2xl:px-3"
            >
              {item.label}
            </a>
          ))}
          <Select value={currentTool || undefined} onValueChange={(value) => (window.location.hash = value)}>
            <SelectTrigger aria-label="Choose a planning tool" className="h-10 w-[128px] border-0 bg-transparent text-sm font-semibold">
              <SelectValue placeholder="Tools" />
            </SelectTrigger>
            <SelectContent>
              {TOOLS.map((tool) => (
                <SelectItem key={tool.slug} value={tool.slug}>{tool.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="tel:+919004001000"
            aria-label="Call SmartAds at +91 900 400 1000"
            className="hidden min-h-10 items-center gap-2 rounded-md px-2 text-sm font-semibold text-foreground transition-colors hover:text-primary md:inline-flex xl:px-3"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden 2xl:inline">+91 900 400 1000</span>
            <span className="2xl:hidden">900 400 1000</span>
          </a>
          <ContactModal>
            <Button className="min-h-10 rounded-lg px-3 py-1.5 text-xs sm:px-4 sm:text-sm">
              <span className="leading-tight">Free<br className="sm:hidden" /> Quote</span>
              <ArrowUpRight className="hidden h-4 w-4 sm:block" />
            </Button>
          </ContactModal>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 border-0 bg-background/70 xl:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-background px-4 py-3 xl:hidden">
          <div className="grid gap-1 sm:grid-cols-2">
            {PRIMARY_NAV.map((item) => (
              <a key={item.label} href={item.href} className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted">
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-2 border-t border-border pt-2">
            <p className="px-3 py-1 text-xs font-bold uppercase text-muted-foreground">Planning tools</p>
            <div className="grid gap-1 sm:grid-cols-2">
              {TOOLS.map((tool) => (
                <a key={tool.slug} href={`#${tool.slug}`} className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted">
                  {tool.name}
                </a>
              ))}
            </div>
          </div>
          <a href="tel:+919004001000" className="mt-2 inline-flex min-h-10 items-center gap-2 px-3 text-sm font-semibold text-foreground md:hidden">
            <Phone className="h-4 w-4" /> Call +91 900 400 1000
          </a>
        </nav>
      )}

      <nav aria-label="SmartAds services" className="border-t border-border/70 bg-background">
        <div className="mx-auto flex max-w-7xl overflow-x-auto px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-4">
          {SERVICE_NAV.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={`https://smartads.in/services/${href}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-[88px] flex-1 flex-col items-center justify-center gap-1 border-r border-border px-2 py-2 text-center last:border-r-0 hover:bg-smartads-blue-soft sm:min-w-[96px] sm:py-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-smartads-blue-dark/50 text-smartads-blue-dark transition-colors group-hover:border-primary group-hover:text-primary">
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <span className="whitespace-nowrap text-[11px] font-bold text-foreground sm:text-xs">{label}</span>
              <span className="h-0.5 w-8 bg-smartads-blue-dark/40 transition-colors group-hover:bg-primary" />
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}