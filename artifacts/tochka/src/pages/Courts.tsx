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
    description: "Our flagship court — full glass walls, professional lighting, and premium AstroTurf designed for consistent, high-quality play.",
    price: 80, tag: "Most Popular",
    features: ["Full glass walls", "4 players max", "Non-glare lighting", "Premium turf", "Climate controlled"],
    image: court1Img,
  },
  {
    id: "court-2", num: "02", name: "Court 2", type: "Premium Indoor",
    description: "Elevated in every sense — panoramic views across the club, advanced shock-absorbing turf, and integrated match recording.",
    price: 120, tag: "Premium",
    features: ["Panoramic view", "4 players max", "Match recording", "Premium shock turf", "Climate controlled"],
    image: court2Img,
  },
  {
    id: "court-3", num: "03", name: "Court 3", type: "Outdoor",
    description: "Open-air padel under dramatic stadium floodlights. The most atmospheric court in the club — ideal for cooler evenings.",
    price: 60, tag: "Best Value",
    features: ["Stadium floodlights", "4 players max", "Spectator seating", "Open air"],
    image: court3Img,
  },
  {
    id: "court-4", num: "04", name: "Court 4", type: "VIP Indoor",
    description: "A fully private padel experience. Dedicated lounge, refreshment service, and premium finishes — reserved for those who expect the best.",
    price: 150, tag: "VIP",
    features: ["Private lounge", "4 players max", "Refreshment service", "Premium finishes", "Exclusive access"],
    image: court4Img,
  },
];

export default function Courts() {
  return (
    <Layout>
      {/* Page header — split */}
      <section className="flex flex-col lg:flex-row border-b border-border/40">
        <div className="bg-background flex-1 flex items-end pb-12 px-8 md:px-14 pt-28">
          <div>
            <span className="rule-yellow" />
            <h1 className="font-heading font-semibold text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.9] text-white tracking-tight">
              Our<br />Courts.
            </h1>
          </div>
        </div>
        <div className="panel-light flex-1 flex items-end pb-12 px-8 md:px-14 pt-12 lg:pt-28">
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm font-light">
            Four state-of-the-art courts, each with a distinct character and purpose. From daily play to VIP match evenings — every surface at Tochka is designed for performance.
          </p>
        </div>
      </section>

      {/* Court listings */}
      {COURTS.map((court, idx) => (
        <motion.section
          key={court.id}
          data-testid={`section-court-${court.id}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className={`flex flex-col ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} border-b border-border/30`}
        >
          {/* Photo */}
          <div className="relative flex-1 min-h-72 lg:min-h-[28rem] overflow-hidden group bg-black">
            <img src={court.image} alt={court.name}
              className="w-full h-full object-cover opacity-85 group-hover:opacity-95 group-hover:scale-[1.03] transition-all duration-700 absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            {/* Court number */}
            <div className="absolute top-6 right-6 font-heading font-semibold text-7xl text-white/6 leading-none select-none">
              {court.num}
            </div>
            {/* Price */}
            <div className="absolute bottom-6 left-6 flex items-end gap-2">
              <span className="font-heading font-semibold text-3xl text-white leading-none">{court.price}</span>
              <span className="text-white/40 text-xs pb-0.5 font-light">SAR / hr</span>
            </div>
          </div>

          {/* Info — light panel */}
          <div className="panel-light flex-1 flex flex-col justify-center px-8 md:px-14 py-14 lg:py-20">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-primary border border-primary/30 bg-primary/8 px-2.5 py-1">
                {court.tag}
              </span>
              <span className="text-gray-300 text-[10px] uppercase tracking-widest">{court.type}</span>
            </div>

            <h2 className="font-heading font-semibold text-4xl md:text-5xl uppercase text-gray-900 mb-5 tracking-tight">
              {court.name}
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm font-light">
              {court.description}
            </p>

            <ul className="space-y-2.5 mb-10">
              {court.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-500">
                  <Check size={13} className="text-primary shrink-0" strokeWidth={2.5} />
                  {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link href={`/booking?court=${court.id}`} data-testid={`link-book-${court.id}`}
                className="inline-flex items-center gap-2.5 bg-gray-900 text-white hover:bg-primary hover:text-primary-foreground px-7 py-3.5 text-xs font-heading font-semibold uppercase tracking-widest transition-all duration-200 hover:-translate-y-px">
                Reserve This Court <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </motion.section>
      ))}

      {/* Equipment — split */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-background flex-1 px-8 md:px-14 py-14 flex flex-col justify-center">
          <span className="rule-yellow" />
          <h2 className="font-heading font-semibold text-3xl uppercase text-white tracking-tight mb-2">Equipment</h2>
          <p className="text-white/35 text-sm font-light">Everything you need, available on-site.</p>
        </div>
        <div className="panel-light flex-1 px-8 md:px-14 py-14">
          <div className="grid grid-cols-2 gap-4 max-w-sm">
            {[
              { label: "Racket Rental", price: "30 SAR", sub: "Per session, premium carbon fiber" },
              { label: "Padel Balls", price: "45 SAR", sub: "Can of 3, pro-grade pressurized" },
            ].map((item) => (
              <div key={item.label} className="border border-gray-200 p-5">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-2">{item.label}</p>
                <p className="font-heading font-semibold text-2xl text-gray-900 mb-1">{item.price}</p>
                <p className="text-gray-400 text-xs font-light">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
