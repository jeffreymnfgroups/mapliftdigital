import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source 
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" 
            type="video/mp4" 
          />
        </video>
      </div>

      <div className="container relative z-10 px-6 mx-auto flex flex-col items-center text-center max-w-4xl">
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl leading-tight md:leading-tight animate-[blurIn_1.5s_ease-out_forwards]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Grow your business <span className="text-white/60 font-serif italic">visibility</span> on <span className="text-white/60 font-serif italic">Google Maps</span>.
        </motion.h1>

        <motion.p 
          className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          We help local businesses rank higher, get more 5-star reviews, and build trust with customers.
        </motion.p>

        <motion.div 
          className="mt-10 flex flex-col sm:flex-row gap-4 w-full justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <a
            href="#pricing"
            className="group relative px-8 py-4 bg-white text-black rounded-full font-medium overflow-hidden hover:scale-105 transition-max duration-300 flex items-center justify-center"
          >
            Start for ₹299
          </a>
          
          <a
            href="https://wa.me/918220742419"
            target="_blank"
            rel="noreferrer"
            className="group px-8 py-4 glass rounded-full font-medium hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>

          <a
            href="tel:+918220742419"
            className="sm:hidden group px-8 py-4 glass rounded-full font-medium hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
        </motion.div>
      </div>

    </section>
  );
}
