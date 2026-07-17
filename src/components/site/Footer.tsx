import { Facebook, Twitter, Linkedin, Instagram, Youtube, Send, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="text-2xl font-bold text-white mb-3">
            sm<span className="text-smartads-red">◉</span>rt<span className="text-smartads-red">ads</span>
          </div>
          <p className="text-sm text-slate-400 mb-4">
            India's leading advertising agency. We help brands plan, buy and measure campaigns across every media channel.
          </p>
          <div className="flex gap-3">
            {[Facebook, Twitter, Linkedin, Instagram, Youtube, Send].map((Icon, i) => (
              <a key={i} href="#" className="p-2 rounded-full bg-slate-800 hover:bg-smartads-blue transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Smart Studio</h4>
          <ul className="space-y-2 text-sm">
            {["Home", "About", "Services", "Contact", "Testimonials", "Blog"].map((l) => (
              <li key={l}><a href="#" className="hover:text-white">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Advertising</h4>
          <ul className="space-y-2 text-sm">
            {["Newspaper", "Radio", "Television", "Outdoor", "Digital", "Cinema", "Airport", "Magazine"].map((l) => (
              <li key={l}><a href="#" className="hover:text-white">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> B-21, Star Trade Center, Chamunda Circle, Borivali (W), Mumbai - 400092</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /> +91 9090700970</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" /> info@smartads.in</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs text-slate-500 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} SmartAds. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Refund</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
