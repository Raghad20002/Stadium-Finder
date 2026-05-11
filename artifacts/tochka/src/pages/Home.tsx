import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImg from "@/assets/images/hero.png";
import logoImg from "@assets/image_1778480282329.png";
import court1Img from "@/assets/images/court-1.png";
import court2Img from "@/assets/images/court-2.png";
import court3Img from "@/assets/images/court-3.png";
import court4Img from "@/assets/images/court-4.png";
import { ArrowRight, Zap, Coffee, Users, Star } from "lucide-react";

const COURTS_PREVIEW = [
  { id: "court-1", name: "Court 1", type: "Standard Indoor", price: 80, img: court1Img },
  { id: "court-2", name: "Court 2", type: "Premium Indoor", price: 120, img: court2Img },
  { id: "court-3", name: "Court 3", type: "Outdoor", price: 60, img: court3Img },
  { id: "court-4", name: "Court 4", type: "VIP Indoor", price: 150, img: court4Img },
];

export default function Home() {
  return (
    <Layout>
      {/* ── HERO — full dark with floating white card ── */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Tochka Padel" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-black via-black/75 to-black/40" />
        </div>

        {/* Logo top center */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 flex justify-center pt-28 pb-4"
        >
          <img src={logoImg} alt="Tochka" className="w-20 md:w-28 h-auto drop-shadow-2xl" />
        </motion.div>

        {/* Main content: left-dark text + right-white floating card */}
        <div className="relative z-10 flex-1 flex items-end">
          <div className="w-full max-w-7xl mx-auto px-5 md:px-8 pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
              {/* Left: headline on dark */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="pb-16"
              >
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 mb-6">
                  <Star size={10} className="text-primary fill-primary" />
                  <span className="text-primary text-xs font-bold tracking-widest uppercase">Riyadh's #1 Padel Club</span>
                </div>

                <h1 className="font-heading font-black uppercase leading-[0.88] tracking-tight text-white">
                  <span className="block text-[clamp(4rem,11vw,9rem)]">Find</span>
                  <span className="block text-[clamp(4rem,11vw,9rem)] text-primary">Your</span>
                  <span className="block text-[clamp(4rem,11vw,9rem)]">Point.</span>
                </h1>
              </motion.div>

              {/* Right: white floating card rising from bottom */}
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="bg-white text-black p-8 md:p-10 self-end"
              >
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Padel. Coffee. Community. The exact spot on the map where sport and social life collide — and where you always come back.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <Link href="/booking" data-testid="link-hero-book"
                    className="flex-1 text-center bg-black text-white hover:bg-secondary px-6 py-3.5 font-heading font-bold uppercase tracking-widest text-xs transition-all duration-200 inline-flex items-center justify-center gap-2">
                    Book a Court <ArrowRight size={14} />
                  </Link>
                  <Link href="/courts" data-testid="link-hero-courts"
                    className="flex-1 text-center border border-black text-black hover:bg-black hover:text-white px-6 py-3.5 font-heading font-bold uppercase tracking-widest text-xs transition-all duration-200">
                    See Courts
                  </Link>
                </div>
                {/* Mini stats */}
                <div className="grid grid-cols-3 divide-x divide-gray-100 border-t border-gray-100 pt-5">
                  {[{ v: "4", l: "Courts" }, { v: "500+", l: "Members" }, { v: "6", l: "Coaches" }].map((s) => (
                    <div key={s.l} className="text-center px-2">
                      <div className="font-heading font-black text-2xl text-black">{s.v}</div>
                      <div className="text-gray-400 text-xs uppercase tracking-wider">{s.l}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STORY — split panel: left white / right dark ── */}
      <section className="flex flex-col lg:flex-row min-h-[500px]">
        {/* Left: white */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white flex-1 flex flex-col justify-center p-10 md:p-16"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Our Story</p>
          <h2 className="font-heading font-black text-5xl md:text-6xl uppercase leading-tight text-black mb-6">
            More than<br />a <span className="text-secondary">Club.</span>
          </h2>
          <p className="text-gray-500 leading-relaxed max-w-sm">
            Tochka — точка — is Russian for "point." The precise spot on the map. We built this for the generation that plays hard, drinks good coffee, and lives at full intensity.
          </p>
        </motion.div>

        {/* Right: dark with feature grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-background flex-1 p-10 md:p-16 flex flex-col justify-center"
        >
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Zap, title: "4 Pro Courts", desc: "Built for performance", color: "bg-primary text-black" },
              { icon: Coffee, title: "Specialty Café", desc: "World-class coffee", color: "bg-white text-black" },
              { icon: Users, title: "Community", desc: "500+ active members", color: "bg-white/5 text-white border border-white/10" },
              { icon: Star, title: "Pro Coaching", desc: "All skill levels", color: "bg-secondary text-white" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className={`${item.color} p-5`}
                >
                  <Icon size={20} className="mb-3" />
                  <div className="font-heading font-bold uppercase text-sm">{item.title}</div>
                  <div className="text-xs opacity-50 mt-0.5">{item.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ── COURTS — dark bg with white court cards ── */}
      <section className="bg-background py-20 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">The Courts</p>
              <h2 className="font-heading font-black text-5xl md:text-6xl uppercase leading-tight text-white">
                Pick Your<br />Arena.
              </h2>
            </div>
            <Link href="/courts" className="inline-flex items-center gap-2 text-white/40 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">
              View All <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COURTS_PREVIEW.map((court, i) => (
              <motion.div
                key={court.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white text-black group overflow-hidden"
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={court.img} alt={court.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-heading font-bold uppercase text-black text-lg">{court.name}</h3>
                    <span className="font-heading font-black text-black text-xl">{court.price}<span className="text-xs text-gray-400 font-normal"> SAR</span></span>
                  </div>
                  <p className="text-gray-400 text-xs uppercase tracking-wider mb-4">{court.type}</p>
                  <Link
                    href={`/booking?court=${court.id}`}
                    className="block text-center bg-black text-white hover:bg-primary hover:text-black py-2.5 text-xs font-heading font-bold uppercase tracking-widest transition-all duration-200"
                  >
                    Book
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA — split: left dark / right white ── */}
      <section className="flex flex-col lg:flex-row min-h-64">
        {/* Left: dark with text */}
        <div className="bg-background flex-1 flex items-center px-10 md:px-16 py-16">
          <div>
            <h2 className="font-heading font-black text-5xl md:text-6xl uppercase leading-tight text-white">
              Ready to<br /><span className="text-primary">Play?</span>
            </h2>
            <p className="text-white/40 mt-3 text-sm">Courts fill up fast — especially evenings.</p>
          </div>
        </div>

        {/* Right: white with CTA */}
        <div className="bg-white flex-1 flex flex-col items-center justify-center px-10 md:px-16 py-16 gap-6">
          <Link
            href="/booking"
            className="w-full max-w-xs text-center bg-black text-white hover:bg-secondary px-8 py-5 font-heading font-bold uppercase tracking-widest text-sm transition-all duration-200 hover:scale-105 inline-flex items-center justify-center gap-2"
          >
            Book a Court <ArrowRight size={16} />
          </Link>
          <Link href="/courts" className="text-gray-400 hover:text-black text-xs font-bold uppercase tracking-widest transition-colors">
            See All Courts →
          </Link>
        </div>
      </section>
    </Layout>
  );
}
