import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import court1Img from "@/assets/images/court-1.png";
import court2Img from "@/assets/images/court-2.png";
import court3Img from "@/assets/images/court-3.png";
import court4Img from "@/assets/images/court-4.png";

const COURTS = [
  {
    id: "court-1",
    num: "01",
    name: "Court 1",
    type: "Standard Indoor",
    description: "Our core court — glass walls, professional lighting, premium AstroTurf. The perfect arena for your daily game.",
    price: 80,
    tag: "Most Popular",
    tagColor: "bg-primary text-black",
    features: ["Glass walls", "4 players max", "Indoor", "Non-glare lighting", "Standard turf"],
    image: court1Img,
    dark: true,
  },
  {
    id: "court-2",
    num: "02",
    name: "Court 2",
    type: "Premium Indoor",
    description: "Panoramic views across the entire club. Advanced shock-absorbing turf and match recording included.",
    price: 120,
    tag: "Premium",
    tagColor: "bg-secondary text-white",
    features: ["Panoramic view", "4 players max", "Indoor", "Match recording", "Premium turf"],
    image: court2Img,
    dark: false,
  },
  {
    id: "court-3",
    num: "03",
    name: "Court 3",
    type: "Outdoor",
    description: "Open-air action under dramatic stadium floodlights. Feel the night air and the energy of a real match atmosphere.",
    price: 60,
    tag: "Best Value",
    tagColor: "bg-primary text-black",
    features: ["Stadium lighting", "4 players max", "Outdoor", "Spectator seating"],
    image: court3Img,
    dark: true,
  },
  {
    id: "court-4",
    num: "04",
    name: "Court 4",
    type: "VIP Indoor",
    description: "The full experience. Fully private with your own dedicated lounge, refreshment service, and premium amenities.",
    price: 150,
    tag: "VIP",
    tagColor: "bg-black text-primary border border-primary/30",
    features: ["Private lounge", "4 players max", "Indoor", "Refreshment service", "Premium amenities"],
    image: court4Img,
    dark: false,
  },
];

export default function Courts() {
  return (
    <Layout>
      {/* Header — dark */}
      <section className="pt-32 pb-16 bg-background px-5 md:px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">The Courts</p>
            <h1 className="font-heading font-black text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.9] text-white">
              Pick Your<br />Arena.
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Courts — alternating dark/white */}
      {COURTS.map((court, idx) => (
        <section
          key={court.id}
          data-testid={`section-court-${court.id}`}
          className={court.dark ? "bg-background py-16 md:py-24 px-5 md:px-8" : "light-section py-16 md:py-24 px-5 md:px-8"}
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center ${idx % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}
            >
              {/* Image */}
              <div className={`relative overflow-hidden ${idx % 2 !== 0 ? "lg:col-start-2" : ""}`}>
                <img
                  src={court.image}
                  alt={court.name}
                  className="w-full h-72 md:h-96 object-cover"
                />
                {/* Number overlay */}
                <div className={`absolute top-4 left-4 font-heading font-black text-8xl leading-none select-none pointer-events-none ${court.dark ? "text-white/5" : "text-black/5"}`}>
                  {court.num}
                </div>
                {/* Price badge */}
                <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm px-5 py-3 border border-white/10">
                  <span className="font-heading font-black text-2xl text-primary">{court.price}</span>
                  <span className="text-white/50 text-xs ml-1">SAR/hr</span>
                </div>
              </div>

              {/* Info */}
              <div className={idx % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <div className="flex items-center gap-3 mb-5">
                  <span className={`text-xs font-bold px-3 py-1 uppercase tracking-widest ${court.tagColor}`}>{court.tag}</span>
                  <span className={`text-xs uppercase tracking-widest font-bold ${court.dark ? "text-white/30" : "text-gray-400"}`}>{court.type}</span>
                </div>

                <h2 className={`font-heading font-black text-5xl md:text-6xl uppercase mb-4 ${court.dark ? "text-white" : "text-black"}`}>
                  {court.name}
                </h2>

                <p className={`text-base leading-relaxed mb-8 ${court.dark ? "text-white/50" : "text-gray-500"}`}>
                  {court.description}
                </p>

                <ul className="grid grid-cols-2 gap-3 mb-8">
                  {court.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check size={14} className="text-primary shrink-0" />
                      <span className={court.dark ? "text-white/70" : "text-gray-600"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/booking?court=${court.id}`}
                  data-testid={`link-book-${court.id}`}
                  className={`inline-flex items-center gap-2 px-8 py-4 font-heading font-bold uppercase tracking-widest text-sm transition-all duration-200 hover:scale-105 ${
                    court.dark
                      ? "bg-primary text-black hover:bg-white"
                      : "bg-black text-white hover:bg-secondary"
                  }`}
                >
                  Book {court.name} <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Rentals — dark */}
      <section className="bg-background py-16 px-5 md:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading font-black text-3xl md:text-4xl uppercase text-white mb-8">
            Need <span className="text-primary">Equipment?</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
            <div className="glass border border-white/5 p-6">
              <h3 className="font-heading font-bold uppercase text-primary text-sm tracking-wider mb-1">Racket Rental</h3>
              <p className="font-heading font-black text-3xl text-white mb-1">30 <span className="text-base font-normal text-white/40">SAR/session</span></p>
              <p className="text-white/40 text-xs">Premium carbon fiber rackets</p>
            </div>
            <div className="glass border border-white/5 p-6">
              <h3 className="font-heading font-bold uppercase text-secondary text-sm tracking-wider mb-1">Padel Balls</h3>
              <p className="font-heading font-black text-3xl text-white mb-1">45 <span className="text-base font-normal text-white/40">SAR/can</span></p>
              <p className="text-white/40 text-xs">Pro-grade pressurized balls (3-pack)</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
