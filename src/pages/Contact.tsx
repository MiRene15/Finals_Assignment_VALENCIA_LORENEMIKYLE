import { useState } from "react";
import AvailabilityCard from "../components/AvailabilityCard";
import ContactForm, { ContactValues } from "../components/ContactForm";
import ContactMethods from "../components/ContactMethods";
import SectionTitle from "../components/SectionTitle";
import SubmissionModal from "../components/SubmissionModal";

export default function Contact() {
  const [submission, setSubmission] = useState<ContactValues | null>(null);

  return (
    <>
      <div className="page-stack">
        <SectionTitle
          eyebrow="Contact Me"
          title="Let's start a conversation"
          description="Reach out through the form or the listed channels for school work, collaboration, or future opportunities."
        />
        <ContactMethods />
        <ContactForm onSubmitMessage={setSubmission} />
        <AvailabilityCard />
      </div>
      {submission ? (
        <SubmissionModal
          submission={submission}
          onClose={() => setSubmission(null)}
        />
      ) : null}
    </>
  );
}
