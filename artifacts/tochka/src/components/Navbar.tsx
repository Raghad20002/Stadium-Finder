import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/courts", label: "Courts" },
    { href: "/about", label: "About" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-white/5 py-0"
          : "bg-transparent py-2"
      )}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1 group">
          <span className="font-heading font-bold text-2xl tracking-widest text-white group-hover:text-primary transition-colors duration-300 uppercase">
            Tochka
          </span>
          <span className="w-2 h-2 rounded-full bg-primary ml-1 group-hover:scale-150 transition-transform duration-300" />
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative px-4 py-2 text-xs font-bold tracking-widest uppercase transition-colors duration-200",
                location === link.href
                  ? "text-primary"
                  : "text-white/60 hover:text-white"
              )}
            >
              {location === link.href && (
                <span className="absolute bottom-0 left-4 right-4 h-px bg-primary" />
              )}
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            data-testid="link-book-nav"
            className="ml-4 bg-primary text-black hover:bg-white hover:text-black px-6 py-2 text-xs font-heading font-bold uppercase tracking-widest transition-all duration-200 hover:scale-105"
          >
            Book Now
          </Link>
        </nav>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/5 py-6 px-5 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "block text-sm font-bold tracking-widest uppercase py-3 border-b border-white/5 transition-colors",
                location === link.href ? "text-primary" : "text-white/60"
              )}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            className="mt-4 block text-center bg-primary text-black px-6 py-3 text-sm font-heading font-bold uppercase tracking-widest"
            onClick={() => setMobileMenuOpen(false)}
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}
