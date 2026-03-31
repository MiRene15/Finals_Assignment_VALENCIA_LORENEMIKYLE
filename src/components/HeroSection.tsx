import { useTheme } from "../context/ThemeContext";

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
  const { theme } = useTheme();

  return (
    <section className="hero-card">
      <div>
        <p className="eyebrow">{subtitle}</p>
        <h1>{title}</h1>
        <p className="hero-description">{description}</p>
        <p className="theme-summary">
          {`Currently previewing the ${theme} theme across the site.`}
        </p>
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
