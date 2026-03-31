import { useForm } from "react-hook-form";

export type ContactValues = {
  sender: string;
  message: string;
};

type ContactFormProps = {
  onSubmitMessage: (values: ContactValues) => void;
};

export default function ContactForm({ onSubmitMessage }: ContactFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>();

  const onSubmit = (values: ContactValues) => {
    onSubmitMessage(values);
    reset();
  };

  return (
    <section className="content-card">
      <h3>Send a Message</h3>
      <p className="form-copy">
        Share your name and a short message. A themed modal will appear after
        successful submission.
      </p>
      <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
        <label className="form-field">
          <span>Sender Name</span>
          <input
            type="text"
            placeholder="Enter your name"
            {...register("sender", {
              required: "Sender name is required.",
              minLength: {
                value: 2,
                message: "Sender name must be at least 2 characters.",
              },
            })}
          />
          {errors.sender ? (
            <small className="field-error">{errors.sender.message}</small>
          ) : null}
        </label>

        <label className="form-field">
          <span>Message</span>
          <textarea
            rows={5}
            placeholder="Write your message here"
            {...register("message", {
              required: "Message is required.",
              minLength: {
                value: 10,
                message: "Message must be at least 10 characters long.",
              },
            })}
          />
          {errors.message ? (
            <small className="field-error">{errors.message.message}</small>
          ) : null}
        </label>

        <button type="submit" className="submit-button">
          Open Submission Modal
        </button>
      </form>
    </section>
  );
}
