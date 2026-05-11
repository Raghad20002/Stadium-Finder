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
    id: "court-1", num: "01", name: "Court 1", type: "Standard Indoor",
    description: "Our core court — glass walls, professional lighting, premium AstroTurf. The perfect arena for your daily game.",
    price: 80, tag: "Most Popular",
    features: ["Glass walls", "4 players max", "Indoor", "Non-glare lighting", "Standard turf"],
    image: court1Img,
  },
  {
    id: "court-2", num: "02", name: "Court 2", type: "Premium Indoor",
    description: "Panoramic views across the entire club. Advanced shock-absorbing turf and match recording included.",
    price: 120, tag: "Premium",
    features: ["Panoramic view", "4 players max", "Indoor", "Match recording", "Premium turf"],
    image: court2Img,
  },
  {
    id: "court-3", num: "03", name: "Court 3", type: "Outdoor",
    description: "Open-air action under dramatic stadium floodlights. Night air and the energy of a real match atmosphere.",
    price: 60, tag: "Best Value",
    features: ["Stadium lighting", "4 players max", "Outdoor", "Spectator seating"],
    image: court3Img,
  },
  {
    id: "court-4", num: "04", name: "Court 4", type: "VIP Indoor",
    description: "The full experience. Fully private with your own dedicated lounge, refreshment service, and premium amenities.",
    price: 150, tag: "VIP",
    features: ["Private lounge", "4 players max", "Indoor", "Refreshment service", "Premium amenities"],
    image: court4Img,
  },
];

export default function Courts() {
  return (
    <Layout>
      {/* Header — split dark left / white right */}
      <section className="flex flex-col lg:flex-row min-h-64 pt-16">
        <div className="bg-background flex-1 flex items-end pb-10 px-8 md:px-12 pt-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">The Courts</p>
            <h1 className="font-heading font-black text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.9] text-white">
              Pick Your<br />Arena.
            </h1>
          </div>
        </div>
        <div className="bg-white flex-1 flex items-end pb-10 px-8 md:px-12 pt-10 lg:pt-20">
          <p className="text-gray-400 leading-relaxed max-w-sm">
            Four state-of-the-art courts, each with a distinct character. From casual sessions to VIP match nights — we have your arena.
          </p>
        </div>
      </section>

      {/* Courts — each is a dark/white split panel */}
      {COURTS.map((court, idx) => (
        <motion.section
          key={court.id}
          data-testid={`section-court-${court.id}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`flex flex-col ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
        >
          {/* Image side — always dark overlay */}
          <div className="relative flex-1 min-h-72 lg:min-h-96 overflow-hidden group">
            <img
              src={court.image}
              alt={court.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

            {/* Overlaid price badge */}
            <div className="absolute bottom-6 left-6 bg-primary px-5 py-3">
              <span className="font-heading font-black text-2xl text-black">{court.price}</span>
              <span className="text-black/50 text-xs ml-1 font-medium">SAR/hr</span>
            </div>

            {/* Big number ghost */}
            <div className="absolute top-4 right-4 font-heading font-black text-8xl text-white/5 leading-none select-none">
              {court.num}
            </div>
          </div>

          {/* Info side — white */}
          <div className="bg-white flex-1 flex flex-col justify-center p-8 md:p-12 lg:p-16">
            <div className="flex items-center gap-3 mb-5">
              <span className="bg-black text-primary text-xs font-bold uppercase tracking-widest px-3 py-1">{court.tag}</span>
              <span className="text-gray-300 text-xs uppercase tracking-wider font-medium">{court.type}</span>
            </div>

            <h2 className="font-heading font-black text-5xl md:text-6xl uppercase text-black mb-4">
              {court.name}
            </h2>

            <p className="text-gray-400 leading-relaxed mb-8 max-w-sm">
              {court.description}
            </p>

            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 mb-10">
              {court.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <Check size={13} className="text-secondary shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href={`/booking?court=${court.id}`}
              data-testid={`link-book-${court.id}`}
              className="self-start inline-flex items-center gap-2 bg-black text-white hover:bg-secondary px-8 py-4 font-heading font-bold uppercase tracking-widest text-xs transition-all duration-200 hover:scale-105"
            >
              Book {court.name} <ArrowRight size={14} />
            </Link>
          </div>
        </motion.section>
      ))}

      {/* Rentals — split: dark left / white right */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-background flex-1 px-8 md:px-12 py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Equipment</p>
          <h2 className="font-heading font-black text-4xl uppercase text-white mb-2">Need Gear?</h2>
          <p className="text-white/40 text-sm">Arrive empty-handed — we've got everything.</p>
        </div>
        <div className="bg-white flex-1 px-8 md:px-12 py-14 flex gap-6">
          <div className="flex-1 border border-gray-100 p-6">
            <h3 className="font-heading font-bold uppercase text-xs tracking-widest text-gray-400 mb-2">Racket Rental</h3>
            <p className="font-heading font-black text-3xl text-black mb-1">30 <span className="text-base font-normal text-gray-400">SAR</span></p>
            <p className="text-gray-400 text-xs">Premium carbon fiber rackets</p>
          </div>
          <div className="flex-1 border border-gray-100 p-6">
            <h3 className="font-heading font-bold uppercase text-xs tracking-widest text-secondary mb-2">Padel Balls</h3>
            <p className="font-heading font-black text-3xl text-black mb-1">45 <span className="text-base font-normal text-gray-400">SAR</span></p>
            <p className="text-gray-400 text-xs">Pro-grade can of 3</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
