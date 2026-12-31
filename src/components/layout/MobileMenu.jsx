
import { NavLink, Link } from "react-router-dom";
import {
  ArrowUpRight,
  Heart,
  ShoppingBag,
  X
} from "lucide-react";

const mobileLinks = [
  { label: "Home", path: "/", end: true },
  { label: "Shop all", path: "/menu" },
  { label: "Our story", path: "/about" },
  { label: "Contact", path: "/contact" }
];

const MobileMenu = ({
  isOpen = false,
  onClose = () => {},
  cartCount = 0,
  wishlistCount = 0
}) => {
  if (!isOpen) return null;

  return (
    <div className="mobile-navigation-wrapper">

      {/* Background overlay */}
      <button
        type="button"
        className="mobile-navigation-overlay"
        aria-label="Close navigation"
        onClick={onClose}
      />

      {/* Menu panel */}
      <nav
        id="mobile-navigation"
        className="mobile-navigation-panel"
        aria-label="Mobile navigation"
      >

        <div className="mobile-navigation-heading">
          <div>
            <span className="eyebrow">EXPLORE MORROW</span>
            <h2>Find your next favourite.</h2>
          </div>

          <button
            type="button"
            className="icon-button mobile-close-button"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation links */}
        <div className="mobile-navigation-links">
          {mobileLinks.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "is-active" : ""}`
              }
            >
              <span className="mobile-nav-number">
                0{index + 1}
              </span>

              <span>{item.label}</span>

              <ArrowUpRight size={19} />
            </NavLink>
          ))}
        </div>

        {/* Quick actions */}
        <div className="mobile-navigation-actions">

          <Link
            to="/wishlist"
            onClick={onClose}
            className="mobile-quick-link"
          >
            <span>
              <Heart size={19} />
              Wishlist
            </span>

            <strong>{wishlistCount}</strong>
          </Link>

          <Link
            to="/cart"
            onClick={onClose}
            className="mobile-quick-link"
          >
            <span>
              <ShoppingBag size={19} />
              Shopping bag
            </span>

            <strong>{cartCount}</strong>
          </Link>

        </div>

        <div className="mobile-navigation-bottom">
          <span>MORROW COFFEE & GOODS</span>
          <p>Make time for a good cup.</p>
        </div>

      </nav>
    </div>
  );
};

export default MobileMenu;
