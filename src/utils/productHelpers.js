
export const getProductCategories = (products = []) => {
  const categories = products
    .map((product) => product.category)
    .filter(Boolean);

  return ["All", ...new Set(categories)];
};

export const getProductBySlug = (products = [], slug) => {
  if (!slug) return null;

  return products.find(
    (product) => product.slug === slug
  ) || null;
};

export const getProductById = (products = [], id) => {
  if (!id) return null;

  return products.find(
    (product) => product.id === id
  ) || null;
};

export const getDiscountPercentage = (product) => {
  if (
    !product ||
    !Number.isFinite(product.price) ||
    !Number.isFinite(product.originalPrice) ||
    product.originalPrice <= product.price ||
    product.originalPrice <= 0
  ) {
    return 0;
  }

  return Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) * 100
  );
};

export const isProductAvailable = (product) => {
  return Boolean(product && Number(product.stock) > 0);
};

export const filterAndSortProducts = (
  products = [],
  {
    search = "",
    category = "All",
    sortBy = "featured"
  } = {}
) => {
  const query = search.trim().toLowerCase();

  let result = products.filter((product) => {
    const matchesCategory =
      category === "All" ||
      product.category === category;

    const searchableText = [
      product.name,
      product.category,
      product.description,
      product.origin
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !query || searchableText.includes(query);

    return matchesCategory && matchesSearch;
  });

  switch (sortBy) {
    case "price-low":
      result.sort((a, b) => a.price - b.price);
      break;

    case "price-high":
      result.sort((a, b) => b.price - a.price);
      break;

    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;

    case "name":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case "featured":
    default:
      result.sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      );
      break;
  }

  return result;
};

export const calculateCartSubtotal = (cartItems = []) => {
  return cartItems.reduce((total, item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;

    return total + price * quantity;
  }, 0);
};

export const calculateShipping = (subtotal) => {
  if (subtotal <= 0) return 0;

  return subtotal >= 999 ? 0 : 49;
};
