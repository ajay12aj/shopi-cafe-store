
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";

import { formatCurrency } from "../../utils/formatCurrency";
import IconButton from "../common/IconButton";

const ProductCard = ({
  product,
  onAddToCart = () => {},
  isWishlisted = false,
  onToggleWishlist = () => {}
}) => {
  if (!product) return null;

  const isAvailable = product.stock > 0;

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.slug}`}>
          <img
            src={product.image}
            alt={product.imageAlt || product.name}
            loading="lazy"
          />
        </Link>

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        <IconButton
          icon={
            <Heart
              size={19}
              fill={isWishlisted ? "currentColor" : "none"}
            />
          }
          label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          active={isWishlisted}
          pressed={isWishlisted}
          className="wishlist-button"
          onClick={() => onToggleWishlist(product)}
        />
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <div className="product-title-row">
          <Link to={`/product/${product.slug}`}>
            <h3>{product.name}</h3>
          </Link>

          <span className="product-rating">
            <Star size={13} fill="currentColor" />
            {product.rating}
          </span>
        </div>

        <div className="product-bottom">
          <div className="product-price">
            <strong>{formatCurrency(product.price)}</strong>

            {product.originalPrice && (
              <del>{formatCurrency(product.originalPrice)}</del>
            )}
          </div>

          <button
            type="button"
            className="add-product-button"
            disabled={!isAvailable}
            onClick={() => onAddToCart(product, 1)}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag size={17} />
            <span>{isAvailable ? "Add" : "Sold out"}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
