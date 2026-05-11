import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock, MapPin, ShoppingBag, Coffee, Dumbbell, BookOpen } from "lucide-react";

const AMENITIES = [
  { icon: Coffee, title: "Specialty Café", desc: "Single-origin coffee crafted by in-house baristas. The fuel behind every great session." },
  { icon: ShoppingBag, title: "Pro Shop", desc: "Premium racket rentals and padel balls. Arrive empty-handed, leave fully equipped." },
  { icon: Dumbbell, title: "Coaching", desc: "6 certified coaches for all skill levels. Beginners to competitive players." },
  { icon: BookOpen, title: "Locker Rooms", desc: "Full facilities with showers. Leave the office behind entirely." },
];

export default function About() {
  return (
    <Layout>
      {/* Header — dark */}
      <section className="pt-32 pb-16 bg-background px-5 md:px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Our Club</p>
            <h1 className="font-heading font-black text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.9] text-white">
              The<br /><span className="text-primary">Point.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story — white */}
      <section className="light-section py-24 px-5 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading font-black text-5xl md:text-6xl uppercase leading-tight text-black mb-8">
              Where It<br />All <span className="text-secondary">Begins.</span>
            </h2>
            <div className="space-y-4 text-gray-500 leading-relaxed">
              <p>Tochka — точка — is Russian for "point." The precise spot on the map. The moment things start. For us, it's a philosophy.</p>
              <p>We built Tochka for the generation that plays hard, drinks good coffee, and knows that the best moments happen with people who share your energy.</p>
              <p>Padel is the perfect sport for this era — fast, social, and insanely fun. Pair it with specialty coffee and a crew you trust, and you've found your point.</p>
              <p className="text-black font-semibold">Tochka — where it starts. Where you come back.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { v: "4", l: "Pro Courts", dark: true },
              { v: "500+", l: "Members", dark: false },
              { v: "6", l: "Coaches", dark: false },
              { v: "2024", l: "Founded", dark: true },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`p-8 flex flex-col justify-between min-h-36 ${s.dark ? "bg-black text-white" : "bg-primary text-black"}`}
              >
                <div className="font-heading font-black text-4xl md:text-5xl">{s.v}</div>
                <div className="text-sm font-bold uppercase tracking-widest opacity-60">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities — dark */}
      <section className="bg-background py-24 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">What We Offer</p>
            <h2 className="font-heading font-black text-5xl md:text-6xl uppercase text-white mb-12">
              Club<br /><span className="text-white/20">Amenities.</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AMENITIES.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass border border-white/5 p-8 hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary mb-5 group-hover:bg-primary group-hover:text-black transition-all duration-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-heading font-bold uppercase text-white text-xl mb-2">{a.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{a.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hours + Location — white */}
      <section className="light-section py-24 px-5 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-3 mb-6">
              <Clock className="text-secondary" size={24} />
              <h2 className="font-heading font-black text-3xl uppercase text-black">Hours</h2>
            </div>
            <div className="space-y-0 border border-gray-100 divide-y divide-gray-100">
              {[
                { days: "Saturday – Thursday", hours: "6:00 AM – 12:00 AM" },
                { days: "Friday", hours: "2:00 PM – 12:00 AM" },
              ].map((h) => (
                <div key={h.days} className="flex justify-between items-center px-5 py-4">
                  <span className="font-semibold text-sm text-black">{h.days}</span>
                  <span className="font-heading font-bold text-secondary text-sm">{h.hours}</span>
                </div>
              ))}
              <div className="px-5 py-3 bg-gray-50">
                <p className="text-xs text-gray-400">Last booking accepted 1 hour before closing.</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="text-secondary" size={24} />
              <h2 className="font-heading font-black text-3xl uppercase text-black">Location</h2>
            </div>
            <div className="border border-gray-100 p-5 space-y-3">
              <p className="font-bold text-black">Tochka Padel Club</p>
              <p className="text-gray-500 text-sm">Al Olaya District, Riyadh</p>
              <p className="text-gray-500 text-sm">Saudi Arabia — 12244</p>
              <div className="border-t border-gray-100 pt-3 space-y-2">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Contact</p>
                <p className="text-sm font-semibold text-black">+966 11 XXX XXXX</p>
                <p className="text-sm text-gray-500">info@tochkapadel.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA — dark */}
      <section className="bg-background py-24 px-5 md:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="font-heading font-black text-5xl md:text-6xl uppercase text-white">
            Let's <span className="text-primary">Play.</span>
          </h2>
          <Link
            href="/booking"
            className="shrink-0 inline-flex items-center gap-3 bg-primary text-black hover:bg-white px-10 py-5 font-heading font-bold uppercase tracking-widest text-sm transition-all duration-200 hover:scale-105"
          >
            Book a Court <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
