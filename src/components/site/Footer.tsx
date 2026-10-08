import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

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
              <ul className="space-y-[6px] text-[14px] leading-[1.45]">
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

              <ul className="space-y-[6px] text-[14px] leading-[1.45]">
                <li>
                  <a href="#" className="hover:text-[#ff1e2d]">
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

            <div className="space-y-1 break-words text-[14px] leading-[1.45]">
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

            <p className="mt-3 text-[14px] font-semibold">
              We never spam!
            </p>
          </div>
        </div>
      </div>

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