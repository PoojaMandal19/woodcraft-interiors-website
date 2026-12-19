import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import CtaSection from "./components/CtaSection.jsx";
import Footer from "./components/Footer.jsx";
import HeroSection from "./components/HeroSection.jsx";
import MarqueeBand from "./components/MarqueeBand.jsx";
import PortfolioSection from "./components/PortfolioSection.jsx";
import ProcessSection from "./components/ProcessSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import WhySection from "./components/WhySection.jsx";
import { whatsappUrl } from "./data/siteData.js";
import { MessageCircle } from "lucide-react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);

    window.addEventListener("resize", closeMenu);

    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  return (
    <div className="site-shell">

      <div className="page-intro" aria-hidden="true">
        <span className="page-intro-mark">WC/01</span>
        <span className="page-intro-word">
          WoodCraft Interiors
        </span>
      </div>

      <SiteHeader
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <HeroSection />
        <MarqueeBand />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <WhySection />
        <ProcessSection />
        <TestimonialsSection />
        <CtaSection />
        <ContactSection />
      </main>

      <Footer />

      <a
        href={whatsappUrl(
          "Hello WoodCraft Interiors, I would like to discuss a project."
        )}
        className="floating-whatsapp"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with WoodCraft Interiors on WhatsApp"
        data-testid="floating-whatsapp-button"
      >
        <MessageCircle
          size={20}
          strokeWidth={1.8}
          aria-hidden="true"
        />
        <span>WhatsApp</span>
      </a>

    </div>
  );
}  
