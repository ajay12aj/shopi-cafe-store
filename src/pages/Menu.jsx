
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

import products from "../data/products";
import ProductGrid from "../components/products/ProductGrid";
import ProductSearch from "../components/products/ProductSearch";
import ProductFilter from "../components/products/ProductFilter";

import useDebounce from "../hooks/useDebounce";

import {
  filterAndSortProducts,
  getProductCategories
} from "../utils/productHelpers";

const Menu = () => {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [sortBy, setSortBy] = useState("featured");

  const debouncedSearch = useDebounce(search, 350);

  const { addToCart } = useCart();
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const categoryOptions = getProductCategories(products);

  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(products, {
      search: debouncedSearch,
      category,
      sortBy
    });
  }, [debouncedSearch, category, sortBy]);

  const handleAddToCart = (product, quantity) => {
    const added = addToCart(product, quantity);

    showToast(
      added
        ? `${product.name} added to your bag.`
        : "Product is unavailable.",
      added ? "success" : "error"
    );
  };

  const handleToggleWishlist = (product) => {
    const wasSaved = wishlistIds.includes(product.id);

    toggleWishlist(product);

    showToast(
      wasSaved ? "Removed from wishlist." : "Added to wishlist.",
      "success"
    );
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSortBy("featured");
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "All" ||
    sortBy !== "featured";

  return (
    <main className="page-shell menu-page">

      <section className="page-intro">
        <div>
          <span className="eyebrow">THE SHOP COLLECTION</span>
          <h1>Good things, brewed well.</h1>
          <p>
            Explore our coffee, tea and brewing essentials.
            Find something you'll love.
          </p>
        </div>
      </section>

      <section className="menu-section">

        <div className="menu-toolbar">
          <ProductSearch
            value={search}
            onChange={setSearch}
            placeholder="Search coffee, tea, equipment..."
          />
        </div>

        <ProductFilter
          categories={categoryOptions}
          selectedCategory={category}
          onCategoryChange={setCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultCount={filteredProducts.length}
          onClearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <ProductGrid
          products={filteredProducts}
          wishlistIds={wishlistIds}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          emptyTitle="No products found"
          emptyDescription="Try another search or change your filters."
        />

      </section>
    </main>
  );
};

export default Menu;
