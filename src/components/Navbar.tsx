import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12 flex items-center justify-between",
        scrolled ? "glass" : "bg-transparent py-6"
      )}
    >
      <div className="flex items-center gap-2">
        <span className="font-serif text-2xl tracking-wide">MapLift®</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
        <a href="#home" className="hover:text-white transition-colors">Home</a>
        <a href="#services" className="hover:text-white transition-colors">Services</a>
        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>

      <div>
        <a
          href="#pricing"
          className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-white/90 transition-colors"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}
