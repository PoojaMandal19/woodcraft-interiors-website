import { ArrowUpRight, Facebook, Instagram, Linkedin } from "lucide-react";
import Reveal from "./Reveal.jsx";

const footerLinks = [
  ["About", "about"],
  ["Services", "services"],
  ["Our Work", "work"],
  ["Why Us", "why-us"],
  ["Contact", "contact"],
];

const services = ["Custom Furniture", "Modular Kitchen", "Wardrobes", "Interior Woodwork"];

export default function Footer() {
  return (
    <footer className="site-footer section-dark" data-testid="footer-section">
      <div className="container footer-top">
        <Reveal delay={60}>
          <span className="eyebrow"><span className="eyebrow-line" /> WoodCraft Interiors</span>
          <h2 className="footer-brand-title" data-testid="footer-brand-title">Crafting wood.<br /><em>Creating homes.</em></h2>
        </Reveal>
        <Reveal className="footer-intro" delay={140}>
          <p>Custom furniture and interior woodwork made with patience, precision and a respect for the material.</p>
          <a href="#contact" className="text-link light-link" data-testid="footer-contact-cta">Begin a project <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" /></a>
        </Reveal>
      </div>
      <div className="container footer-columns">
        <div className="footer-column">
          <span className="footer-label">Explore</span>
          {footerLinks.map(([label, id]) => <a href={`#${id}`} key={id} data-testid={`footer-link-${id}`}>{label}</a>)}
        </div>
        <div className="footer-column">
          <span className="footer-label">Services</span>
          {services.map((service, index) => <a href="#services" key={service} data-testid={`footer-service-${index + 1}`}>{service}</a>)}
        </div>
        <div className="footer-column footer-contact-column">
          <span className="footer-label">Find us</span>
          <a href="tel:+919876543210" data-testid="footer-phone-link">+91 98765 43210</a>
          <a href="mailto:hello@woodcraftinteriors.com" data-testid="footer-email-link">hello@woodcraftinteriors.com</a>
          <span>Bengaluru, Karnataka</span>
        </div>
        <div className="footer-column footer-social-column">
          <span className="footer-label">Follow along</span>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" data-testid="footer-instagram-link"><Instagram size={18} strokeWidth={1.5} aria-hidden="true" /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" data-testid="footer-facebook-link"><Facebook size={18} strokeWidth={1.5} aria-hidden="true" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" data-testid="footer-linkedin-link"><Linkedin size={18} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© 2026 WoodCraft Interiors</span><span>Built with intention / Bengaluru</span><a href="#home" data-testid="footer-back-top">Back to top ↑</a></div>
    </footer>
  );
}