import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { imageUrls } from "../data/siteData.js";

export default function HeroSection() {
  return (
    <section className="hero-section section-dark" id="home" data-testid="hero-section">
      <div className="hero-grain" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow" data-testid="hero-eyebrow">
            <span className="eyebrow-line" /> 01 / Woodcraft Atelier · Bengaluru
          </div>
          <h1 className="hero-headline" data-testid="hero-headline">
            <span className="hero-line-mask"><span className="hero-line-text">Crafting Wood.</span></span>
            <span className="hero-line-mask"><span className="hero-line-text">Creating Homes.</span></span>
          </h1>
          <p className="hero-subheading" data-testid="hero-subheading">
            Premium carpentry, custom furniture and interior woodwork designed to bring your ideas to life.
          </p>
          <div className="hero-actions">
            <a className="button button-brass" href="#contact" data-testid="hero-cta-primary">
              Get a Free Quote <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
            </a>
            <a className="text-link light-link" href="#work" data-testid="hero-cta-secondary">
              View Our Work <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
          <Reveal className="hero-meta" delay={500}>
            <div className="hero-meta-item" data-testid="hero-years-stat">
              <strong>10<span>+</span></strong>
              <span>years of considered craft</span>
            </div>
            <div className="hero-meta-rule" aria-hidden="true" />
            <div className="hero-meta-item" data-testid="hero-projects-stat">
              <strong>500<span>+</span></strong>
              <span>spaces made more personal</span>
            </div>
          </Reveal>
        </div>

        <div className="hero-visual" data-testid="hero-image-frame">
          <div className="hero-visual-glow" aria-hidden="true" />
          <figure className="hero-photo-frame">
            <img src={imageUrls.hero} alt="Carpenter shaping timber in a warm woodworking atelier" fetchPriority="high" />
            <figcaption className="hero-photo-caption">
              <span>Workshop study / 01</span>
              <span>Walnut · Oak · Ash</span>
            </figcaption>
          </figure>
          <div className="hero-stamp" data-testid="hero-wood-badge">
            <span className="stamp-ring">WC</span>
            <span>Made for<br />the long view</span>
          </div>
          <div className="hero-coordinates" aria-label="Atelier coordinates">
            <span>12°58′N</span>
            <span>77°35′E</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom-note" data-testid="hero-scroll-note">
        <span>Scroll to explore</span><span className="scroll-line" aria-hidden="true" />
      </div>
    </section>
  );
}


