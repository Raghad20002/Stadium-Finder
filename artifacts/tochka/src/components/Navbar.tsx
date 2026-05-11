import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/courts", label: "Courts" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      isScrolled
        ? "bg-background/95 backdrop-blur-lg border-b border-border/60"
        : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-18 flex items-center justify-between py-5">
        {/* Wordmark */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-heading font-semibold text-xl tracking-[0.2em] text-white group-hover:text-primary transition-colors duration-300 uppercase">
            Tochka
          </span>
          <span className="text-[8px] font-sans font-medium tracking-widest text-white/30 uppercase self-end mb-0.5 hidden sm:block">
            Padel Club
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className={cn(
                "text-xs font-medium tracking-widest uppercase transition-colors duration-200",
                location === link.href ? "text-white" : "text-white/45 hover:text-white/80"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/booking" data-testid="link-book-nav"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2.5 text-xs font-heading font-semibold uppercase tracking-widest transition-all duration-200 hover:shadow-lg hover:shadow-primary/20">
            Book Now
          </Link>
        </nav>

        <button className="md:hidden text-white/70 hover:text-white p-1 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="button-mobile-menu">
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-xl border-t border-border/40 py-6 px-6 flex flex-col gap-0.5">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className={cn(
                "block py-3 border-b border-border/30 text-sm font-medium tracking-widest uppercase transition-colors",
                location === link.href ? "text-white" : "text-white/45"
              )}
              onClick={() => setMobileMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/booking"
            className="mt-5 block text-center bg-primary text-primary-foreground py-3.5 text-xs font-heading font-semibold uppercase tracking-widest"
            onClick={() => setMobileMenuOpen(false)}>
            Book a Court
          </Link>
        </div>
      )}
    </header>
  );
}
