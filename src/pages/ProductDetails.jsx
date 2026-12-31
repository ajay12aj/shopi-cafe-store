
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Truck
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

import products from "../data/products";
import { formatCurrency } from "../utils/formatCurrency";
import { getProductBySlug } from "../utils/productHelpers";

const ProductDetails = () => {
  const { slug } = useParams();

  const product = getProductBySlug(products, slug);

  const { addToCart } = useCart();
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <main className="page-shell not-found-page">
        <div className="empty-state">
          <h1>Product not found</h1>
          <p>This product may have been removed or the link is incorrect.</p>
          <Link to="/menu" className="button button--primary">
            <ArrowLeft size={17} />
            Back to shop
          </Link>
        </div>
      </main>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const isAvailable = product.stock > 0;

  const handleAdd = () => {
    const added = addToCart(product, quantity);

    showToast(
      added ? `${product.name} added to your bag.` : "Product unavailable.",
      added ? "success" : "error"
    );
  };

  const handleWishlist = () => {
    toggleWishlist(product);

    showToast(
      isWishlisted
        ? "Removed from your wishlist."
        : "Added to your wishlist.",
      "success"
    );
  };

  return (
    <main className="page-shell product-details-page">

      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/menu">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="product-detail">

        <div className="product-detail-image">
          <img src={product.image} alt={product.imageAlt || product.name} />

          {product.badge && (
            <span className="product-badge">{product.badge}</span>
          )}
        </div>

        <div className="product-detail-info">
          <span className="eyebrow">{product.category}</span>

          <h1>{product.name}</h1>

          <div className="detail-rating">
            <span>
              <Star size={16} fill="currentColor" />
              {product.rating}
            </span>
            <span>({product.reviews} reviews)</span>
          </div>

          <div className="detail-price">
            <strong>{formatCurrency(product.price)}</strong>

            {product.originalPrice && (
              <del>{formatCurrency(product.originalPrice)}</del>
            )}
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-specifications">
            {product.weight && (
              <div>
                <span>Size</span>
                <strong>{product.weight}</strong>
              </div>
            )}

            {product.roast && (
              <div>
                <span>Roast</span>
                <strong>{product.roast}</strong>
              </div>
            )}

            {product.origin && (
              <div>
                <span>Origin</span>
                <strong>{product.origin}</strong>
              </div>
            )}
          </div>

          {product.tastingNotes?.length > 0 && (
            <div className="tasting-notes">
              <h3>Tasting notes</h3>

              <div className="tasting-tags">
                {product.tastingNotes.map((note) => (
                  <span key={note}>{note}</span>
                ))}
              </div>
            </div>
          )}

          <div className="stock-status">
            <span className={`stock-dot ${isAvailable ? "available" : "unavailable"}`} />
            {isAvailable ? `${product.stock} items available` : "Out of stock"}
          </div>

          <div className="purchase-actions">

            <div className="quantity-control">
              <button
                type="button"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>

              <span aria-live="polite">{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((current) =>
                    Math.min(product.stock, current + 1)
                  )
                }
                disabled={!isAvailable || quantity >= product.stock}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              className="button button--primary detail-add-button"
              disabled={!isAvailable}
              onClick={handleAdd}
            >
              <ShoppingBag size={18} />
              Add to bag
            </button>

            <button
              type="button"
              className={`icon-button detail-wishlist ${isWishlisted ? "is-active" : ""}`}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={isWishlisted}
              onClick={handleWishlist}
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </button>

          </div>

          <div className="delivery-note">
            <Truck size={20} />
            <div>
              <strong>Made for your daily ritual</strong>
              <p>Thoughtfully selected products, packed with care.</p>
            </div>
          </div>

        </div>
      </section>

      <section className="section detail-description-section">
        <span className="eyebrow">GET TO KNOW YOUR COFFEE</span>
        <h2>Good things are in the details.</h2>
        <p>{product.description}</p>

        <Link to="/menu" className="text-link">
          Continue shopping
          <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
};

export default ProductDetails;
