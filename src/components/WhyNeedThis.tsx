import { motion } from "framer-motion";
import { Users, AlertCircle, TrendingUp, Search } from "lucide-react";

export default function WhyNeedThis() {
  const painPoints = [
    {
      title: "Lost Local Customers",
      desc: "76% of local mobile searches result in a visit within 24 hours. If you aren't ranking, they're walking into your competitor's store.",
      icon: <Search className="w-6 h-6 text-white" />,
      color: "from-blue-500/20 to-cyan-500/0"
    },
    {
      title: "The Trust Gap",
      desc: "Customers don't just look for services; they look for 5-star reputations. If your reviews are low or non-existent, you lose the sale instantly.",
      icon: <AlertCircle className="w-6 h-6 text-white" />,
      color: "from-purple-500/20 to-pink-500/0"
    },
    {
      title: "Invisible Online Presence",
      desc: "Word of mouth isn't enough anymore. Without a clean, optimized digital footprint, your business literally doesn't exist for new customers.",
      icon: <Users className="w-6 h-6 text-white" />,
      color: "from-rose-500/20 to-red-500/0"
    },
    {
      title: "Missed Revenue",
      desc: "A well-optimized Google Profile and website act as a 24/7 salesperson, capturing leads and generating revenue even while you sleep.",
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      color: "from-emerald-500/20 to-green-500/0"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px] bg-white/5 rounded-[100%] blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left Side: The Pitch Text */}
        <motion.div 
          className="lg:w-1/2"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-block px-4 py-2 border border-white/20 rounded-full mb-6 glass">
            <span className="text-xs uppercase tracking-widest font-semibold text-white/80">The Stark Reality</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-tight">
             Don't Be <span className="text-white/50 italic">Invisible</span> To Local Customers.
          </h2>
          <p className="text-white/70 text-lg mb-8 leading-relaxed">
            Having an amazing physical store or exceptional service isn't enough. If your business doesn't look professional on Google Maps and search results, modern customers will ignore you. <strong className="text-white font-medium">We fix that gap.</strong>
          </p>
          
          <a href="#pricing" className="inline-flex items-center gap-2 group text-white font-medium text-lg border-b border-white hover:border-transparent transition-all duration-300 pb-1">
            Reclaim your market share 
            <motion.span 
              className="inline-block"
              transition={{ repeat: Infinity, duration: 1.5 }}
              animate={{ x: [0, 5, 0] }}
            >
              →
            </motion.span>
          </a>
        </motion.div>

        {/* Right Side: The Grid */}
        <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {painPoints.map((point, idx) => (
            <motion.div
              key={idx}
              className={`glass-card p-6 rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-500 group relative overflow-hidden`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 + 0.2 }}
            >
              {/* Gradient bg injected on top of the card's standard linear glass-card background for visual engagement */}
              <div className={`absolute inset-0 bg-gradient-to-br ${point.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 flex items-center justify-center rounded-full glass mb-4 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(255,255,255,0.05)] border border-white/10">
                  {point.icon}
                </div>
                <h3 className="text-xl font-serif text-white mb-3 group-hover:text-white transition-colors duration-300">{point.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                  {point.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
