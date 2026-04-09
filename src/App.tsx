import { ReactLenis } from 'lenis/react';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyNeedThis from "./components/WhyNeedThis";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Trust from "./components/Trust";
import Contact from "./components/Contact";

function App() {
  return (
    <ReactLenis root>
      <div className="min-h-screen bg-[#02050a] text-white selection:bg-white/20">
        <Navbar />
        <Hero />
        <WhyNeedThis />
        <Services />
        <Pricing />
        <Trust />
        <Contact />
      </div>
    </ReactLenis>
  );
}

export default App;
