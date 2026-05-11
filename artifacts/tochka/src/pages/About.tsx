import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock, MapPin, ShoppingBag, Coffee, Dumbbell, BookOpen } from "lucide-react";

const AMENITIES = [
  { icon: Coffee, title: "Specialty Café", desc: "Single-origin beans, crafted by professional baristas. Open before, during, and after hours." },
  { icon: ShoppingBag, title: "Pro Shop", desc: "Premium racket rentals and padel balls. Arrive ready to play — no equipment required." },
  { icon: Dumbbell, title: "Coaching Programs", desc: "Certified coaches for all skill levels. From introductory sessions to competitive training." },
  { icon: BookOpen, title: "Locker Rooms", desc: "Full facilities with showers and secure lockers. Come straight from work — leave ready for anything." },
];

export default function About() {
  return (
    <Layout>
      {/* Page header — split */}
      <section className="flex flex-col lg:flex-row border-b border-border/40">
        <div className="bg-background flex-1 flex items-end pb-12 px-8 md:px-14 pt-28">
          <div>
            <span className="rule-yellow" />
            <h1 className="font-heading font-semibold text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.9] text-white tracking-tight">
              The<br /><span className="text-primary">Club.</span>
            </h1>
          </div>
        </div>
        <div className="panel-light flex-1 flex items-end pb-12 px-8 md:px-14 pt-12 lg:pt-28">
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm font-light">
            Tochka was built for a simple idea — that great sport and great coffee belong in the same place. A premium destination in Riyadh designed around quality, community, and performance.
          </p>
        </div>
      </section>

      {/* Story — dark bg */}
      <section className="bg-background py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Story block — light card on dark */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border/50 p-8 md:p-12"
            >
              <span className="rule-yellow" />
              <h2 className="font-heading font-semibold text-3xl uppercase text-white tracking-tight mb-5 leading-tight">
                Where Every<br />Session Begins.
              </h2>
              <div className="space-y-4 text-white/45 text-sm leading-relaxed font-light">
                <p>Tochka — точка — is Russian for "point." The word represents precision, purpose, and place — the exact spot on the map that matters.</p>
                <p>We launched Tochka in Riyadh with one goal: to build a padel club that takes both the sport and the experience around it seriously. Professional courts, specialty coffee, and a community worth coming back to.</p>
                <p className="text-white/70 font-normal">Tochka is where it starts. And where you always return.</p>
              </div>
            </motion.div>

            {/* Stats — 2×2 grid on dark */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "4", l: "Professional Courts", accent: true },
                { v: "500+", l: "Active Members", accent: false },
                { v: "6", l: "Certified Coaches", accent: false },
                { v: "2024", l: "Year Founded", accent: false },
              ].map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className={`border p-8 flex flex-col justify-between min-h-36 ${s.accent ? "border-primary/30 bg-primary/6" : "border-border/50 bg-card"}`}
                >
                  <span className={`font-heading font-semibold text-4xl md:text-5xl leading-none ${s.accent ? "text-primary" : "text-white"}`}>{s.v}</span>
                  <span className="text-white/30 text-[10px] uppercase tracking-widest font-medium">{s.l}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Amenities — light bg */}
      <section className="panel-light py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="rule-yellow" />
            <h2 className="font-heading font-semibold text-4xl uppercase text-gray-900 tracking-tight">
              Club Amenities
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {AMENITIES.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                  className="bg-white p-8 group hover:bg-gray-900 transition-colors duration-300"
                >
                  <div className="w-9 h-9 border border-gray-100 group-hover:border-white/10 flex items-center justify-center mb-6 text-gray-400 group-hover:text-primary transition-colors duration-300">
                    <Icon size={17} />
                  </div>
                  <h3 className="font-heading font-semibold uppercase text-sm text-gray-900 group-hover:text-white mb-2.5 transition-colors duration-300 tracking-wide">
                    {a.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed font-light group-hover:text-white/40 transition-colors duration-300">
                    {a.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hours + Location — split */}
      <section className="flex flex-col lg:flex-row border-t border-border/30">
        {/* Dark — hours */}
        <div className="bg-background flex-1 px-8 md:px-14 py-16">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2.5 mb-8">
              <Clock size={15} className="text-primary" />
              <h2 className="font-heading font-semibold text-2xl uppercase text-white tracking-wide">Opening Hours</h2>
            </div>
            <div className="divide-y divide-border/40 mb-5">
              {[
                { d: "Saturday – Thursday", h: "6:00 AM – 12:00 AM" },
                { d: "Friday", h: "2:00 PM – 12:00 AM" },
              ].map((row) => (
                <div key={row.d} className="flex justify-between items-center py-4">
                  <span className="text-white/50 text-sm font-light">{row.d}</span>
                  <span className="font-heading font-semibold text-sm text-primary tracking-wide">{row.h}</span>
                </div>
              ))}
            </div>
            <p className="text-white/20 text-xs font-light">Last booking accepted one hour before closing time.</p>
          </motion.div>
        </div>

        {/* Light — location */}
        <div className="panel-light flex-1 px-8 md:px-14 py-16">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div className="flex items-center gap-2.5 mb-8">
              <MapPin size={15} className="text-secondary" />
              <h2 className="font-heading font-semibold text-2xl uppercase text-gray-900 tracking-wide">Location</h2>
            </div>
            <div className="space-y-1 mb-6">
              <p className="font-semibold text-gray-900 text-sm">Tochka Padel Club</p>
              <p className="text-gray-400 text-sm font-light">Al Olaya District, Riyadh</p>
              <p className="text-gray-400 text-sm font-light">Kingdom of Saudi Arabia</p>
            </div>
            <div className="border-t border-gray-100 pt-5 space-y-1.5">
              <p className="text-gray-900 text-sm font-medium">+966 11 XXX XXXX</p>
              <p className="text-gray-400 text-sm font-light">info@tochkapadel.com</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA — split */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-background flex-1 flex items-center px-8 md:px-14 py-16 lg:py-20">
          <div>
            <span className="rule-yellow" />
            <h2 className="font-heading font-semibold text-4xl uppercase text-white tracking-tight leading-tight">
              Let's Play.
            </h2>
          </div>
        </div>
        <div className="panel-light flex-1 flex items-center px-8 md:px-14 py-16 lg:py-20">
          <Link href="/booking"
            className="inline-flex items-center gap-2.5 bg-gray-900 text-white hover:bg-primary hover:text-primary-foreground px-8 py-4 text-xs font-heading font-semibold uppercase tracking-widest transition-all duration-200 hover:-translate-y-px">
            Book a Court <ArrowRight size={13} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
