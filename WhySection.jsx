import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal.jsx";

const reasons = [
  {
    number: "01",
    title: "Craftsmanship first",
    text: "Every piece is carefully made with attention to proportion, joinery and finish.",
  },
  {
    number: "02",
    title: "Made for your space",
    text: "We design around your room, your needs and the way you actually live.",
  },
  {
    number: "03",
    title: "Quality materials",
    text: "We choose honest, durable materials that age beautifully and last for years.",
  },
  {
    number: "04",
    title: "Clear process",
    text: "From measurement to installation, we keep the process simple, transparent and professional.",
  },
];

export default function WhySection() {
  return (
    <section className="why-section section-dark" id="why" data-testid="why-section">
      <div className="container">
        <div className="section-heading-row why-heading-row">
          <Reveal className="section-heading-copy" delay={60}>
            <span className="eyebrow">
              <span className="eyebrow-line" /> Why WoodCraft
            </span>

            <h2 className="section-title light-title">
              Made with <em>intention.</em>
            </h2>
          </Reveal>

          <Reveal className="section-heading-aside" delay={120}>
            <p>
              Good interiors are not about adding more. They are about choosing
              the right things and making them beautifully.
            </p>
          </Reveal>
        </div>

        <div className="why-grid">
          {reasons.map((reason, index) => (
            <Reveal
              className="why-card"
              delay={100 + index * 70}
              key={reason.number}
              as="article"
              data-testid={`why-card-${index + 1}`}
            >
              <div className="why-card-top">
                <span className="why-number">{reason.number}</span>
                <Check size={20} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <h3>{reason.title}</h3>

              <p>{reason.text}</p>

              <span className="why-arrow" aria-hidden="true">
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}