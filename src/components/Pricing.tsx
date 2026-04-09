import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "../lib/utils";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="max-w-5xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-6xl font-serif mb-4">Simple, Transparent Pricing</h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Choose the plan that best fits your business growth goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Plan 1 */}
          <motion.div
            className="glass-card rounded-3xl p-10 flex flex-col group hover:-translate-y-2 transition-all duration-500"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="text-2xl font-serif mb-2 transition-colors duration-300 group-hover:text-white/90">Starter Boost</h3>
            <div className="mb-6 flex items-baseline gap-2">
              <span className="text-5xl font-light">₹299</span>
              <span className="text-white/50 text-sm">/one-time</span>
            </div>
            
            <ul className="mb-10 space-y-4 flex-grow">
              <li className="flex items-center text-sm text-white/80 gap-3 group-hover:text-white transition-colors duration-300">
                <Check className="w-4 h-4 opacity-70 text-white" /> Google Business Profile setup
              </li>
              <li className="flex items-center text-sm text-white/80 gap-3 group-hover:text-white transition-colors duration-300">
                <Check className="w-4 h-4 opacity-70 text-white" /> SEO description
              </li>
              <li className="flex items-center text-sm text-white/80 gap-3 group-hover:text-white transition-colors duration-300">
                <Check className="w-4 h-4 opacity-70 text-white" /> Review QR system
              </li>
            </ul>
            
            <a href="https://wa.me/918220742419" className="w-full py-4 rounded-full border border-white/20 text-center font-medium hover:bg-white/10 transition-colors duration-300 backdrop-blur-md">
              Get Started
            </a>
          </motion.div>

          {/* Plan 2 : Highlighted */}
          <motion.div
            className={cn(
              "glass-card rounded-3xl p-10 flex flex-col relative border-white/20 animate-glow",
              "md:scale-105 shadow-2xl z-10 group hover:-translate-y-2 transition-all duration-500"
            )}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="absolute top-8 right-8">
              <span className="bg-white text-black text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-[0_0_15px_rgba(255,255,255,0.5)]">Most Popular</span>
            </div>
            <h3 className="text-2xl font-serif mb-2 text-white">Full Digital Presence</h3>
            <div className="mb-6 flex items-baseline gap-2">
              <span className="text-5xl font-light text-white">₹1500</span>
              <span className="text-white/50 text-sm">/year</span>
            </div>
            
            <ul className="mb-10 space-y-4 flex-grow">
              <li className="flex items-center text-sm text-white/80 gap-3 group-hover:text-white transition-colors duration-300">
                <Check className="w-4 h-4 opacity-70 text-white" /> Everything in Starter
              </li>
              <li className="flex items-center text-sm text-white/80 gap-3 group-hover:text-white transition-colors duration-300">
                <Check className="w-4 h-4 opacity-70 text-white" /> Landing Page
              </li>
              <li className="flex items-center text-sm text-white/80 gap-3 group-hover:text-white transition-colors duration-300">
                <Check className="w-4 h-4 opacity-70 text-white" /> WhatsApp Integration
              </li>
              <li className="flex items-center text-sm text-white/80 gap-3 group-hover:text-white transition-colors duration-300">
                <Check className="w-4 h-4 opacity-70 text-white" /> Google Forms Integration
              </li>
              <li className="flex items-center text-sm text-white/80 gap-3 group-hover:text-white transition-colors duration-300">
                <Check className="w-4 h-4 opacity-70 text-white" /> Domain + hosting
              </li>
              <li className="flex items-center text-sm text-white/80 gap-3 group-hover:text-white transition-colors duration-300">
                <Check className="w-4 h-4 opacity-70 text-white" /> 1-year support
              </li>
            </ul>
            
            <a href="https://wa.me/918220742419" className="relative w-full py-4 rounded-full bg-white text-black text-center font-medium overflow-hidden group-hover:bg-white/90 transition-all duration-300">
              <span className="relative z-10">Go Full Digital</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
