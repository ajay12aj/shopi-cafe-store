
import {
  createContext,
  useCallback,
  useContext,
  useMemo
} from "react";

import useLocalStorage from "../hooks/useLocalStorage";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useLocalStorage(
    "morrow_cart_v1",
    []
  );

  // Add product or increase existing product quantity.
  const addToCart = useCallback((product, quantity = 1) => {
    if (!product?.id || !Number.isFinite(Number(product.stock))) {
      return false;
    }

    const stock = Math.max(0, Math.floor(Number(product.stock)));

    if (stock <= 0) return false;

    const requestedQuantity = Math.max(
      1,
      Math.floor(Number(quantity) || 1)
    );

    setCartItems((previousItems) => {
      const items = Array.isArray(previousItems)
        ? previousItems
        : [];

      const existingItem = items.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return items.map((item) => {
          if (item.id !== product.id) return item;

          return {
            ...item,
            ...product,
            quantity: Math.min(
              stock,
              item.quantity + requestedQuantity
            )
          };
        });
      }

      return [
        ...items,
        {
          ...product,
          quantity: Math.min(stock, requestedQuantity)
        }
      ];
    });

    return true;
  }, [setCartItems]);

  // Remove an individual product.
  const removeFromCart = useCallback((productId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  }, [setCartItems]);

  // Update product quantity.
  const updateCartQuantity = useCallback(
    (productId, quantity) => {
      const requestedQuantity = Number(quantity);

      if (!Number.isFinite(requestedQuantity)) return;

      if (requestedQuantity <= 0) {
        removeFromCart(productId);
        return;
      }

      setCartItems((previousItems) =>
        previousItems.map((item) => {
          if (item.id !== productId) return item;

          const stock = Math.max(
            0,
            Math.floor(Number(item.stock) || 0)
          );

          return {
            ...item,
            quantity: Math.min(
              stock,
              Math.max(1, Math.floor(requestedQuantity))
            )
          };
        }).filter((item) => item.stock > 0)
      );
    },
    [removeFromCart, setCartItems]
  );

  // Clear all products.
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, [setCartItems]);

  // Total quantity.
  const cartCount = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }, [cartItems]);

  // Total price before shipping.
  const cartSubtotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  const value = useMemo(() => ({
    cartItems,
    cartCount,
    cartSubtotal,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart
  }), [
    cartItems,
    cartCount,
    cartSubtotal,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart
  ]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};

export default CartContext;
