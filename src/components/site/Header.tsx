import { useEffect, useState } from "react";
import { Menu, X, Phone, Search, LogIn, Heart } from "lucide-react";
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
  { label: "BTL", href: "traditional", icon: "https://smartads.in/_next/static/media/Non%20Traditional.12d440ab.png", redIcon: "https://smartads.in/_next/static/media/Non%20Traditional_Red.32baf2aa.png" },
  { label: "Digital", href: "digital", icon: "https://smartads.in/_next/static/media/Digital.7e237186.png", redIcon: "https://smartads.in/_next/static/media/Digital_Red.d0f037c6.png" },
  { label: "Outdoor", href: "outdoor", icon: "https://smartads.in/_next/static/media/Outdoor.b0b75216.png", redIcon: "https://smartads.in/_next/static/media/Outdoor_Red.649b6266.png" },
  { label: "Magazine", href: "magazine", icon: "https://smartads.in/_next/static/media/Magazine.928c7e47.png", redIcon: "https://smartads.in/_next/static/media/Magazine_Red.d22108e0.png" },
  { label: "Newspaper", href: "newspaper", icon: "https://smartads.in/_next/static/media/Newspaper.68345aea.png", redIcon: "https://smartads.in/_next/static/media/Newspaper_Red.f71922f3.png" },
  { label: "Radio", href: "radio", icon: "https://smartads.in/_next/static/media/Radio.672d6339.png", redIcon: "https://smartads.in/_next/static/media/Radio_Red.89895858.png" },
  { label: "Television", href: "television", icon: "https://smartads.in/_next/static/media/Television.aa417016.png", redIcon: "https://smartads.in/_next/static/media/Television_Red.aefef557.png" },
  { label: "Cinema", href: "cinema", icon: "https://smartads.in/_next/static/media/Cinema.73317a8d.png", redIcon: "https://smartads.in/_next/static/media/Cinema_Red.79f1319b.png" },
  { label: "Airline", href: "airline", icon: "https://smartads.in/_next/static/media/Airline.0a036893.png", redIcon: "https://smartads.in/_next/static/media/Airline_Red.798f29a9.png" },
  { label: "Airport", href: "airport", icon: "https://smartads.in/_next/static/media/Airport.a4b6eafd.png", redIcon: "https://smartads.in/_next/static/media/Airport_Red.29703a05.png" },
  { label: "Media Production", href: "media-production", icon: "https://smartads.in/_next/static/media/Media%20Production.9d486fd2.png", redIcon: "https://smartads.in/_next/static/media/Media%20Production_Red.296ac9aa.png" },
];

export function Header({ activeTool: initialTool }: { activeTool?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentTool, setCurrentTool] = useState(initialTool || "");
  const [isScrolled, setIsScrolled] = useState(false);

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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeTool = getTool(currentTool);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-smartads-blue shadow-sm">
      {/* Top Header Bar */}
      <div className="mx-auto flex min-h-[95px] max-w-7xl items-center justify-between gap-6 px-4 lg:px-6">
        <a href="#" aria-label="SmartAds home" className="flex w-[195px] shrink-0 items-center">
          <img
            src="https://smartads.in/smartadslogo.png"
            alt="SmartAds"
            className="h-auto w-full"
          />
        </a>

        <nav aria-label="Main navigation" className="hidden flex-1 items-center gap-10 lg:flex">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[20px] font-bold text-white transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex h-[81px] items-center justify-end gap-3 bg-[#ADC9DA] px-8 lg:gap-4 lg:px-8">
          {/* Search Icon */}
          <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[11px] bg-white">
            <Search className="h-5 w-5 text-smartads-blue" />
          </div>

          {/* Phone Number */}
          <a
            href="tel:+919004001000"
            aria-label="Call SmartAds at +91 900 400 1000"
            className="hidden items-center gap-2 text-[13px] font-bold text-white md:flex"
          >
            <Phone className="h-4 w-4" />
            <span>+91 900 400 1000</span>
          </a>

          {/* Login Icon + Text */}
          <div className="hidden items-center gap-2 md:flex">
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[11px] bg-white">
              <LogIn className="h-5 w-5 text-smartads-blue" />
            </div>
            <span className="text-[13px] font-bold text-white">LOGIN</span>
          </div>

          {/* Heart Icon */}
          <div className="hidden h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[11px] bg-white md:flex">
            <Heart className="h-5 w-5 text-smartads-blue" />
          </div>

          {/* Free Quote Button */}
          <a
            href="https://smartads.in/contact-us"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[13px] bg-[#f32f38] px-4 py-2 text-center text-[13px] font-extrabold text-white shadow-[0_4px_6px_rgba(0,0,0,0.35)] hover:bg-red-700 inline-block"
          >
            FREE<br />QUOTE
          </a>

          {/* Menu Icon */}
          <button
            type="button"
            className="ml-5 flex h-[32px] w-[32px] shrink-0 items-center justify-center bg-transparent text-white hover:bg-white/10 lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-background px-4 py-3 lg:hidden">
          <div className="grid gap-1">
            {PRIMARY_NAV.map((item) => (
              <a key={item.label} href={item.href} className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted">
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-2 border-t border-border pt-2">
            <p className="px-3 py-1 text-xs font-bold uppercase text-muted-foreground">Planning tools</p>
            <div className="grid gap-1">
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

      {/* Services Navigation Bar */}
      <nav aria-label="SmartAds services" className="border-t border-border/70 bg-background transition-all duration-300">
        <div className="mx-auto flex max-w-7xl overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:px-6">
          {SERVICE_NAV.map(({ label, href, icon, redIcon }) => (
            <a
              key={label}
              href={`https://smartads.in/services/${href}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-1 flex-col items-center justify-center gap-1 border-r border-border px-2 py-2 text-center last:border-r-0 hover:bg-smartads-blue-soft transition-all duration-300 ${
                isScrolled ? 'min-w-[100px] py-1' : 'min-w-[108px] py-2'
              }`}
            >
              {!isScrolled && (
                <span className="relative flex h-[60px] w-[60px] items-center justify-center">
                  <img
                    src={icon}
                    alt={`${label} icon`}
                    className="absolute inset-0 h-[60px] w-[60px] object-contain transition-opacity duration-150"
                  />
                  <img
                    src={redIcon}
                    alt={`${label} icon`}
                    className="absolute inset-0 h-[60px] w-[60px] object-contain opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </span>
              )}
              <span className={`flex items-center justify-center font-bold text-black ${
                isScrolled ? 'h-[30px] text-[14px]' : 'h-[25px] text-[15px]'
              }`}>
                {label}
              </span>
              <span className="flex h-[15px] w-[100px] items-center justify-center">
                <img
                  src="https://smartads.in/_next/static/media/Popup%20Click.80e793ae.png"
                  alt=""
                  className="h-[15px] w-[100px] object-contain"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}