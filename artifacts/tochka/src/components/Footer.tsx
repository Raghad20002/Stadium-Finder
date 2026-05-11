import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5">
      {/* Top bar */}
      <div className="bg-primary py-4 overflow-hidden relative">
        <div className="animate-marquee whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-6 px-6 text-black font-heading font-bold uppercase text-sm tracking-widest">
              Tochka Padel Club <span className="text-black/40">•</span> Book Your Court <span className="text-black/40">•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span className="font-heading font-bold text-3xl tracking-widest text-white uppercase">Tochka</span>
              <span className="w-2 h-2 rounded-full bg-primary ml-1" />
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              The place where friends meet. Premium padel and coffee — blending sport with social life.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-5">Navigate</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="text-white/60 hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/courts" className="text-white/60 hover:text-primary transition-colors">Courts & Pricing</Link></li>
              <li><Link href="/booking" className="text-white/60 hover:text-primary transition-colors">Book a Court</Link></li>
              <li><Link href="/about" className="text-white/60 hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-5">Find Us</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>Al Olaya District, Riyadh</li>
              <li>info@tochkapadel.com</li>
              <li>Sat–Thu: 6AM – 12AM</li>
              <li>Fri: 2PM – 12AM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/25">
          <p>&copy; {new Date().getFullYear()} Tochka Padel Club. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
