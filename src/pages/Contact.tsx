import AvailabilityCard from "../components/AvailabilityCard";
import ContactMethods from "../components/ContactMethods";
import SectionTitle from "../components/SectionTitle";

export default function Contact() {
  return (
    <div className="page-stack">
      <SectionTitle
        eyebrow="Contact Me"
        title="Let’s start a conversation"
        description="Here are the best channels to reach me for school work, collaboration, or future opportunities."
      />
      <ContactMethods />
      <AvailabilityCard />
    </div>
  );
}
