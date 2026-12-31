
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
  Coffee,
  Heart,
  Menu,
  ShoppingBag,
  X
} from "lucide-react";

import MobileMenu from "./MobileMenu";

const navigationLinks = [
  { label: "Home", path: "/", end: true },
  { label: "Shop", path: "/menu" },
  { label: "Our story", path: "/about" },
  { label: "Contact", path: "/contact" }
];

const Header = ({
  cartCount = 0,
  wishlistCount = 0
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((previous) => !previous);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="site-header">

      <div className="announcement-bar">
        <p>Good coffee. Better everyday rituals.</p>
      </div>

      <div className="header-main">
        <div className="header-inner">

          <Link
            to="/"
            className="brand-logo"
            aria-label="Morrow Coffee home"
          >
            <span className="brand-icon">
              <Coffee size={23} />
            </span>

            <span className="brand-text">
              <strong>MORROW</strong>
              <small>COFFEE & GOODS</small>
            </span>
          </Link>

          <nav
            className="desktop-navigation"
            aria-label="Main navigation"
          >
            {navigationLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "is-active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">

            <Link
              to="/wishlist"
              className="header-action"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart size={21} />

              {wishlistCount > 0 && (
                <span className="header-count">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="header-action cart-action"
              aria-label={`Shopping bag, ${cartCount} items`}
            >
              <ShoppingBag size={21} />
              <span>Bag</span>

              {cartCount > 0 && (
                <span className="header-count">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

          </div>
        </div>
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
      />

    </header>
  );
};

export default Header;
