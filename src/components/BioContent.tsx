export default function BioContent() {
  return (
    <section className="split-panel">
      <article className="content-card">
        <h3>Who I Am</h3>
        <p>
          I am an aspiring full-stack developer who enjoys turning classroom
          concepts into clear, interactive digital experiences.
        </p>
        <p>
          My favorite part of software development is connecting design,
          accessibility, and practical problem-solving into a single polished
          experience.
        </p>
      </article>
      <article className="content-card accent-card">
        <h3>What Drives Me</h3>
        <ul className="bullet-list">
          <li>Building interfaces that feel simple and intentional</li>
          <li>Learning modern web tools without losing core fundamentals</li>
          <li>Creating projects that are both useful and easy to maintain</li>
        </ul>
      </article>
    </section>
  );
}
