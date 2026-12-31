
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Star
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

import products from "../data/products";
import categories from "../data/categories";

import ProductGrid from "../components/products/ProductGrid";

const Home = () => {
  const { addToCart } = useCart();
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const featuredProducts = products
    .filter((product) => product.featured)
    .slice(0, 4);

  const handleAddToCart = (product, quantity) => {
    const added = addToCart(product, quantity);

    if (added) {
      showToast(`${product.name} added to your bag.`, "success");
    } else {
      showToast("This product is currently unavailable.", "error");
    }
  };

  const handleToggleWishlist = (product) => {
    const wasSaved = wishlistIds.includes(product.id);

    toggleWishlist(product);

    showToast(
      wasSaved
        ? "Removed from your wishlist."
        : "Added to your wishlist.",
      "success"
    );
  };

  return (
    <main className="page-shell home-page">

      <section className="home-hero">
        <div className="home-hero-content">

          <span className="eyebrow">
            FRESHLY ROASTED. THOUGHTFULLY SOURCED.
          </span>

          <h1>
            Coffee that makes
            <br />
            your day <span>better.</span>
          </h1>

          <p>
            Discover carefully selected coffee, beautiful brewing
            essentials and little moments worth slowing down for.
          </p>

          <div className="hero-actions">
            <Link to="/menu" className="button button--primary">
              Explore collection
              <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="text-link">
              Our story
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="hero-note">
            <span className="hero-note-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={14} fill="currentColor" />
              ))}
            </span>

            <span>Made for people who love good coffee.</span>
          </div>
        </div>

        <div className="home-hero-image">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1400"
            alt="Warm and inviting coffee shop interior"
            fetchPriority="high"
          />

          <div className="hero-image-caption">
            <span>THE DAILY RITUAL</span>
            <strong>Make time for a good cup.</strong>
          </div>
        </div>
      </section>

      <section className="section category-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR FAVOURITE</span>
            <h2>Shop by category</h2>
          </div>

          <Link to="/menu" className="text-link">
            View everything
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to={`/menu?category=${encodeURIComponent(category.name)}`}
              className="category-tile"
              key={category.id}
            >
              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />

                <span className="category-arrow">
                  <ArrowUpRight size={19} />
                </span>
              </div>

              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CUSTOMER FAVOURITES</span>
            <h2>Worth waking up for</h2>
            <p>Our most-loved picks, ready for your next coffee break.</p>
          </div>

          <Link to="/menu" className="text-link">
            Shop all products
            <ArrowRight size={17} />
          </Link>
        </div>

        <ProductGrid
          products={featuredProducts}
          wishlistIds={wishlistIds}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
        />
      </section>

      <section className="home-promo">
        <div className="home-promo-image">
          <img
            src="https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=1100"
            alt="Freshly prepared coffee"
            loading="lazy"
          />
        </div>

        <div className="home-promo-content">
          <span className="eyebrow">A BETTER BREW STARTS HERE</span>

          <h2>
            Your coffee corner,
            <br />
            made personal.
          </h2>

          <p>
            From your first morning espresso to a slow Sunday
            pour-over, find the essentials that make every cup special.
          </p>

          <Link to="/menu" className="button button--light">
            Find your coffee
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section home-bottom-note">
        <div>
          <span className="eyebrow">MORE THAN JUST COFFEE</span>
          <h2>A little more thoughtful. A little more delicious.</h2>
        </div>

        <Link to="/about" className="text-link">
          Get to know us
          <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
};

export default Home;
