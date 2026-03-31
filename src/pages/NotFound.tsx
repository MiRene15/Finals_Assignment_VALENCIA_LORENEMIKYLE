import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">404 Page</p>
      <h1>That page wandered off the map.</h1>
      <p>
        The route you entered does not exist in this personal website. Use the
        navigation above or head back home.
      </p>
      <Link to="/" className="home-button">
        Return Home
      </Link>
    </section>
  );
}
