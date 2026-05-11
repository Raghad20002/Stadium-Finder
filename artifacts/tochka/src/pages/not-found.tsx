import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-6 text-center">
      <span className="rule-yellow mx-auto" />
      <p className="text-[10px] font-semibold uppercase tracking-widest text-white/25 mb-4">Error 404</p>
      <h1 className="font-heading font-semibold text-[clamp(6rem,20vw,14rem)] uppercase leading-none text-white/5 mb-6">
        Lost.
      </h1>
      <p className="text-white/35 text-sm font-light mb-8 max-w-xs leading-relaxed">
        This page doesn't exist. But your next court session does — let's get back to it.
      </p>
      <Link href="/"
        className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 px-7 py-3.5 text-xs font-heading font-semibold uppercase tracking-widest transition-all duration-200 hover:-translate-y-px">
        Back to Home <ArrowRight size={13} />
      </Link>
    </div>
  );
}
