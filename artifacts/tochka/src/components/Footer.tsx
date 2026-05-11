import { Link } from "wouter";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-background border-t border-border/50">
      {/* Marquee band */}
      <div className="overflow-hidden border-b border-border/30 py-3.5">
        <div className="animate-marquee">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-5 px-5 text-white/20 font-heading text-xs tracking-[0.25em] uppercase">
              Tochka Padel Club <span className="text-primary text-[6px]">◆</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-block mb-5">
              <span className="font-heading font-semibold text-lg tracking-[0.2em] text-white uppercase">Tochka</span>
            </Link>
            <p className="text-white/35 text-sm leading-relaxed max-w-xs">
              A premium padel club and café in the heart of Riyadh — where sport and social life converge.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3 md:col-start-6">
            <h5 className="text-white/25 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4">Navigate</h5>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/courts", label: "Courts & Pricing" },
                { href: "/booking", label: "Book a Court" },
                { href: "/about", label: "About" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/45 hover:text-white text-sm transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h5 className="text-white/25 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4">Contact</h5>
            <ul className="space-y-2.5 text-sm text-white/45">
              <li>Al Olaya District, Riyadh</li>
              <li>Saudi Arabia</li>
              <li className="pt-1">info@tochkapadel.com</li>
              <li className="pt-1 text-white/25 text-xs">
                Sat – Thu: 6 AM – 12 AM<br />Fri: 2 PM – 12 AM
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/30 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-white/20">
          <p>&copy; {year} Tochka Padel Club. All rights reserved.</p>
          <div className="flex gap-5">
            {["Instagram", "Twitter", "TikTok"].map((s) => (
              <a key={s} href="#" className="hover:text-white/50 transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
