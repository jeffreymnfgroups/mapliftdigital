import { motion } from "framer-motion";

export default function Trust() {
  return (
    <section className="py-24 px-6 md:px-12 relative border-y border-white/10 glass">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          className="text-3xl md:text-5xl font-serif mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Helping local businesses grow on Google
        </motion.h2>
        <motion.p 
          className="text-white/60 text-lg mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Increase visibility & build customer trust.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <motion.div 
            className="flex flex-col items-center justify-center pt-8 md:pt-0"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-6xl md:text-7xl font-serif mb-4 text-white">100+</div>
            <div className="text-white/50 text-sm uppercase tracking-widest font-medium">Businesses Supported</div>
          </motion.div>

          <motion.div 
            className="flex flex-col items-center justify-center pt-8 md:pt-0"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-6xl md:text-7xl font-serif mb-4 text-white">5★</div>
            <div className="text-white/50 text-sm uppercase tracking-widest font-medium">Review Systems Delivered</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
