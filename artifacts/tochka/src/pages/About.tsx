import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock, MapPin, ShoppingBag, Coffee, Dumbbell, BookOpen } from "lucide-react";

const AMENITIES = [
  {
    icon: Coffee,
    title: "Specialty Café",
    description: "World-class single-origin coffee crafted by our in-house baristas. Pre-match focus or post-game recovery — we have your cup.",
  },
  {
    icon: ShoppingBag,
    title: "Pro Shop",
    description: "Premium racket rentals and padel balls for purchase. Arrive empty-handed and step onto the court fully equipped.",
  },
  {
    icon: Dumbbell,
    title: "Training Programs",
    description: "Certified coaches for all skill levels — from absolute beginners to competitive players looking to sharpen their edge.",
  },
  {
    icon: BookOpen,
    title: "Locker Rooms",
    description: "Full-service locker facilities with showers. Arrive in your work clothes and leave the office behind entirely.",
  },
];

const HOURS = [
  { days: "Saturday – Thursday", hours: "6:00 AM – 12:00 AM" },
  { days: "Friday", hours: "2:00 PM – 12:00 AM" },
];

export default function About() {
  return (
    <Layout>
      {/* Header */}
      <div className="pt-24 pb-12 bg-background border-b border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tight text-white mb-6">
              About <span className="text-primary">Tochka</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              More than a padel club. Tochka is a place on the map — the point where sport, coffee, and community converge.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight mb-6">
                The <span className="text-secondary">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Tochka — точка — is the Russian word for "point." It represents a precise location on the map, the exact place where things begin. For us, it's more than a name. It's a philosophy.
                </p>
                <p>
                  We built Tochka because we believe that the best moments in life happen at the intersection of passion and community. Padel is a sport that brings people together — on the court and off it. And great coffee fuels those moments.
                </p>
                <p>
                  Our club is designed from the ground up to be the kind of place you want to keep returning to. Where friendships are forged in a five-set tiebreak and celebrated with a perfect espresso. Where the energy is electric and the atmosphere is always welcoming.
                </p>
                <p className="text-foreground font-semibold">
                  Tochka — where it always starts, and where you always come back.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {[
                { label: "Courts", value: "4", desc: "Professional padel courts" },
                { label: "Players", value: "500+", desc: "Active members & regulars" },
                { label: "Coaches", value: "6", desc: "Certified padel professionals" },
                { label: "Est.", value: "2024", desc: "Riyadh, Saudi Arabia" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-center gap-6 bg-card border border-border p-6"
                >
                  <div className="text-4xl md:text-5xl font-heading font-black text-primary shrink-0">{stat.value}</div>
                  <div>
                    <div className="font-heading font-bold uppercase tracking-wide">{stat.label}</div>
                    <div className="text-sm text-muted-foreground">{stat.desc}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight mb-12 text-center"
          >
            Club <span className="text-primary">Amenities</span>
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {AMENITIES.map((amenity, i) => {
              const Icon = amenity.icon;
              return (
                <motion.div
                  key={amenity.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-background border border-border p-8 group hover:border-primary transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-card border border-border flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-heading font-bold uppercase tracking-wide mb-3">{amenity.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{amenity.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location + Hours */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="text-primary" size={28} />
                <h2 className="text-3xl font-heading font-black uppercase tracking-tight">Location</h2>
              </div>
              <div className="bg-card border border-border p-6 space-y-3">
                <p className="text-lg font-semibold text-foreground">Tochka Padel Club</p>
                <p className="text-muted-foreground">Al Olaya District</p>
                <p className="text-muted-foreground">Riyadh, Saudi Arabia</p>
                <p className="text-muted-foreground">Postal Code: 12244</p>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-1">Phone</p>
                  <p className="font-semibold">+966 11 XXX XXXX</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="font-semibold">info@tochkapadel.com</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Clock className="text-primary" size={28} />
                <h2 className="text-3xl font-heading font-black uppercase tracking-tight">Hours</h2>
              </div>
              <div className="bg-card border border-border p-6 space-y-4">
                {HOURS.map((h) => (
                  <div key={h.days} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                    <span className="font-semibold text-foreground">{h.days}</span>
                    <span className="text-primary font-heading font-bold">{h.hours}</span>
                  </div>
                ))}
                <p className="text-xs text-muted-foreground pt-2">
                  Last booking accepted one hour before closing. Holiday hours may vary.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card border-t border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight mb-4"
          >
            Ready to Play?
          </motion.h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Pick your court, choose your time, and show up ready. Everything else is taken care of.
          </p>
          <Link
            href="/booking"
            className="inline-flex bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all duration-300 px-10 py-4 text-lg font-heading font-bold uppercase tracking-widest items-center gap-2"
          >
            Book a Court <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
