import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import Reveal, { useReveal } from "./Reveal.jsx";
import { imageUrls } from "../data/siteData.js";

const projects = [
  { title: "Ash & Light Kitchen", category: "Kitchens", type: "Full fit-out · White oak", image: imageUrls.interior, size: "large" },
  { title: "The Oshima Table", category: "Living Room", type: "Walnut · Dining", image: imageUrls.dining, size: "tall" },
  { title: "Quiet Walnut Wardrobe", category: "Bedrooms", type: "American walnut · Built-in", image: imageUrls.joinery, size: "standard" },
  { title: "Atelier Workroom", category: "Office", type: "Solid ash · Storage wall", image: imageUrls.pencil, size: "standard" },
  { title: "The Pivot Door", category: "Doors", type: "Teak · Hand-finished", image: imageUrls.hero, size: "wide" },
  { title: "Lowline Living Unit", category: "Living Room", type: "Smoked ash · Media", image: imageUrls.lathe, size: "standard" },
  { title: "Slow Morning Bedroom", category: "Bedrooms", type: "Oak · Headboard wall", image: imageUrls.interior, size: "standard" },
  { title: "Cedar House Millwork", category: "Kitchens", type: "Cedar · Full interior", image: imageUrls.dining, size: "wide" },
];

const filters = ["All", "Kitchens", "Bedrooms", "Living Room", "Office", "Doors"];

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const visibleProjects = projects.filter((project) => activeFilter === "All" || project.category === activeFilter);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <section className="portfolio-section section-paper" id="work" data-testid="portfolio-section">
      <div className="container">
        <div className="section-heading-row portfolio-heading-row">
          <Reveal className="section-heading-copy" delay={60}>
            <span className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> Selected work</span>
            <h2 className="section-title dark-title">Rooms with a <em>point of view.</em></h2>
          </Reveal>
          <Reveal className="section-heading-aside dark-aside" delay={120}>
            <p>Every commission starts with a conversation and ends with a piece that feels as though it was always meant to be there.</p>
          </Reveal>
        </div>
        <div className="portfolio-filters" role="tablist" aria-label="Filter projects">
          {filters.map((filter) => {
            const slug = filter.toLowerCase().replaceAll(" ", "-");
            return (
              <button
                className={`filter-button ${activeFilter === filter ? "is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                key={filter}
                data-testid={`portfolio-filter-${slug}`}
              >
                {filter}
              </button>
            );
          })}
        </div>
        <div className="portfolio-grid" data-testid="portfolio-gallery">
          {visibleProjects.map((project, index) => (
            <PortfolioCard project={project} index={index} onSelect={setSelectedProject} key={project.title} />
          ))}
        </div>
      </div>
      {selectedProject && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-title" data-testid="portfolio-modal">
          <button className="lightbox-backdrop" type="button" aria-label="Close project view" onClick={() => setSelectedProject(null)} data-testid="portfolio-modal-backdrop" />
          <div className="lightbox-card">
            <button className="lightbox-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project view" data-testid="portfolio-modal-close">×</button>
            <img src={selectedProject.image} alt={selectedProject.title} />
            <div className="lightbox-copy">
              <span className="eyebrow eyebrow-dark">Project study</span>
              <h2 id="lightbox-title">{selectedProject.title}</h2>
              <p>{selectedProject.type}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function PortfolioCard({ project, index, onSelect }) {
  const [ref, visible] = useReveal();
  return (
    <article ref={ref} className={`portfolio-card portfolio-card-${project.size} ${visible ? "is-visible" : ""}`} style={{ "--reveal-delay": `${index * 70}ms` }} data-testid={`portfolio-card-${index + 1}`}>
      <button className="portfolio-card-button" type="button" onClick={() => onSelect(project)} data-testid={`portfolio-card-view-${index + 1}`} aria-label={`View ${project.title}`}>
        <span className="portfolio-image-wrap"><img src={project.image} alt={project.title} loading="lazy" /></span>
        <span className="portfolio-card-copy">
          <span><strong>{project.title}</strong><small>{project.type}</small></span>
          <span className="card-arrow"><ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" /></span>
        </span>
      </button>
    </article>
  );
}
