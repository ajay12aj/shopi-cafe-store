
import { SlidersHorizontal, X } from "lucide-react";

const ProductFilter = ({
  categories = [],
  selectedCategory = "All",
  onCategoryChange = () => {},
  sortBy = "featured",
  onSortChange = () => {},
  resultCount = 0,
  onClearFilters = () => {},
  hasActiveFilters = false
}) => {
  const categoryOptions = [
    "All",
    ...categories.filter((item) => item !== "All")
  ];

  return (
    <div className="product-filter">

      <div
        className="category-filters"
        role="group"
        aria-label="Filter products by category"
      >
        {categoryOptions.map((item) => (
          <button
            key={item}
            type="button"
            className={`filter-chip ${
              selectedCategory === item ? "is-selected" : ""
            }`}
            aria-pressed={selectedCategory === item}
            onClick={() => onCategoryChange(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="menu-results-heading">
        <div>
          <h2>
            {selectedCategory === "All"
              ? "All products"
              : selectedCategory}
          </h2>

          <p>
            {resultCount} {resultCount === 1 ? "product" : "products"}
          </p>
        </div>

        <div className="filter-actions">

          {hasActiveFilters && (
            <button
              type="button"
              className="text-button"
              onClick={onClearFilters}
            >
              Clear filters
              <X size={15} />
            </button>
          )}

          <label className="sort-control">
            <SlidersHorizontal size={17} />

            <span>Sort:</span>

            <select
              value={sortBy}
              onChange={(event) => onSortChange(event.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name: A to Z</option>
            </select>
          </label>

        </div>
      </div>

    </div>
  );
};

export default ProductFilter;
