const phrases = [
  "SOLID TIMBER",
  "HONEST JOINERY",
  "MADE FOR THE LONG VIEW",
  "BUILT IN BENGALURU",
];

export default function MarqueeBand() {
  return (
    <section
      className="marquee-band"
      aria-label="WoodCraft material principles"
      data-testid="editorial-marquee"
    >
      <div className="marquee-track">
        {[...phrases, ...phrases].map((phrase, index) => (
          <span
            className="marquee-item"
            key={`${phrase}-${index}`}
            data-testid={`marquee-text-item-${index + 1}`}
          >
            {phrase} <b aria-hidden="true">◆</b>
          </span>
        ))}
      </div>
    </section>
  );
}