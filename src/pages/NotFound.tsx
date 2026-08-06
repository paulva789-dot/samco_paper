import { Link } from "react-router-dom";

import Reveal from "../components/Reveal";

function NotFound() {
  return (
    <main id="main">
      <section className="pageHero">
        <Reveal type="fade-up">
          <p className="eyebrow">Error 404</p>
          <h1>Page not found</h1>
          <p>
            The page you are looking for has moved or no longer exists.
          </p>
        </Reveal>
      </section>

      <section className="pageIntro">
        <Reveal type="fade-up">
          <p>
            Try our product catalogue, find your nearest depot, or get in touch and we
            will point you in the right direction.
          </p>

          <div className="buttonRow">
            <Link to="/" className="btn btnPrimary btn-ripple">
              Back to home
            </Link>
            <Link to="/products" className="btn btnOutline btn-ripple">
              View products
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default NotFound;
