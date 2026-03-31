import HeroSection from "../components/HeroSection";
import HighlightGrid from "../components/HighlightGrid";
import SectionTitle from "../components/SectionTitle";

const homeHighlights = [
  {
    title: "Interface Design",
    text: "I enjoy balancing clean layout systems with expressive visual hierarchy.",
  },
  {
    title: "Frontend Logic",
    text: "I like building component structures that stay readable as projects grow.",
  },
  {
    title: "Continuous Learning",
    text: "Each assignment is a chance to improve performance, accessibility, and craft.",
  },
];

export default function Home() {
  return (
    <div className="page-stack">
      <HeroSection
        title="Building thoughtful web experiences, one component at a time."
        subtitle="Home"
        description="This personal website introduces my goals, experience, and ways to connect through a modular React application."
      />
      <SectionTitle
        eyebrow="Focus Areas"
        title="What I bring to a project"
        description="I enjoy combining structure, style, and maintainable code in every interface I build."
      />
      <HighlightGrid items={homeHighlights} />
    </div>
  );
}
