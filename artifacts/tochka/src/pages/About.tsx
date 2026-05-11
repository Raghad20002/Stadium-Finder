import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock, MapPin, ShoppingBag, Coffee, Dumbbell, BookOpen } from "lucide-react";

const AMENITIES = [
  { icon: Coffee, title: "Specialty Café", desc: "Single-origin coffee by in-house baristas." },
  { icon: ShoppingBag, title: "Pro Shop", desc: "Premium rentals and padel gear." },
  { icon: Dumbbell, title: "Coaching", desc: "6 certified coaches, all levels welcome." },
  { icon: BookOpen, title: "Locker Rooms", desc: "Full facilities with showers." },
];

export default function About() {
  return (
    <Layout>
      {/* Header — split dark / white */}
      <section className="flex flex-col lg:flex-row min-h-64 pt-16">
        <div className="bg-background flex-1 flex items-end pb-10 px-8 md:px-12 pt-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Our Club</p>
            <h1 className="font-heading font-black text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.9] text-white">
              The<br /><span className="text-primary">Point.</span>
            </h1>
          </div>
        </div>
        <div className="bg-white flex-1 flex items-end pb-10 px-8 md:px-12 pt-10 lg:pt-20">
          <p className="text-gray-400 leading-relaxed max-w-sm">
            Tochka — точка — is Russian for "point." The spot on the map where sport, coffee, and community converge.
          </p>
        </div>
      </section>

      {/* Story — dark bg, white content card centered */}
      <section className="bg-background py-20 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* White story card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 md:p-12"
            >
              <h2 className="font-heading font-black text-4xl uppercase text-black mb-6">
                Where It<br />All <span className="text-secondary">Begins.</span>
              </h2>
              <div className="space-y-4 text-gray-500 text-sm leading-relaxed">
                <p>We built Tochka for the generation that plays hard, drinks good coffee, and knows that the best moments happen with people who share your energy.</p>
                <p>Padel is the perfect sport for this era — fast, social, and insanely fun. Pair it with specialty coffee and a crew you trust, and you've found your point.</p>
                <p className="text-black font-semibold">Tochka — where it starts. Where you come back.</p>
              </div>
            </motion.div>

            {/* Stats grid — dark cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { v: "4", l: "Pro Courts", bg: "bg-primary text-black" },
                { v: "500+", l: "Members", bg: "bg-white text-black" },
                { v: "6", l: "Coaches", bg: "bg-white/5 text-white border border-white/10" },
                { v: "2024", l: "Founded", bg: "bg-secondary text-white" },
              ].map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={`${s.bg} p-8 flex flex-col justify-between min-h-36`}
                >
                  <div className="font-heading font-black text-4xl md:text-5xl">{s.v}</div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-50">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Amenities — white bg with dark feature cards */}
      <section className="bg-white py-20 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">What We Offer</p>
              <h2 className="font-heading font-black text-5xl uppercase text-black">
                Club<br />Amenities.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AMENITIES.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-black text-white p-8 group hover:bg-secondary transition-colors duration-300"
                >
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center mb-5 text-primary group-hover:border-white/30 group-hover:text-white transition-colors duration-300">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-heading font-bold uppercase text-base mb-2">{a.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed group-hover:text-white/60 transition-colors">{a.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hours + Location — split dark/white */}
      <section className="flex flex-col lg:flex-row">
        {/* Left: dark — hours */}
        <div className="bg-background flex-1 px-8 md:px-12 py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-6">
              <Clock size={18} className="text-primary" />
              <h2 className="font-heading font-black text-3xl uppercase text-white">Hours</h2>
            </div>
            <div className="space-y-0 divide-y divide-white/5">
              {[
                { days: "Saturday – Thursday", hours: "6:00 AM – 12:00 AM" },
                { days: "Friday", hours: "2:00 PM – 12:00 AM" },
              ].map((h) => (
                <div key={h.days} className="flex justify-between items-center py-4">
                  <span className="text-white/60 text-sm">{h.days}</span>
                  <span className="font-heading font-bold text-primary text-sm">{h.hours}</span>
                </div>
              ))}
            </div>
            <p className="text-white/20 text-xs mt-4">Last booking accepted 1 hour before closing.</p>
          </motion.div>
        </div>

        {/* Right: white — location */}
        <div className="bg-white flex-1 px-8 md:px-12 py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div className="flex items-center gap-2 mb-6">
              <MapPin size={18} className="text-secondary" />
              <h2 className="font-heading font-black text-3xl uppercase text-black">Location</h2>
            </div>
            <div className="space-y-2 mb-5">
              <p className="font-bold text-black">Tochka Padel Club</p>
              <p className="text-gray-400 text-sm">Al Olaya District, Riyadh</p>
              <p className="text-gray-400 text-sm">Saudi Arabia — 12244</p>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-1">
              <p className="text-sm font-semibold text-black">+966 11 XXX XXXX</p>
              <p className="text-gray-400 text-sm">info@tochkapadel.com</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA — dark left / white right */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-background flex-1 flex items-center px-8 md:px-12 py-16">
          <h2 className="font-heading font-black text-5xl uppercase text-white leading-tight">
            Let's<br /><span className="text-primary">Play.</span>
          </h2>
        </div>
        <div className="bg-white flex-1 flex items-center px-8 md:px-12 py-16">
          <Link
            href="/booking"
            className="inline-flex items-center gap-3 bg-black text-white hover:bg-secondary px-10 py-5 font-heading font-bold uppercase tracking-widest text-sm transition-all duration-200 hover:scale-105"
          >
            Book a Court <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
