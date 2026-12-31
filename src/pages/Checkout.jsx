
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  MapPin,
  ShoppingBag,
  Wallet
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { useToast } from "../context/ToastContext";

import { formatCurrency } from "../utils/formatCurrency";
import {
  calculateCartSubtotal,
  calculateShipping
} from "../utils/productHelpers";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: ""
};

const Checkout = () => {
  const navigate = useNavigate();

  const { cartItems, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { showToast } = useToast();

  const [form, setForm] = useState(initialForm);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const subtotal = calculateCartSubtotal(cartItems);
  const shipping = calculateShipping(subtotal);
  const total = subtotal + shipping;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    if (cartItems.length === 0) {
      navigate("/cart");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const order = {
        id: `MRW-${Date.now().toString().slice(-8)}`,
        items: cartItems.map((item) => ({
          ...item,
          quantity: Number(item.quantity)
        })),
        customer: { ...form },
        paymentMethod,
        subtotal,
        shipping,
        total,
        status: "Confirmed",
        createdAt: new Date().toISOString()
      };

      // Persist a non-sensitive order summary.
      placeOrder(order);

      // Clear the shopping cart after successful placement.
      clearCart();

      showToast("Your demo order has been confirmed.", "success");

      navigate("/order-success", {
        replace: true,
        state: { order }
      });
    } catch (submitError) {
      console.error("Checkout failed:", submitError);

      setError("Unable to complete checkout. Please try again.");
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <main className="page-shell checkout-page">
        <div className="empty-state">
          <ShoppingBag size={34} />
          <h2>Your bag is empty.</h2>
          <p>Add products before proceeding to checkout.</p>

          <Link to="/menu" className="button button--primary">
            Explore products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell checkout-page">

      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/cart">Shopping bag</Link>
        <span>/</span>
        <span>Checkout</span>
      </div>

      <section className="page-intro">
        <span className="eyebrow">ALMOST THERE</span>
        <h1>Checkout.</h1>
        <p>A few details and your order will be ready.</p>
      </section>

      <form className="checkout-layout" onSubmit={handleSubmit}>

        <div className="checkout-form-section">

          <section className="checkout-form-block">
            <div className="checkout-block-heading">
              <span className="checkout-step-number">01</span>
              <div>
                <h2>Contact information</h2>
                <p>Where can we reach you?</p>
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="firstName">First name</label>
                <input
                  id="firstName"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  autoComplete="given-name"
                  minLength={2}
                  maxLength={50}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="lastName">Last name</label>
                <input
                  id="lastName"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  autoComplete="family-name"
                  minLength={2}
                  maxLength={50}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={120}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="phone">Mobile number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number."
                  maxLength={10}
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                />
              </div>
            </div>
          </section>

          <section className="checkout-form-block">
            <div className="checkout-block-heading">
              <span className="checkout-step-number">02</span>
              <div>
                <h2>Delivery address</h2>
                <p>Where should we send your order?</p>
              </div>
              <MapPin size={21} />
            </div>

            <div className="form-field">
              <label htmlFor="address">Street address</label>
              <textarea
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                minLength={8}
                maxLength={200}
                autoComplete="street-address"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  autoComplete="address-level2"
                  maxLength={60}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  autoComplete="address-level1"
                  maxLength={60}
                  required
                />
              </div>
            </div>

            <div className="form-field checkout-pincode">
              <label htmlFor="pincode">PIN code</label>
              <input
                id="pincode"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                pattern="[1-9][0-9]{5}"
                title="Enter a valid 6-digit Indian PIN code."
                maxLength={6}
                inputMode="numeric"
                autoComplete="postal-code"
                required
              />
            </div>
          </section>

          <section className="checkout-form-block">
            <div className="checkout-block-heading">
              <span className="checkout-step-number">03</span>
              <div>
                <h2>Payment method</h2>
                <p>Choose a demo payment option.</p>
              </div>
            </div>

            <div className="payment-options">

              <label className={`payment-option ${paymentMethod === "cod" ? "is-selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />

                <Wallet size={21} />

                <span>
                  <strong>Cash on delivery</strong>
                  <small>Demo selection</small>
                </span>

                {paymentMethod === "cod" && <CheckCircle2 size={19} />}
              </label>

              <label className={`payment-option ${paymentMethod === "upi" ? "is-selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                />

                <CreditCard size={21} />

                <span>
                  <strong>UPI payment</strong>
                  <small>No actual transaction</small>
                </span>

                {paymentMethod === "upi" && <CheckCircle2 size={19} />}
              </label>

            </div>

            <p className="payment-disclaimer">
              No real payment or delivery booking will take place.
            </p>
          </section>

        </div>

        <aside className="checkout-summary">
          <h2>Your order</h2>

          <div className="checkout-items">
            {cartItems.map((item) => (
              <div className="checkout-item" key={item.id}>
                <div className="checkout-item-image">
                  <img src={item.image} alt={item.name} />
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
          </div>

          <div className="summary-line">
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>

          <div className="summary-line">
            <span>Shipping</span>
            <strong>
              {shipping === 0 ? "Free" : formatCurrency(shipping)}
            </strong>
          </div>

          <div className="summary-total">
            <span>Total payable</span>
            <strong>{formatCurrency(total)}</strong>
          </div>

          {error && (
            <p className="form-error" role="alert">{error}</p>
          )}

          <button
            type="submit"
            className="button button--primary checkout-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : "Place demo order"}
            <ArrowRight size={18} />
          </button>

          <Link to="/cart" className="text-link checkout-back-link">
            <ArrowLeft size={16} />
            Return to bag
          </Link>
        </aside>

      </form>
    </main>
  );
};

export default Checkout;
