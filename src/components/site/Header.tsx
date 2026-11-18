import { useState, useEffect, useRef } from "react";
import { Phone, Menu, X, ArrowUpRight, ArrowLeft, Search, LogOut, Heart, ChevronLeft, ChevronRight } from "lucide-react";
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
  { label: "About Us", href: "https://smartads.in/about-us" },
  { label: "Services", href: "https://smartads.in/services" },
  { label: "Blog", href: "https://smartads.in/blogs" },
  { label: "Contact", href: "https://smartads.in/contact-us" },
];

const SERVICES = [
  { name: "BTL", href: "https://smartads.in/services/traditional", icon: "BTL" },
  { name: "Digital", href: "https://smartads.in/services/digital", icon: "Digital" },
  { name: "Outdoor", href: "https://smartads.in/services/outdoor", icon: "Outdoor" },
  { name: "Magazine", href: "https://smartads.in/services/magazine", icon: "Magazine" },
  { name: "Newspaper", href: "https://smartads.in/services/newspaper", icon: "Newspaper" },
  { name: "Radio", href: "https://smartads.in/services/radio", icon: "Radio" },
  { name: "Television", href: "https://smartads.in/services/television", icon: "Television" },
  { name: "Cinema", href: "https://smartads.in/services/cinema", icon: "Cinema" },
  { name: "Airline", href: "https://smartads.in/services/airline", icon: "Airline" },
  { name: "Airport", href: "https://smartads.in/services/airport", icon: "Airport" },
  { name: "Media Production", href: "https://smartads.in/services/media-production", icon: "MediaProduction" },
];

export function Header({ activeTool: initialTool }: { activeTool?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentTool, setCurrentTool] = useState(initialTool || "");
  const [searchOpen, setSearchOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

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

  const scrollServices = (direction: "left" | "right") => {
    if (servicesRef.current) {
      const scrollAmount = 200;
      servicesRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Main Header */}
      <div className="border-b border-gray-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          {/* Logo Section */}
          <div className="flex items-center gap-4">
            <a href="https://smartads.in/" target="_blank" rel="noreferrer" className="shrink-0">
              <img src="/smartadslogo.webp" alt="SmartAds Logo" className="h-auto w-32 md:w-40" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {PRIMARY_NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Search Icon */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5 text-gray-600" />
            </button>

            {/* Phone Number */}
            <a
              href="tel:+919004001000"
              className="hidden lg:flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-gray-900"
            >
              +91 900 400 1000
            </a>

            {/* Login Button */}
            <button className="hidden lg:flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded transition-colors">
              <LogOut className="h-4 w-4" />
              <span>LOGIN</span>
            </button>

            {/* Favorites Icon */}
            <button className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors" aria-label="Favorites">
              <Heart className="h-5 w-5 text-gray-600" />
            </button>

            {/* Free Quote Button */}
            <ContactModal>
              <Button className="hidden sm:flex flex-col items-center justify-center h-12 px-4 bg-orange-500 hover:bg-orange-600 text-white font-bold">
                <span className="text-xs">FREE</span>
                <span>QUOTE</span>
              </Button>
            </ContactModal>

            {/* Mobile Menu Button */}
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Only Header */}
        <div className="md:hidden flex items-center justify-between px-4 py-2 border-t border-gray-100">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="flex items-center justify-center w-10 h-10"
            aria-label="Search"
          >
            <Search className="h-5 w-5 text-gray-600" />
          </button>
          <ContactModal>
            <Button className="flex flex-col items-center justify-center h-10 px-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs">
              <span>FREE</span>
              <span>QUOTE</span>
            </Button>
          </ContactModal>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Services Navigation Bar */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center gap-2">
            {/* Scroll Left Button */}
            <button
              onClick={() => scrollServices("left")}
              className="hidden md:flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-200 transition-colors shrink-0"
              aria-label="Scroll services left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Services Container */}
            <div
              ref={servicesRef}
              className="flex items-center gap-4 overflow-x-auto scrollbar-hide scroll-smooth py-2"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {SERVICES.map((service) => (
                <a
                  key={service.name}
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1 shrink-0 group"
                >
                  <div className="w-14 h-14 rounded-full bg-white border-2 border-gray-200 group-hover:border-orange-500 transition-colors flex items-center justify-center overflow-hidden">
                    {/* Placeholder for service icons - replace with actual images */}
                    <span className="text-xs font-bold text-gray-600 group-hover:text-orange-500">
                      {service.name.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-gray-700 group-hover:text-orange-500 transition-colors">
                    {service.name}
                  </span>
                </a>
              ))}
            </div>

            {/* Scroll Right Button */}
            <button
              onClick={() => scrollServices("right")}
              className="hidden md:flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-200 transition-colors shrink-0"
              aria-label="Scroll services right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-2 max-h-[calc(100dvh-200px)] overflow-y-auto"
        >
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md p-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              {item.label}
            </a>
          ))}
          <div className="border-t border-gray-200 my-2 pt-2">
            <div className="text-xs font-semibold uppercase text-gray-500 px-3 py-1">Tools</div>
            {ACTIVE_PLANNERS.map((tool) => (
              <a
                key={tool.slug}
                href={`#${tool.slug}`}
                onClick={() => setMobileOpen(false)}
                className="block rounded-md p-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                {tool.name}
              </a>
            ))}
          </div>
          <div className="flex gap-3 py-2">
            <Button asChild variant="outline" className="flex-1">
              <a href="tel:+919004001000">
                <Phone className="h-4 w-4 mr-2" />
                Call us
              </a>
            </Button>
            <ContactModal>
              <Button className="flex-1">Get Quote</Button>
            </ContactModal>
          </div>
        </nav>
      )}

      {/* Search Panel (Optional - expand as needed) */}
      {searchOpen && (
        <div className="border-b border-gray-200 bg-white px-4 py-4">
          <div className="mx-auto max-w-7xl">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  );
}
