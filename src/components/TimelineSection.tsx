const milestones = [
  "Started experimenting with HTML, CSS, and JavaScript through school projects.",
  "Expanded into React and TypeScript for cleaner, component-based apps.",
  "Now focusing on building complete experiences with routing, state, and API integration.",
];

export default function TimelineSection() {
  return (
    <section className="content-card">
      <h3>Learning Timeline</h3>
      <div className="timeline">
        {milestones.map((milestone, index) => (
          <div key={milestone} className="timeline-item">
            <span>{`0${index + 1}`}</span>
            <p>{milestone}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
