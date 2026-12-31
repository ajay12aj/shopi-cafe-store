
import {
  createContext,
  useCallback,
  useContext,
  useMemo
} from "react";

import useLocalStorage from "../hooks/useLocalStorage";

const OrderContext = createContext(null);

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useLocalStorage(
    "morrow_orders_v1",
    []
  );

  // Persist only the non-sensitive order summary.
  const placeOrder = useCallback((order) => {
    if (!order?.id || !Array.isArray(order.items)) {
      throw new Error("Invalid order information.");
    }

    const safeOrder = {
      id: order.id,
      items: order.items.map((item) => ({
        id: item.id,
        slug: item.slug,
        name: item.name,
        image: item.image,
        imageAlt: item.imageAlt,
        price: Number(item.price),
        quantity: Number(item.quantity)
      })),
      paymentMethod: order.paymentMethod,
      subtotal: Number(order.subtotal),
      shipping: Number(order.shipping),
      total: Number(order.total),
      status: order.status || "Confirmed",
      createdAt: order.createdAt || new Date().toISOString()
    };

    setOrders((previousOrders) => {
      const existingOrders = Array.isArray(previousOrders)
        ? previousOrders
        : [];

      return [
        safeOrder,
        ...existingOrders.filter(
          (item) => item.id !== safeOrder.id
        )
      ].slice(0, 20);
    });

    return safeOrder;
  }, [setOrders]);

  const getOrderById = useCallback(
    (orderId) => {
      return orders.find((order) => order.id === orderId) || null;
    },
    [orders]
  );

  const clearOrders = useCallback(() => {
    setOrders([]);
  }, [setOrders]);

  const latestOrder = orders[0] || null;

  const value = useMemo(() => ({
    orders,
    latestOrder,
    placeOrder,
    getOrderById,
    clearOrders
  }), [
    orders,
    latestOrder,
    placeOrder,
    getOrderById,
    clearOrders
  ]);

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("useOrders must be used inside OrderProvider");
  }

  return context;
};

export default OrderContext;
