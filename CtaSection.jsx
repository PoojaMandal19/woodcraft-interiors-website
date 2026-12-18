import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";

export default function CtaSection() {
  return (
    <section className="cta-section section-dark" data-testid="cta-section">
      <div className="cta-rule" aria-hidden="true" />
      <div className="container cta-inner">
        <Reveal delay={60}>
          <span className="eyebrow"><span className="eyebrow-line" /> Start a conversation</span>
          <h2 data-testid="cta-title">Have a Furniture <em>Idea?</em></h2>
        </Reveal>
        <Reveal className="cta-action" delay={150}>
          <p>Let’s turn your idea into beautifully crafted woodwork.</p>
          <a className="button button-brass" href="#contact" data-testid="cta-quote-button">
            Get a Free Quote <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
