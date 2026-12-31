
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Coffee
} from "lucide-react";

const NotFound = () => {
  return (
    <main className="page-shell not-found-page">

      <section className="not-found-content">

        <div className="not-found-icon">
          <Coffee size={39} />
        </div>

        <span className="eyebrow">404 — PAGE NOT FOUND</span>

        <h1>
          Looks like this
          <br />
          cup is missing.
        </h1>

        <p>
          The page you're looking for doesn't exist,
          may have moved or is temporarily unavailable.
        </p>

        <div className="not-found-actions">

          <Link to="/" className="button button--primary">
            <ArrowLeft size={17} />
            Back to home
          </Link>

          <Link to="/menu" className="text-link">
            Explore the shop
            <ArrowRight size={17} />
          </Link>

        </div>

      </section>

    </main>
  );
};

export default NotFound;
