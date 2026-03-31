type HeroSectionProps = {
  title: string;
  subtitle: string;
  description: string;
};

export default function HeroSection({
  title,
  subtitle,
  description,
}: HeroSectionProps) {
  return (
    <section className="hero-card">
      <div>
        <p className="eyebrow">{subtitle}</p>
        <h1>{title}</h1>
        <p className="hero-description">{description}</p>
      </div>
      <div className="hero-stats">
        <div>
          <strong>3+</strong>
          <span>Years building student projects</span>
        </div>
        <div>
          <strong>6</strong>
          <span>Favorite technologies to mix and explore</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>Curiosity for interface and backend systems</span>
        </div>
      </div>
    </section>
  );
}
