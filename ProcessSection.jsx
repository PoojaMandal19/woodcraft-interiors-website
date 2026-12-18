import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";

const steps = [
  ["01", "Consultation", "We discuss your space, your rituals and the feeling you want it to hold."],
  ["02", "Design", "We turn the conversation into a considered furniture or interior concept."],
  ["03", "Crafting", "Skilled craftsmen shape, join and finish every element in our workshop."],
  ["04", "Installation", "We deliver, place and perfect the final detail with care."],
];

export default function ProcessSection() {
  return (
    <section className="process-section section-paper" id="process" data-testid="process-section">
      <div className="container">
        <div className="section-heading-row">
          <Reveal className="section-heading-copy" delay={60}>
            <span className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> How it comes together</span>
            <h2 className="section-title dark-title">From first thought to <em>final fit.</em></h2>
          </Reveal>
          <Reveal className="section-heading-aside dark-aside" delay={120}>
            <p>A clear, collaborative process keeps the making personal and the final result unmistakably yours.</p>
          </Reveal>
        </div>
        <div className="process-grid">
          {steps.map(([number, title, description], index) => (
            <Reveal className="process-step" as="article" delay={100 + index * 70} key={number} data-testid={`process-step-${index + 1}`}>
              <div className="process-number">{number}</div>
              <div className="process-step-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <ArrowUpRight className="process-arrow" size={19} strokeWidth={1.5} aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}