import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["About", "about"],
  ["Services", "services"],
  ["Our Work", "work"],
  ["Why Us", "why-us"],
  ["Contact", "contact"],
];

export default function SiteHeader({ menuOpen, setMenuOpen }) {
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header" data-testid="nav-header">
      <div className="header-inner">
        <a className="brand-lockup" href="#home" onClick={closeMenu} data-testid="nav-brand-logo">
          <span className="brand-monogram">WC</span>
          <span className="brand-name">
            WoodCraft <em>Interiors</em>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, id]) => (
            <a href={`#${id}`} key={id} data-testid={`nav-link-${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <a className="header-quote-link" href="#contact" data-testid="nav-quote-button">
          Get a Quote <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <button
          className="mobile-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          data-testid="nav-mobile-toggle"
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation" data-testid="mobile-navigation">
          {links.map(([label, id]) => (
            <a href={`#${id}`} key={id} onClick={closeMenu} data-testid={`mobile-nav-link-${id}`}>
              <span>{label}</span>
              <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ))}
          <a href="#contact" className="mobile-navigation-cta" onClick={closeMenu} data-testid="mobile-nav-quote-button">
            Start a project <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}