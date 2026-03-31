type Highlight = {
  title: string;
  text: string;
};

type HighlightGridProps = {
  items: Highlight[];
};

export default function HighlightGrid({ items }: HighlightGridProps) {
  return (
    <section className="card-grid">
      {items.map((item) => (
        <article key={item.title} className="content-card">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </section>
  );
}
