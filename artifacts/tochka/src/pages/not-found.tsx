import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-5 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Error 404</p>
      <h1 className="font-heading font-black text-[clamp(5rem,20vw,14rem)] uppercase leading-none text-white/5 mb-4">
        Lost.
      </h1>
      <p className="text-white/40 text-sm mb-8 max-w-xs">
        This page doesn't exist. But your next match does — let's get back to it.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-primary text-black hover:bg-white px-8 py-4 font-heading font-bold uppercase tracking-widest text-sm transition-all duration-200 hover:scale-105"
      >
        Back to Home <ArrowRight size={16} />
      </Link>
    </div>
  );
}
