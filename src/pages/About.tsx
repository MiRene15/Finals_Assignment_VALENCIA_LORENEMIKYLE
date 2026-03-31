import BioContent from "../components/BioContent";
import SectionTitle from "../components/SectionTitle";
import TimelineSection from "../components/TimelineSection";

export default function About() {
  return (
    <div className="page-stack">
      <SectionTitle
        eyebrow="About Me"
        title="A developer shaped by curiosity and steady iteration"
        description="I value practical solutions, approachable design, and the discipline of learning by building."
      />
      <BioContent />
      <TimelineSection />
    </div>
  );
}
