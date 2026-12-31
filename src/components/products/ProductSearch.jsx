
import { Search, X } from "lucide-react";

const ProductSearch = ({
  value = "",
  onChange = () => {},
  placeholder = "Search coffee, tea and more...",
  disabled = false
}) => {
  return (
    <div className="search-field">
      <Search size={19} aria-hidden="true" />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        disabled={disabled}
      />

      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onChange("")}
          aria-label="Clear search"
          disabled={disabled}
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
};

export default ProductSearch;
