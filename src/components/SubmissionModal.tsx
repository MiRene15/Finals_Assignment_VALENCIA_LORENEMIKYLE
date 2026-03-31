import { ContactValues } from "./ContactForm";

type SubmissionModalProps = {
  submission: ContactValues;
  onClose: () => void;
};

export default function SubmissionModal({
  submission,
  onClose,
}: SubmissionModalProps) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="submission-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="eyebrow">Submission Received</p>
        <h2 id="submission-title">Thanks for reaching out, {submission.sender}.</h2>
        <div className="modal-message">
          <span>Decorated Message Preview</span>
          <p>{submission.message}</p>
        </div>
        <button type="button" className="submit-button" onClick={onClose}>
          Close Modal
        </button>
      </div>
    </div>
  );
}
