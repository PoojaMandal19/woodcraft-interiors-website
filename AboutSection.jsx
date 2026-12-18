import { Check, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { imageUrls } from "../data/siteData.js";

const promises = [
  "Experienced craftsmanship",
  "Custom designs",
  "Quality materials",
  "Attention to detail",
  "Professional service",
];

export default function AboutSection() {
  return (
    <section className="about-section section-paper" id="about" data-testid="about-section">
      <div className="container about-grid">
        <Reveal className="about-visual" delay={60}>
          <figure className="editorial-photo-frame" data-testid="about-image-frame">
            <img src={imageUrls.pencil} alt="Craftsman's hands marking precise measurements on timber" loading="lazy" />
            <figcaption>Measured by hand / built with patience</figcaption>
          </figure>
          <div className="photo-index" aria-hidden="true">02</div>
        </Reveal>
        <div className="about-copy">
          <Reveal className="section-kicker" delay={100}>
            <span className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> The atelier</span>
          </Reveal>
          <Reveal delay={160}>
            <h2 className="section-title dark-title">A quieter kind of <em>luxury.</em></h2>
          </Reveal>
          <Reveal delay={220}>
            <p className="lead-copy dark-copy">
              WoodCraft Interiors is a professional carpentry and custom furniture studio for homes that deserve more than off-the-shelf.
            </p>
            <p className="body-copy dark-copy-soft">
              We listen closely, draw with purpose and build every piece to belong to its room. From the first pencil mark to the final hand-rubbed finish, our work is made around the way you live.
            </p>
          </Reveal>
          <Reveal delay={280}>
            <ul className="promise-list" data-testid="about-promise-list">
              {promises.map((promise, index) => (
                <li key={promise} data-testid={`about-promise-${index + 1}`}>
                  <span className="promise-icon"><Check size={14} strokeWidth={2} aria-hidden="true" /></span>
                  <span>{promise}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={340}>
            <a className="text-link dark-link" href="#contact" data-testid="about-cta">
              Meet your next piece <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

