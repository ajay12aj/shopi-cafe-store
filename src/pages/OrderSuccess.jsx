
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Check,
  PackageCheck,
  ShoppingBag
} from "lucide-react";

import { useOrders } from "../context/OrderContext";
import { formatCurrency } from "../utils/formatCurrency";

const OrderSuccess = () => {
  const location = useLocation();
  const { latestOrder } = useOrders();

  const order = location.state?.order || latestOrder;

  if (!order) {
    return (
      <main className="page-shell order-success-page">
        <div className="empty-state">
          <ShoppingBag size={34} />

          <h2>No order details found.</h2>
          <p>Start shopping to create a new demo order.</p>

          <Link to="/menu" className="button button--primary">
            Explore products
            <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  const customerName = [
    order.customer?.firstName,
    order.customer?.lastName
  ].filter(Boolean).join(" ");

  const orderDate = order.createdAt
    ? new Date(order.createdAt).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
      })
    : "Not available";

  const paymentLabel = order.paymentMethod === "upi"
    ? "UPI (demo)"
    : "Cash on delivery (demo)";

  const hasCustomerDetails = Boolean(order.customer);

  return (
    <main className="page-shell order-success-page">

      <section className="order-success-main">
        <div className="order-success-icon">
          <Check size={34} strokeWidth={2.5} />
        </div>

        <span className="eyebrow">ORDER CONFIRMED</span>

        <h1>That calls for a good cup.</h1>

        <p>
          Thanks for placing your demo order.
          Your order summary is ready below.
        </p>

        <div className="order-reference">
          <span>ORDER REFERENCE</span>
          <strong>{order.id}</strong>
        </div>
      </section>

      <section className="order-details-layout">

        <div className="order-information">
          <div className="order-block-heading">
            <PackageCheck size={22} />
            <h2>Order details</h2>
          </div>

          <div className="order-info-grid">
            <div>
              <span>Order date</span>
              <strong>{orderDate}</strong>
            </div>

            <div>
              <span>Order status</span>
              <strong className="order-status">
                {order.status || "Confirmed"}
              </strong>
            </div>

            <div>
              <span>Payment method</span>
              <strong>{paymentLabel}</strong>
            </div>

            {customerName && (
              <div>
                <span>Customer</span>
                <strong>{customerName}</strong>
              </div>
            )}
          </div>

          {hasCustomerDetails ? (
            <div className="order-delivery-info">
              <h3>Delivery address</h3>

              <p>{order.customer.address}</p>

              <p>
                {order.customer.city}, {order.customer.state}
                {" - "}{order.customer.pincode}
              </p>

              <p>{order.customer.phone}</p>
            </div>
          ) : (
            <p className="order-demo-note">
              Personal delivery details are not retained in browser
              storage. The saved order summary is shown instead.
            </p>
          )}
        </div>

        <aside className="order-purchased-items">
          <h2>Items ordered</h2>

          {order.items?.map((item) => (
            <div className="checkout-item" key={item.id}>
              <div className="checkout-item-image">
                <img src={item.image} alt={item.imageAlt || item.name} />
                <span>{item.quantity}</span>
              </div>

              <div className="checkout-item-info">
                <strong>{item.name}</strong>
                <span>{formatCurrency(item.price)} each</span>
              </div>

              <strong className="checkout-item-total">
                {formatCurrency(item.price * item.quantity)}
              </strong>
            </div>
          ))}

          <div className="summary-line">
            <span>Subtotal</span>
            <strong>{formatCurrency(order.subtotal)}</strong>
          </div>

          <div className="summary-line">
            <span>Shipping</span>
            <strong>
              {order.shipping === 0
                ? "Free"
                : formatCurrency(order.shipping)}
            </strong>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>{formatCurrency(order.total)}</strong>
          </div>
        </aside>

      </section>

      <div className="order-success-actions">
        <Link to="/menu" className="button button--primary">
          Continue shopping
          <ArrowRight size={18} />
        </Link>

        <Link to="/" className="text-link">
          Back to home
        </Link>
      </div>

      <p className="order-demo-note">
        Demo confirmation only. No real order or payment has been processed.
      </p>

    </main>
  );
};

export default OrderSuccess;
