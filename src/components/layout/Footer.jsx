
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUp,
  Coffee,
  Camera
} from "lucide-react";

const Footer = () => {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="site-footer">

      <div className="footer-main">

        {/* Brand column */}
        <div className="footer-brand-column">

          <Link to="/" className="brand-logo footer-brand">
            <span className="brand-icon">
              <Coffee size={23} />
            </span>

            <span className="brand-text">
              <strong>MORROW</strong>
              <small>COFFEE & GOODS</small>
            </span>
          </Link>

          <p>
            Thoughtfully selected coffee, tea and brewing
            essentials for the little rituals that make
            everyday life better.
          </p>

          <Link to="/menu" className="text-link footer-shop-link">
            Explore the shop
            <ArrowRight size={16} />
          </Link>

        </div>

        {/* Shop links */}
        <div className="footer-link-column">
          <h3>Explore</h3>

          <Link to="/menu">All products</Link>
          <Link to="/menu?category=Coffee%20Beans">Coffee beans</Link>
          <Link to="/menu?category=Tea">Tea</Link>
          <Link to="/menu?category=Brewing%20Gear">
            Brewing gear
          </Link>
        </div>

        {/* Company links */}
        <div className="footer-link-column">
          <h3>Company</h3>

          <Link to="/about">Our story</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Shopping bag</Link>
        </div>

        {/* Help column */}
        <div className="footer-help-column">
          <h3>Need a hand?</h3>

          <p>
            Have a question about a product or need help
            finding your next favourite coffee?
          </p>

          <Link to="/contact" className="footer-contact-link">
            Get in touch
            <ArrowRight size={16} />
          </Link>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="footer-social-link"
            aria-label="Instagram"
          >
            <Camera size={19} />
            Instagram
          </a>
        </div>

      </div>

      {/* Footer bottom */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Morrow Coffee.
          Made for better everyday moments.
        </p>

        <button
          type="button"
          className="back-to-top"
          onClick={handleBackToTop}
        >
          Back to top
          <ArrowUp size={16} />
        </button>

      </div>

    </footer>
  );
};

export default Footer;
