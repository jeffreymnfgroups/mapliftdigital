import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif mb-6">
            Get your business on top of Google today
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto">
            Ready to increase your visibility and attract more local customers? Reach out to us directly to get started.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="tel:+918220742419"
              className="group px-8 py-5 bg-white text-black rounded-full font-medium hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 text-lg"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            
            <a
              href="https://wa.me/918220742419"
              target="_blank"
              rel="noreferrer"
              className="group px-8 py-5 glass rounded-full font-medium hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3 text-lg"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>

          <div className="mt-12">
            <p className="text-sm text-white/50 uppercase tracking-widest mb-2">Or call directly</p>
            <p className="text-2xl font-serif text-white">+91 82207 42419</p>
          </div>
        </motion.div>
      </div>

      {/* Footer minimal */}
      <div className="absolute bottom-6 left-0 right-0 text-center text-white/30 text-xs">
        &copy; {new Date().getFullYear()} MapLift Digital. All rights reserved.
      </div>
    </section>
  );
}
