import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const USEFUL_LINKS = [
  { label: "Advertising Train Stations Mumbai India", href: "https://smartads.in/services/media/advertising-train-stations-mumbai-india" },
  { label: "Advertising On Bus Mumbai Delhi India", href: "https://smartads.in/services/media/advertising-on-bus-mumbai-delhi-india" },
  { label: "Airport Advertising Airline Ads", href: "https://smartads.in/services/media/airport-advertising-airline-ads" },
  { label: "Auto Ads Rickshaw Advertising", href: "https://smartads.in/services/media/auto-ads-rickshaw-advertising" },
  { label: "Auto Rickshaw Advertising Branding", href: "https://smartads.in/services/media/auto-rickshaw-advertising-branding" },
  { label: "Best Bus Advertising Mumbai India", href: "https://smartads.in/services/media/best-bus-advertising-mumbai-india" },
  { label: "Best Bus Advertising Rates Mumbai Delhi India", href: "https://smartads.in/services/media/best-bus-advertising-rates-mumbai-delhi-india" },
  { label: "Best Bus Advertising Rates Delhi Mumbai India", href: "https://smartads.in/services/media/best-bus-advertising-rates-delhi-mumbai-india" },
  { label: "Bus Advertising Rates Mumbai India", href: "https://smartads.in/services/media/bus-advertising-rates-mumbai-india" },
  { label: "Bus Advertisement Mumbai Delhi India", href: "https://smartads.in/services/media/bus-advertisement-mumbai-delhi-india" },
  { label: "Bus Advertising Mumbai Delhi India", href: "https://smartads.in/services/media/bus-advertising-mumbai-delhi-india" },
  { label: "Bus Advertising Rates Mumbai Delhi India", href: "https://smartads.in/services/media/bus-advertising-rates-mumbai-delhi-india" },
  { label: "Bus Bench Advertising Mumbai Delhi India", href: "https://smartads.in/services/media/bus-bench-advertising-mumbai-delhi-india" },
  { label: "Bus Shelter Advertising Mumbai Delhi India", href: "https://smartads.in/services/media/bus-shelter-advertising-mumbai-delhi-india" },
  { label: "Bus Shelter Advertising Delhi Mumbai India", href: "https://smartads.in/services/media/bus-shelter-advertising-delhi-mumbai-india" },
  { label: "Bus Stop Ad Mumbai Delhi India", href: "https://smartads.in/services/media/bus-stop-ad-mumbai-delhi-india" },
  { label: "Bus Stop Billboard Mumbai Delhi India", href: "https://smartads.in/services/media/bus-stop-billboard-mumbai-delhi-india" },
  { label: "Bus Stop Branding Mumbai Delhi India", href: "https://smartads.in/services/media/bus-stop-branding-mumbai-delhi-india" },
  { label: "Bus Wrap Advertising Mumbai Delhi India", href: "https://smartads.in/services/media/bus-wrap-advertising-mumbai-delhi-india" },
  { label: "Canter Activity Advertising Mobile Van Ads", href: "https://smartads.in/services/media/canter-activity-advertising-mobile-van-ads" },
  { label: "Cinema Advertising", href: "https://smartads.in/services/media/cinema-advertising" },
  { label: "Cinema Advertising India", href: "https://smartads.in/services/media/cinema-advertising-india" },
  { label: "College Campus Marketing Brand Promotion", href: "https://smartads.in/services/media/college-campus-marketing-brand-promotion" },
  { label: "Cycle Advertising Tricycle", href: "https://smartads.in/services/media/cycle-advertising-tricycle" },
  { label: "Digital Banner Web Banner", href: "https://smartads.in/services/media/digital-banner-web-banner" },
  { label: "Digital Bus Stop Advertising Mumbai Delhi India", href: "https://smartads.in/services/media/digital-bus-stop-advertising-mumbai-delhi-india" },
  { label: "Digital Marketing Solutions Online Advertising", href: "https://smartads.in/services/media/digital-marketing-solutions-online-advertising" },
  { label: "Hotel Advertisement", href: "https://smartads.in/services/media/hotel-advertisement" },
  { label: "In Store Branding In Shop Branding", href: "https://smartads.in/services/media/in-store-branding-in-shop-branding" },
  { label: "Lookwalker Activity", href: "https://smartads.in/services/media/lookwalker-activity" },
  { label: "Magazine Ads Magazine Advertisements", href: "https://smartads.in/services/media/magazine-ads-magazine-advertisements" },
  { label: "Metro Advertising Mumbai Delhi India", href: "https://smartads.in/services/media/metro-advertising-mumbai-delhi-india" },
  { label: "Mobile Shop Branding", href: "https://smartads.in/services/media/mobile-shop-branding" },
  { label: "Mumbai Local Train Advertising Platform Ads", href: "https://smartads.in/services/media/mumbai-local-train-advertising-platform-ads" },
  { label: "Newspaper Advertising Newspaper Ads", href: "https://smartads.in/services/media/newspaper-advertising-newspaper-ads" },
  { label: "No Parking Board Advertising", href: "https://smartads.in/services/media/no-parking-board-advertising" },
  { label: "Non Traditional Advertising", href: "https://smartads.in/services/media/non-traditional-advertising" },
  { label: "Outdoor Advertising Ooh Advertising", href: "https://smartads.in/services/media/outdoor-advertising-ooh-advertising" },
  { label: "Pamphlet Distribution Newspaper Inserts", href: "https://smartads.in/services/media/pamphlet-distribution-newspaper-inserts" },
  { label: "Radio Advertising Fm Radio", href: "https://smartads.in/services/media/radio-advertising-fm-radio" },
  { label: "Railway Advertisement Mumbai India", href: "https://smartads.in/services/media/railway-advertisement-mumbai-india" },
  { label: "Railway Advertising Mumbai India", href: "https://smartads.in/services/media/railway-advertising-mumbai-india" },
  { label: "Train Advertising Mumbai India", href: "https://smartads.in/services/media/train-advertising-mumbai-india" },
  { label: "Train Branding Mumbai India", href: "https://smartads.in/services/media/train-branding-mumbai-india" },
  { label: "Tricycle Advertising Tricycle", href: "https://smartads.in/services/media/tricycle-advertising-tricycle" },
  { label: "Tv Advertising Tv Ads", href: "https://smartads.in/services/media/tv-advertising-tv-ads" },
  { label: "Uber Car Branding", href: "https://smartads.in/services/media/uber-car-branding" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="w-full bg-[var(--footer-background)] text-foreground"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-[1.15fr_0.95fr_1.1fr] xl:gap-0">

          {/* ================= LEFT : SMART STUDIO ================= */}
          <div className="min-w-0 md:pr-6 md:border-r md:border-background/50 xl:pr-10">
            <h3 className="text-[18px] font-semibold tracking-wide">
              SMART STUDIO
            </h3>

            <div className="mt-1 mb-3 h-[2px] w-full bg-[#ff1e2d]" />

            <div className="grid grid-cols-2 gap-x-4">
              <ul className="space-y-[6px] text-[15px] leading-[1.45]">
                <li>
                  <a href="https://smartads.in/" className="hover:text-[#ff1e2d]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/about-us" className="text-[#ff1e2d] hover:text-[#ff1e2d]">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/our-services" className="hover:text-[#ff1e2d]">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/testimonials" className="hover:text-[#ff1e2d]">
                    Testimonials
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/contact-us" className="hover:text-[#ff1e2d]">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/refund-policy" className="hover:text-[#ff1e2d]">
                    Refund Policy
                  </a>
                </li>
                <li>
                  <a href="https://tools.smartads.in/" className="hover:text-[#ff1e2d]">
                    Tools
                  </a>
                </li>
              </ul>

              <ul className="space-y-[6px] text-[15px] leading-[1.45]">
                <li>
                  <a href="/sitemap.xml" className="hover:text-[#ff1e2d]">
                    Sitemap
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/faq" className="hover:text-[#ff1e2d]">
                    FAQ's
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/terms-condition" className="hover:text-[#ff1e2d]">
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/privacy-policy" className="hover:text-[#ff1e2d]">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/blogs" className="hover:text-[#ff1e2d]">
                    Blogs
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/services" className="hover:text-[#ff1e2d]">
                    Services
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/announcements" className="hover:text-[#ff1e2d]">
                    Announcements
                  </a>
                </li>
                <li>
                  <a href="https://smartads.in/showcase" className="hover:text-[#ff1e2d]">
                    Showcase
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* ================= MIDDLE : GET IN TOUCH ================= */}
          <div className="min-w-0 xl:px-8 xl:border-r xl:border-background/50">
            <h3 className="text-[18px] font-semibold tracking-wide">
              GET IN TOUCH
            </h3>

            <div className="mt-1 mb-3 h-[2px] w-[220px] max-w-full bg-[#ff1e2d]" />

            <div className="space-y-1 break-words text-[15px] leading-[1.45]">
              <p>CALL: +91 900 400 1000</p>
              <p>Landline: +91 22 4567 0088</p>
              <p>Email: support@smartads.in</p>

              <p className="mt-6">
                B-21, Star Trade Center,
                <br />
                Chamunda Circle, Borivali (W),
                <br />
                Mumbai - 400092, INDIA.
              </p>
            </div>

            <a
              href="https://maps.app.goo.gl/9RgivzEj8sWFoLpq6"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-[#ff1e2d] hover:underline"
            >
              <MapPin className="h-[19px] w-[19px] fill-[#ff1e2d] stroke-[#ff1e2d]" />
              OPEN IN GOOGLE MAPS
            </a>
          </div>

          {/* ================= RIGHT : NEWSLETTER ================= */}
          <div className="min-w-0 md:col-span-2 xl:col-span-1 xl:pl-8">
            <h3 className="text-[18px] font-semibold tracking-wide">
              NEWSLETTER SIGNUP
            </h3>

            <div className="mt-1 mb-3 h-[2px] w-full bg-[#ff1e2d]" />

            <p className="max-w-[420px] text-[15px] font-medium leading-[1.55]">
              By subscribing to our mailing list you will always be
              <br />
              update with the latest news from us.
            </p>

            <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] w-full max-w-[420px] gap-2">
              <input
                type="email"
                placeholder="your.address@email.com"
                aria-label="Newsletter email"
                className="min-h-11 min-w-0 w-full border border-primary bg-background px-3 text-base text-foreground outline-none placeholder:text-muted-foreground"
              />

              <Button
                type="button"
                className="shrink-0 px-3 text-xs"
              >
                JOIN US
              </Button>
            </div>

            <p className="mt-3 text-[15px] font-semibold">
              We never spam!
            </p>
          </div>
        </div>
      </div>

      <section aria-labelledby="useful-links-heading" className="border-y border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="mb-5 flex items-center gap-2 text-primary">
            <span aria-hidden="true" className="h-px flex-1 bg-primary" />
            <h2 id="useful-links-heading" className="text-sm font-bold tracking-normal text-primary">
              USEFUL LINKS
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-primary" />
          </div>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
            {USEFUL_LINKS.map((link) => (
              <li key={link.href} className="flex min-w-0 items-start gap-2 text-[13px] leading-5">
                <img
                  src="https://smartads.in/_next/static/media/smartads_loading.b7f3aca2.png"
                  alt=""
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                />
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 break-words text-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= COPYRIGHT ================= */}
      <div className="border-t border-white/40">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <p className="text-[11px]">
            © {new Date().getFullYear()} SmartAds. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}