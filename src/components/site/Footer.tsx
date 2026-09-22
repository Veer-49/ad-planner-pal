import { MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="contact"
      className="w-full bg-[#ADD3E3] text-black"
    >
      <div className="mx-auto max-w-[1280px] px-9 py-5">
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.95fr_1.1fr]">

          {/* ================= LEFT : SMART STUDIO ================= */}
          <div className="pr-12 md:border-r md:border-white/50">
            <h3 className="text-[18px] font-semibold tracking-wide">
              SMART STUDIO
            </h3>

            <div className="mt-1 mb-3 h-[2px] w-full bg-[#ff1e2d]" />

            <div className="grid grid-cols-2 gap-x-10">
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
          <div className="px-12 md:border-r md:border-white/50">
            <h3 className="text-[18px] font-semibold tracking-wide">
              GET IN TOUCH
            </h3>

            <div className="mt-1 mb-3 h-[2px] w-[220px] max-w-full bg-[#ff1e2d]" />

            <div className="space-y-0 text-[14px] leading-[1.45]">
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
              href="https://www.google.com/maps?cid=5769108715706480825&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=en-GB&source=embed"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide text-[#ff1e2d] hover:underline"
            >
              <MapPin className="h-[19px] w-[19px] fill-[#ff1e2d] stroke-[#ff1e2d]" />
              OPEN IN GOOGLE MAPS
            </a>
          </div>

          {/* ================= RIGHT : NEWSLETTER ================= */}
          <div className="pl-12">
            <h3 className="text-[18px] font-semibold tracking-wide">
              NEWSLETTER SIGNUP
            </h3>

            <div className="mt-1 mb-3 h-[2px] w-full bg-[#ff1e2d]" />

            <p className="max-w-[420px] text-[15px] font-medium leading-[1.55]">
              By subscribing to our mailing list you will always be
              <br />
              update with the latest news from us.
            </p>

            <div className="mt-8 flex h-[29px] w-full max-w-[420px]">
              <input
                type="email"
                placeholder="your.address@email.com"
                className="min-w-0 flex-1 border border-[#ff1e2d] bg-white px-3 text-[13px] text-black outline-none placeholder:text-gray-500"
              />

              <button
                type="button"
                className="w-[73px] bg-[#ff1e2d] text-[12px] font-semibold text-white hover:bg-[#e81726]"
              >
                JOIN US
              </button>
            </div>

            <p className="mt-3 text-[14px] font-semibold">
              We never spam!
            </p>
          </div>
        </div>
      </div>

      {/* ================= COPYRIGHT ================= */}
      <div className="border-t border-white/40">
        <div className="mx-auto max-w-[1280px] px-9 py-3">
          <p className="text-[11px]">
            © {new Date().getFullYear()} SmartAds. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}