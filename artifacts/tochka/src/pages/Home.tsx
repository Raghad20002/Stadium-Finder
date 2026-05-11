import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImg from "@/assets/images/hero.png";
import logoImg from "@assets/image_1778480282329.png";
import court1Img from "@/assets/images/court-1.png";
import court2Img from "@/assets/images/court-2.png";
import court3Img from "@/assets/images/court-3.png";
import court4Img from "@/assets/images/court-4.png";
import { ArrowRight, Check } from "lucide-react";

const COURTS_PREVIEW = [
  { id: "court-1", name: "Court 1", type: "Standard Indoor", price: 80, img: court1Img },
  { id: "court-2", name: "Court 2", type: "Premium Indoor", price: 120, img: court2Img },
  { id: "court-3", name: "Court 3", type: "Outdoor", price: 60, img: court3Img },
  { id: "court-4", name: "Court 4", type: "VIP Indoor", price: 150, img: court4Img },
];

const FEATURES = [
  "4 professional padel courts",
  "Specialty coffee & café",
  "Certified coaching programs",
  "Pro shop & equipment rental",
  "Private locker facilities",
  "Tournament & event hosting",
];

export default function Home() {
  return (
    <Layout>
      {/* ── HERO ── */}
      <section className="relative h-screen flex flex-col overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src={heroImg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <img src={logoImg} alt="Tochka Padel Club" className="w-16 h-16 object-contain mb-10 opacity-90" />
                <span className="rule-yellow" />
                <h1 className="font-heading font-semibold text-[clamp(3.5rem,7vw,6.5rem)] uppercase leading-[0.92] text-white mb-6 tracking-tight">
                  Where Sport<br />Meets <span className="text-primary">Culture.</span>
                </h1>
                <p className="text-white/55 text-base md:text-lg leading-relaxed mb-10 max-w-lg font-light">
                  Tochka is Riyadh's premier padel club and café — a destination built for those who take both their game and their coffee seriously.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/booking" data-testid="link-hero-book"
                    className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 px-7 py-3.5 text-xs font-heading font-semibold uppercase tracking-widest transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-px">
                    Book a Court <ArrowRight size={14} />
                  </Link>
                  <Link href="/courts" data-testid="link-hero-courts"
                    className="inline-flex items-center gap-2.5 border border-white/20 text-white/80 hover:border-white/40 hover:text-white px-7 py-3.5 text-xs font-heading font-semibold uppercase tracking-widest transition-all duration-200">
                    View Courts
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom stat bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative z-10 border-t border-white/8"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-4 divide-x divide-white/8">
              {[
                { value: "4", label: "Courts" },
                { value: "500+", label: "Members" },
                { value: "6", label: "Coaches" },
                { value: "2024", label: "Est." },
              ].map((s) => (
                <div key={s.label} className="py-5 px-6 text-center">
                  <div className="font-heading font-semibold text-xl text-white">{s.value}</div>
                  <div className="text-white/30 text-[10px] uppercase tracking-widest mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── ABOUT SPLIT ── */}
      <section className="flex flex-col lg:flex-row">
        {/* Left — dark */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="bg-background flex-1 flex flex-col justify-center px-8 md:px-14 py-20 lg:py-28"
        >
          <span className="rule-yellow" />
          <h2 className="font-heading font-semibold text-4xl md:text-5xl uppercase leading-tight text-white mb-6 tracking-tight">
            More Than<br />a Club.
          </h2>
          <p className="text-white/50 text-sm leading-relaxed max-w-sm font-light">
            Tochka — точка — is Russian for "point." It's the place on the map where friends meet, games begin, and great coffee is always ready. We built this for people who believe sport and social life belong together.
          </p>
        </motion.div>

        {/* Right — light */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="panel-light flex-1 flex flex-col justify-center px-8 md:px-14 py-20 lg:py-28"
        >
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-6">What's included</p>
          <ul className="space-y-3.5">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-4 h-4 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                  <Check size={9} className="text-primary" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* ── COURTS ── */}
      <section className="bg-background py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="rule-yellow" />
              <h2 className="font-heading font-semibold text-4xl md:text-5xl uppercase leading-tight text-white tracking-tight">
                Our Courts
              </h2>
            </div>
            <Link href="/courts"
              className="hidden md:inline-flex items-center gap-2 text-white/35 hover:text-white text-xs font-medium uppercase tracking-widest transition-colors pb-1">
              All Courts <ArrowRight size={12} />
            </Link>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COURTS_PREVIEW.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-300"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={c.img} alt={c.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <p className="text-white/40 text-[10px] uppercase tracking-wider">{c.type}</p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading font-semibold text-white uppercase text-base tracking-wide">{c.name}</h3>
                    <span className="font-heading font-semibold text-primary text-lg">{c.price} <span className="text-white/25 text-xs font-normal">SAR</span></span>
                  </div>
                  <Link href={`/booking?court=${c.id}`}
                    className="block text-center border border-border/60 text-white/50 hover:border-primary hover:text-primary py-2.5 text-[10px] font-semibold uppercase tracking-widest transition-all duration-200">
                    Reserve
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SPLIT ── */}
      <section className="flex flex-col lg:flex-row min-h-64">
        {/* Left — light */}
        <div className="panel-light flex-1 flex flex-col justify-center px-8 md:px-14 py-16 lg:py-20">
          <span className="rule-yellow" />
          <h2 className="font-heading font-semibold text-4xl md:text-5xl uppercase leading-tight text-gray-900 tracking-tight mb-3">
            Ready to<br />Book?
          </h2>
          <p className="text-gray-400 text-sm font-light leading-relaxed max-w-xs">
            Courts are available daily from 6 AM. Peak-hour slots go fast — secure yours in under two minutes.
          </p>
        </div>

        {/* Right — dark */}
        <div className="bg-background flex-1 flex flex-col justify-center px-8 md:px-14 py-16 lg:py-20 gap-4">
          <Link href="/booking"
            className="inline-flex items-center justify-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-xs font-heading font-semibold uppercase tracking-widest transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-px w-full md:w-auto md:self-start">
            Book a Court <ArrowRight size={14} />
          </Link>
          <Link href="/courts"
            className="inline-flex items-center gap-1.5 text-white/30 hover:text-white text-xs uppercase tracking-widest font-medium transition-colors">
            View all courts & pricing <ArrowRight size={11} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
