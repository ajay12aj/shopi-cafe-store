
import { Search } from "lucide-react";
import ProductCard from "./ProductCard";

const ProductGrid = ({
  products = [],
  onAddToCart = () => {},
  wishlistIds = [],
  onToggleWishlist = () => {},
  isLoading = false,
  emptyTitle = "No products found",
  emptyDescription = "Try changing your search or filters."
}) => {
  if (isLoading) {
    return (
      <div className="product-grid-loading" role="status">
        <span className="loading-spinner" />
        <p>Loading products...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <Search size={28} />
        </div>

        <h3>{emptyTitle}</h3>
        <p>{emptyDescription}</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          isWishlisted={wishlistIds.includes(product.id)}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
