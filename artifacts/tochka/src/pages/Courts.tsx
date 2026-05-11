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
    name: "Court 1",
    type: "Standard Indoor",
    description: "Our signature indoor court with premium glass walls and professional non-glare lighting.",
    price: 80,
    features: ["Glass walls", "4 players", "Indoor", "Standard turf"],
    image: court1Img
  },
  {
    id: "court-2",
    name: "Court 2",
    type: "Premium Indoor",
    description: "Elevated experience with panoramic views of the entire club and advanced shock-absorbing turf.",
    price: 120,
    features: ["Panoramic view", "4 players", "Indoor", "Premium turf", "Match recording"],
    image: court2Img
  },
  {
    id: "court-3",
    name: "Court 3",
    type: "Outdoor",
    description: "Feel the night air under dramatic stadium floodlights. Perfect for cooler evenings.",
    price: 60,
    features: ["Night lighting", "4 players", "Outdoor", "Spectator benches"],
    image: court3Img
  },
  {
    id: "court-4",
    name: "Court 4",
    type: "VIP Indoor",
    description: "The ultimate padel experience. Fully private with dedicated lounge access and refreshment service.",
    price: 150,
    features: ["Private lounge", "4 players", "Indoor", "Refreshment service", "Premium amenities"],
    image: court4Img
  }
];

export default function Courts() {
  return (
    <Layout>
      <div className="pt-24 pb-12 bg-background border-b border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tight text-white mb-6">
              Our <span className="text-primary">Courts</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Four state-of-the-art courts designed for optimal performance. Whether you're a casual player or a seasoned pro, Tochka offers the perfect stage for your next match.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {COURTS.map((court, idx) => (
              <motion.div 
                key={court.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-card border border-border overflow-hidden flex flex-col group"
              >
                <div className="relative h-64 md:h-80 overflow-hidden">
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={court.image} 
                    alt={court.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-background/80 backdrop-blur-md px-4 py-2 border border-border">
                    <span className="font-heading font-bold text-xl text-primary">{court.price} SAR</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider ml-1">/ hr</span>
                  </div>
                </div>
                
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-3xl font-heading font-bold uppercase tracking-wide mb-1">{court.name}</h2>
                      <p className="text-secondary font-semibold uppercase tracking-wider text-sm">{court.type}</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 line-clamp-2">
                    {court.description}
                  </p>
                  
                  <div className="mb-8 flex-1">
                    <ul className="grid grid-cols-2 gap-y-3 gap-x-4">
                      {court.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-sm text-gray-300">
                          <Check className="text-primary shrink-0 mr-2 h-5 w-5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link 
                    href={`/booking?court=${court.id}`}
                    className="w-full bg-transparent border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 py-4 text-center font-heading font-bold uppercase tracking-widest transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    Book This Court
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-heading font-black uppercase tracking-tight mb-8">Need Equipment?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our pro shop offers premium racket rentals and padel balls for purchase. Arrive empty-handed, step onto the court fully equipped.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-8 text-left">
            <div className="bg-background border border-border p-6 flex-1">
              <h3 className="font-heading text-xl font-bold uppercase text-primary mb-2">Racket Rental</h3>
              <p className="text-2xl font-bold mb-1">30 SAR <span className="text-sm font-normal text-muted-foreground">/ session</span></p>
              <p className="text-sm text-muted-foreground">Premium carbon fiber rackets</p>
            </div>
            <div className="bg-background border border-border p-6 flex-1">
              <h3 className="font-heading text-xl font-bold uppercase text-secondary mb-2">Padel Balls</h3>
              <p className="text-2xl font-bold mb-1">45 SAR <span className="text-sm font-normal text-muted-foreground">/ can of 3</span></p>
              <p className="text-sm text-muted-foreground">Pro-grade pressurized balls</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
