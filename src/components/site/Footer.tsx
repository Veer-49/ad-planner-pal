import { Facebook, Twitter, Linkedin, Instagram, Youtube, Mail, Phone, MapPin, Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="relative border-t border-border bg-background text-foreground">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="grid place-items-center h-8 w-8 rounded-sm bg-primary text-primary-foreground">
              <Terminal className="h-4 w-4" strokeWidth={2.5} />
            </span>
            <div className="leading-none">
              <div className="text-lg font-semibold">smartads<span className="text-primary">/</span>lab</div>
              <div className="mono-label text-muted-foreground mt-0.5">est. 2011 · mumbai</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
            India's leading media systems studio. We plan, buy and measure campaigns across every channel with an engineer's precision.
          </p>
          <div className="flex gap-2">
            {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid place-items-center h-8 w-8 rounded-sm border border-border hover:border-primary hover:text-primary transition-colors"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="mono-label text-primary mb-4">// studio</div>
          <ul className="space-y-2.5 text-sm">
            {["Home", "About", "Services", "Contact", "Testimonials", "Blog"].map((l) => (
              <li key={l}><a href="#" className="text-muted-foreground hover:text-primary transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mono-label text-primary mb-4">// channels</div>
          <ul className="space-y-2.5 text-sm">
            {["Newspaper", "Radio", "Television", "Outdoor", "Digital", "Cinema", "Airport", "Magazine"].map((l) => (
              <li key={l}><a href="#" className="text-muted-foreground hover:text-primary transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mono-label text-primary mb-4">// contact</div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2.5"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" /> B-21, Star Trade Center, Chamunda Circle, Borivali (W), Mumbai — 400092</li>
            <li className="flex gap-2.5"><Phone className="h-4 w-4 shrink-0 text-primary" /> <span className="font-mono">+91 90907·00970</span></li>
            <li className="flex gap-2.5"><Mail className="h-4 w-4 shrink-0 text-primary" /> info@smartads.in</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-4 mono-label text-muted-foreground flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} smartads/lab · all rights reserved</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Refund</a>
            <a href="#" className="hover:text-primary">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
