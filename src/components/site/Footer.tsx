import { Facebook, Twitter, Linkedin, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="relative border-t border-border bg-smartads-blue text-foreground">
      <div className="relative mx-auto max-w-7xl px-4 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <div className="mb-4">
            <img src="/smartadslogo.webp" alt="SmartAds Logo" className="h-12 w-auto" />
          </div>
          <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
            India's leading media systems studio. We plan, buy and measure campaigns across every channel with an engineer's precision.
          </p>
          <div className="flex gap-2">
            {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full border border-smartads-blue-dark/20 bg-background/50 hover:border-primary hover:text-primary transition-colors"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 text-xs font-bold uppercase text-smartads-blue-dark">Company</div>
          <ul className="space-y-2.5 text-sm">
            {["Home", "About", "Services", "Contact", "Testimonials", "Blog"].map((l) => (
              <li key={l}><a href="#" className="text-muted-foreground hover:text-primary transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-4 text-xs font-bold uppercase text-smartads-blue-dark">Services</div>
          <ul className="space-y-2.5 text-sm">
            {["Newspaper", "Radio", "Television", "Outdoor", "Digital", "Cinema", "Airport", "Magazine"].map((l) => (
              <li key={l}><a href="#" className="text-muted-foreground hover:text-primary transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-4 text-xs font-bold uppercase text-smartads-blue-dark">Contact</div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2.5"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" /> B-21, Star Trade Center, Chamunda Circle, Borivali (W), Mumbai — 400092</li>
            <li className="flex gap-2.5"><Phone className="h-4 w-4 shrink-0 text-primary" /> <span>9004001000</span></li>
            <li className="flex gap-2.5"><Mail className="h-4 w-4 shrink-0 text-primary" /> info@smartads.in</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs font-medium text-muted-foreground">
          <span>© {new Date().getFullYear()} SmartAds. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
