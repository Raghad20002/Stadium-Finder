import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImg from "@/assets/images/hero.png";
import logoImg from "@assets/image_1778480282329.png";
import { ArrowRight, Zap, Coffee, Users } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Tochka Padel Court" 
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-background/30" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center mt-12 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <img src={logoImg} alt="Tochka Logo" className="w-32 md:w-48 h-auto object-contain mx-auto drop-shadow-2xl" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-9xl font-heading font-black uppercase tracking-tight text-white mb-6"
          >
            Find Your <span className="text-primary block md:inline mt-2 md:mt-0">Point</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            The ultimate destination where padel culture meets premium coffee. 
            Electric energy, professional courts, and an unmatched social atmosphere.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link 
              href="/booking" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-heading font-bold uppercase tracking-widest flex items-center justify-center gap-2"
            >
              Book a Court <ArrowRight size={20} />
            </Link>
            <Link 
              href="/courts" 
              className="bg-card/50 backdrop-blur-sm border border-border text-foreground hover:bg-card hover:border-primary/50 transition-all duration-300 px-8 py-4 text-lg font-heading font-bold uppercase tracking-widest flex items-center justify-center"
            >
              Explore Club
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 bg-card border border-border rounded-full flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <Zap size={32} />
              </div>
              <h3 className="text-2xl font-heading font-bold uppercase tracking-wide mb-3">Electric Energy</h3>
              <p className="text-muted-foreground leading-relaxed">
                Step into a high-end sports venue designed for kinetic action. Professional lighting, premium surfaces.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 bg-card border border-border rounded-full flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors duration-300">
                <Coffee size={32} />
              </div>
              <h3 className="text-2xl font-heading font-bold uppercase tracking-wide mb-3">Premium Café</h3>
              <p className="text-muted-foreground leading-relaxed">
                Specialty coffee crafted to perfection. The ideal pre-match boost or post-game recovery lounge.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 bg-card border border-border rounded-full flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-heading font-bold uppercase tracking-wide mb-3">Community Hub</h3>
              <p className="text-muted-foreground leading-relaxed">
                More than just courts. It's the place on the map where friendships are forged and rivalries are born.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tight mb-6"
          >
            Ready for the <span className="text-secondary">Match?</span>
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Secure your time slot now. Our courts fill up fast, especially during peak evening hours.
          </p>
          <Link 
            href="/booking" 
            className="inline-flex bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all duration-300 px-10 py-5 text-xl font-heading font-bold uppercase tracking-widest items-center justify-center gap-2"
          >
            Book Now <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
