import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImg from "@/assets/images/hero.png";
import logoImg from "@assets/image_1778480282329.png";
import { ArrowRight, Zap, Coffee, Users, Star } from "lucide-react";

const STATS = [
  { value: "4", label: "Pro Courts" },
  { value: "500+", label: "Members" },
  { value: "6", label: "Coaches" },
  { value: "24/7", label: "Vibes" },
];

export default function Home() {
  return (
    <Layout>
      {/* ── HERO — dark ── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden grain">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Tochka Padel"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
        </div>

        {/* Floating logo top center */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute top-24 left-1/2 -translate-x-1/2 z-10"
        >
          <img src={logoImg} alt="Tochka" className="w-24 md:w-32 h-auto drop-shadow-2xl" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 pb-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 mb-6">
              <Star size={12} className="text-primary fill-primary" />
              <span className="text-primary text-xs font-bold tracking-widest uppercase">Riyadh's #1 Padel Club</span>
            </div>

            <h1 className="font-heading font-black uppercase leading-[0.9] tracking-tight text-white mb-6">
              <span className="block text-[clamp(4rem,12vw,10rem)]">Find</span>
              <span className="block text-[clamp(4rem,12vw,10rem)] text-primary">Your</span>
              <span className="block text-[clamp(4rem,12vw,10rem)]">Point.</span>
            </h1>

            <p className="text-white/50 max-w-md text-base mb-10 leading-relaxed">
              Padel. Coffee. Community. The spot where every session starts — and where you always come back.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/booking"
                data-testid="link-hero-book"
                className="inline-flex items-center gap-2 bg-primary text-black px-7 py-4 font-heading font-bold uppercase tracking-widest text-sm hover:bg-white transition-all duration-200 hover:scale-105"
              >
                Book a Court <ArrowRight size={16} />
              </Link>
              <Link
                href="/courts"
                data-testid="link-hero-courts"
                className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white px-7 py-4 font-heading font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
              >
                See Courts
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats bar pinned to bottom of hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative z-10 bg-white/5 backdrop-blur-xl border-t border-white/5"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-4 divide-x divide-white/5">
            {STATS.map((s) => (
              <div key={s.label} className="py-5 text-center">
                <div className="font-heading font-black text-2xl md:text-3xl text-primary">{s.value}</div>
                <div className="text-white/40 text-xs uppercase tracking-wider mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── WHAT WE ARE — white ── */}
      <section className="light-section py-24 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Our Story</p>
              <h2 className="font-heading font-black text-5xl md:text-6xl uppercase leading-tight mb-6 text-black">
                More than<br />a <span className="text-secondary">Club.</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                Tochka — точка — is Russian for "point." It's the exact spot on the map where everything begins. We built this place for the generation that lives at full intensity.
              </p>
              <p className="text-gray-500 leading-relaxed">
                Premium padel courts. Specialty coffee. Coaches that push you. A community that keeps you coming back. This is your point.
              </p>
            </motion.div>

            {/* Feature cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Zap, title: "Electric Courts", desc: "4 pro courts built for performance and atmosphere", color: "bg-black text-white" },
                { icon: Coffee, title: "Specialty Café", desc: "World-class coffee before, during, and after your match", color: "bg-primary text-black" },
                { icon: Users, title: "Real Community", desc: "500+ active members and growing fast", color: "bg-black text-white" },
                { icon: Star, title: "Pro Coaching", desc: "6 certified coaches for all skill levels", color: "bg-secondary text-white" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className={`${item.color} p-6`}
                  >
                    <Icon size={24} className="mb-3" />
                    <h3 className="font-heading font-bold uppercase text-base mb-1">{item.title}</h3>
                    <p className="text-sm opacity-60 leading-snug">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── COURTS TEASER — dark ── */}
      <section className="bg-background py-24 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">The Courts</p>
              <h2 className="font-heading font-black text-5xl md:text-6xl uppercase leading-tight text-white">
                Pick Your<br />Arena.
              </h2>
            </div>
            <Link href="/courts" className="self-start md:self-auto inline-flex items-center gap-2 text-white/50 hover:text-primary text-sm font-bold uppercase tracking-widest transition-colors">
              View All Courts <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Court 1", type: "Standard Indoor", price: 80 },
              { name: "Court 2", type: "Premium Indoor", price: 120 },
              { name: "Court 3", type: "Outdoor", price: 60 },
              { name: "Court 4", type: "VIP Indoor", price: 150 },
            ].map((court, i) => (
              <motion.div
                key={court.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass rounded-none border border-white/5 p-6 hover:border-primary/40 transition-all duration-300 group"
              >
                <div className="text-4xl font-heading font-black text-white/10 group-hover:text-primary/20 transition-colors mb-4">0{i + 1}</div>
                <h3 className="font-heading font-bold uppercase text-white text-xl mb-1">{court.name}</h3>
                <p className="text-white/40 text-xs uppercase tracking-wider mb-4">{court.type}</p>
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-primary text-xl">{court.price} SAR<span className="text-xs text-white/30 font-normal">/hr</span></span>
                  <Link href={`/booking?court=court-${i + 1}`} className="text-xs font-bold uppercase tracking-wider text-white/30 group-hover:text-primary transition-colors">
                    Book →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA — white ── */}
      <section className="light-section py-24 px-5 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-heading font-black text-5xl md:text-6xl uppercase leading-tight text-black mb-2">
              Ready to <span className="text-secondary">Play?</span>
            </h2>
            <p className="text-gray-500">Courts fill up fast — especially evenings and weekends.</p>
          </div>
          <Link
            href="/booking"
            className="shrink-0 inline-flex items-center gap-3 bg-black text-white hover:bg-secondary px-10 py-5 font-heading font-bold uppercase tracking-widest text-sm transition-all duration-200 hover:scale-105"
          >
            Book Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
