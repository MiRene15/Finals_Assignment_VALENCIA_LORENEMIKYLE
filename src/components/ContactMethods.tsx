const methods = [
  {
    label: "Email",
    value: "alexrivera.dev@example.com",
    note: "Best for collaboration, internships, and project ideas.",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/alexrivera-dev",
    note: "A good place to connect professionally and view updates.",
  },
  {
    label: "GitHub",
    value: "github.com/alexrivera-dev",
    note: "Browse experiments, school outputs, and ongoing practice work.",
  },
];

export default function ContactMethods() {
  return (
    <section className="card-grid">
      {methods.map((method) => (
        <article key={method.label} className="content-card">
          <h3>{method.label}</h3>
          <p className="contact-value">{method.value}</p>
          <p>{method.note}</p>
        </article>
      ))}
    </section>
  );
}
