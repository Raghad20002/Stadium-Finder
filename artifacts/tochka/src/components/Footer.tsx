import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-heading font-bold text-2xl tracking-wider text-primary uppercase">
                Tochka
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm">
              The place where friends meet. Premium padel club and café blending sport and social life with electric energy.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-bold tracking-wider uppercase mb-4 text-foreground">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/courts" className="hover:text-primary transition-colors">Courts & Pricing</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading font-bold tracking-wider uppercase mb-4 text-foreground">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Riyadh, Saudi Arabia</li>
              <li>info@tochkapadel.com</li>
              <li>Sat–Thu: 6AM–12AM</li>
              <li>Fri: 2PM–12AM</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Tochka Padel Club. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
