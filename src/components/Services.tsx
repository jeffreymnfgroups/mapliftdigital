import { motion } from "framer-motion";
import { MapPin, Star, Globe } from "lucide-react";

const services = [
  {
    title: "Google Profile Optimization",
    icon: <MapPin className="w-8 h-8 opacity-80" />,
    features: ["Setup & optimization", "SEO description", "Category targeting"],
  },
  {
    title: "Review Growth System",
    icon: <Star className="w-8 h-8 opacity-80" />,
    features: ["QR code for reviews", "Poster design", "Customer review strategy"],
  },
  {
    title: "Website Setup (1 Year)",
    icon: <Globe className="w-8 h-8 opacity-80" />,
    features: ["1-page website", "Domain + hosting", "WhatsApp integration"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-6xl font-serif mb-4">Premium Digital Services</h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Everything your business needs to rank higher and attract local customers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {services.map((svc, index) => (
            <motion.div
              key={index}
              className="glass-card rounded-2xl p-8 flex flex-col items-start transition-all duration-500 hover:-translate-y-2 group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.15, duration: 0.8, ease: "easeOut" }}
            >
              <div className="mb-6 p-4 glass rounded-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5 group-hover:bg-white/20 transition-colors duration-500"></div>
                <div className="relative z-10 text-white transition-transform duration-500 group-hover:scale-110">{svc.icon}</div>
              </div>
              <h3 className="text-2xl font-serif mb-6 transition-colors duration-300 group-hover:text-white/90">{svc.title}</h3>
              <ul className="space-y-4 w-full">
                {svc.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-white/70 text-sm group-hover:text-white transition-colors duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40 mr-3 group-hover:bg-white transition-colors duration-300 group-hover:shadow-[0_0_8px_rgba(255,255,255,0.8)]"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
