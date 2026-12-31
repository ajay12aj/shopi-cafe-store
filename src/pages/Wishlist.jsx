
import { Link } from "react-router-dom";
import { ArrowRight, Heart, ShoppingBag } from "lucide-react";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

import ProductGrid from "../components/products/ProductGrid";

const Wishlist = () => {
  const {
    wishlistItems,
    wishlistIds,
    toggleWishlist
  } = useWishlist();

  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (product, quantity) => {
    const added = addToCart(product, quantity);

    showToast(
      added
        ? `${product.name} added to your bag.`
        : "Product unavailable.",
      added ? "success" : "error"
    );
  };

  const handleToggleWishlist = (product) => {
    toggleWishlist(product);
    showToast(`${product.name} removed from wishlist.`, "info");
  };

  return (
    <main className="page-shell wishlist-page">

      <section className="page-intro">
        <span className="eyebrow">YOUR PERSONAL COLLECTION</span>
        <h1>Things you love.</h1>
        <p>
          Keep your favourite coffee and brewing essentials close at hand.
        </p>
      </section>

      <section className="wishlist-section">

        <div className="wishlist-heading">
          <div>
            <h2>Saved favourites</h2>
            <p>
              {wishlistItems.length}{" "}
              {wishlistItems.length === 1 ? "item" : "items"} saved
            </p>
          </div>

          <Link to="/menu" className="text-link">
            Explore more
            <ArrowRight size={17} />
          </Link>
        </div>

        {wishlistItems.length > 0 ? (
          <ProductGrid
            products={wishlistItems}
            wishlistIds={wishlistIds}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        ) : (
          <div className="empty-state wishlist-empty-state">
            <div className="empty-state-icon">
              <Heart size={31} />
            </div>

            <h3>No favourites just yet.</h3>

            <p>
              Save products you love and they will appear here.
            </p>

            <Link to="/menu" className="button button--primary">
              Discover products
              <ShoppingBag size={17} />
            </Link>
          </div>
        )}

      </section>
    </main>
  );
};

export default Wishlist;
