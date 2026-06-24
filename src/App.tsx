import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingCall from "./components/FloatingCall";
import QuoteModal from "./components/QuoteModal";

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  // Set the SEO friendly page title and favicon reference dynamically
  useEffect(() => {
    document.title = "RS Plastering | Walsall & Brownhills | Built on Perfection";
    
    // Add meta description dynamically for local SEO
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "RS Plastering - Premium, clean and tidy plastering services in Walsall, Brownhills and surrounding areas. Reliable skimming, boarding, rendering, and home renovations at fair, honest prices."
    );
  }, []);

  return (
    <div id="rs-plastering-root" className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased selection:bg-blue-600 selection:text-white scroll-smooth">
      {/* Fixed Sticky Header */}
      <Navbar onOpenQuote={() => setIsQuoteOpen(true)} />

      {/* Main content blocks */}
      <main className="overflow-hidden">
        <Hero onOpenQuote={() => setIsQuoteOpen(true)} />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>

      {/* Styled Footer */}
      <Footer />

      {/* Mobile Floating quick-call */}
      <FloatingCall />

      {/* Pop-up Free Quote Request Form */}
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </div>
  );
}

