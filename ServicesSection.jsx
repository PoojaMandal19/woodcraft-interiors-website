import {
  BedDouble,
  Boxes,
  ChefHat,
  DoorOpen,
  Hammer,
  Home,
  Monitor,
  Ruler,
  Wrench,
} from "lucide-react";

import Reveal from "./Reveal.jsx";

const services = [
  [
    "01",
    "Custom Furniture",
    "One-of-one pieces drawn around your space, your rituals and your eye.",
    Boxes,
  ],
  [
    "02",
    "Modular Kitchen",
    "Warm, intelligent kitchens that make the everyday feel beautifully considered.",
    ChefHat,
  ],
  [
    "03",
    "Wardrobes",
    "Quiet storage with exact proportions, tactile hardware and room to breathe.",
    Home,
  ],
  [
    "04",
    "Wooden Doors",
    "Entryways with presence, made from honest timber and lasting joinery.",
    DoorOpen,
  ],
  [
    "05",
    "Office Furniture",
    "Focused desks, shelving and meeting pieces for work with a point of view.",
    Monitor,
  ],
  [
    "06",
    "TV Units",
    "Lowline media furniture that gives technology a calmer place to live.",
    Ruler,
  ],
  [
    "07",
    "Bed & Bedroom Furniture",
    "Headboards, bedside tables and built-ins for slower mornings.",
    BedDouble,
  ],
  [
    "08",
    "Interior Woodwork",
    "Wall panelling, niches and architectural details that complete a room.",
    Hammer,
  ],
  [
    "09",
    "Repair & Renovation",
    "Thoughtful restoration that respects what is already worth keeping.",
    Wrench,
  ],
];

export default function ServicesSection() {
  return (
    <section
      className="services-section section-dark"
      id="services"
      data-testid="services-section"
    >
      <div className="container">
        <div className="section-heading-row">
          <Reveal className="section-heading-copy" delay={60}>
            <span className="eyebrow">
              <span className="eyebrow-line" /> What we make
            </span>

            <h2 className="section-title light-title">
              Built around <em>your life.</em>
            </h2>
          </Reveal>

          <Reveal className="section-heading-aside" delay={140}>
            <p>
              From a single statement piece to a full interior, the same care
              travels through every scale of work.
            </p>
          </Reveal>
        </div>

        <div className="services-grid">
          {services.map(
            ([number, title, description, Icon], index) => (
              <Reveal
                className="service-card"
                delay={100 + index * 45}
                key={title}
                data-testid={`service-card-${index + 1}`}
              >
                <div className="service-card-top">
                  <span className="service-number">{number}</span>

                  <Icon
                    size={22}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                </div>

                <h3>{title}</h3>

                <p>{description}</p>

                <span
                  className="service-arrow"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}