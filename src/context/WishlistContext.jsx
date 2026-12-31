
import {
  createContext,
  useCallback,
  useContext,
  useMemo
} from "react";

import useLocalStorage from "../hooks/useLocalStorage";

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useLocalStorage(
    "morrow_wishlist_v1",
    []
  );

  // Add product to wishlist.
  const addToWishlist = useCallback((product) => {
    if (!product?.id) return;

    setWishlistItems((previousItems) => {
      const items = Array.isArray(previousItems)
        ? previousItems
        : [];

      const alreadyExists = items.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) return items;

      return [...items, product];
    });
  }, [setWishlistItems]);

  // Remove product from wishlist.
  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  }, [setWishlistItems]);

  // Toggle wishlist status.
  const toggleWishlist = useCallback((product) => {
    if (!product?.id) return;

    setWishlistItems((previousItems) => {
      const items = Array.isArray(previousItems)
        ? previousItems
        : [];

      const alreadyExists = items.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return items.filter(
          (item) => item.id !== product.id
        );
      }

      return [...items, product];
    });
  }, [setWishlistItems]);

  // Clear wishlist.
  const clearWishlist = useCallback(() => {
    setWishlistItems([]);
  }, [setWishlistItems]);

  // Convenient list of product IDs.
  const wishlistIds = useMemo(
    () => wishlistItems.map((item) => item.id),
    [wishlistItems]
  );

  const wishlistCount = wishlistItems.length;

  const value = useMemo(() => ({
    wishlistItems,
    wishlistIds,
    wishlistCount,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist
  }), [
    wishlistItems,
    wishlistIds,
    wishlistCount,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist
  ]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
};

export default WishlistContext;
