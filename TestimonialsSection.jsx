import { Quote, Star } from "lucide-react";
import Reveal from "./Reveal.jsx";

const testimonials = [
  ["Ananya Rao", "Homeowner · Indiranagar", "They understood the feeling we wanted before we had the words for it. The kitchen is now the room everyone gathers in.", "01"],
  ["Rohan Mehta", "Founder · Koramangala", "The desk, the shelving, the finish — every line feels intentional. It has changed how our team uses the studio.", "02"],
  ["Meera & Arjun", "Homeowners · Whitefield", "From the first sketch to installation, WoodCraft made a big renovation feel calm, clear and genuinely personal.", "03"],
];

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section section-paper" id="testimonials" data-testid="testimonials-section">
      <div className="container testimonials-layout">
        <Reveal className="testimonials-intro" delay={60}>
          <span className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> In their words</span>
          <h2 className="section-title dark-title">Made to be <em>felt.</em></h2>
          <p className="body-copy dark-copy-soft">The best measure of a piece is the life that gathers around it.</p>
          <div className="quote-mark"><Quote size={32} strokeWidth={1.2} aria-hidden="true" /></div>
        </Reveal>
        <div className="testimonial-list">
          {testimonials.map(([name, role, review, number], index) => (
            <Reveal className="testimonial-card" as="article" delay={120 + index * 80} key={name} data-testid={`testimonial-card-${index + 1}`}>
              <div className="testimonial-top"><span>{number} / 03</span><div className="stars" aria-label="5 out of 5 stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={13} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />)}</div></div>
              <blockquote>“{review}”</blockquote>
              <div className="testimonial-author"><strong>{name}</strong><span>{role}</span></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
