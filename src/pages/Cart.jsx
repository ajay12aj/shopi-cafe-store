
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  Trash2
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

import { formatCurrency } from "../utils/formatCurrency";
import {
  calculateCartSubtotal,
  calculateShipping
} from "../utils/productHelpers";

import QuantitySelector from "../components/products/QuantitySelector";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateCartQuantity,
    clearCart
  } = useCart();

  const { showToast } = useToast();

  const subtotal = calculateCartSubtotal(cartItems);
  const shipping = calculateShipping(subtotal);
  const total = subtotal + shipping;

  const itemCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0
  );

  const handleRemove = (item) => {
    removeFromCart(item.id);
    showToast(`${item.name} removed from your bag.`, "info");
  };

  if (cartItems.length === 0) {
    return (
      <main className="page-shell cart-page">
        <div className="empty-state cart-empty-state">
          <div className="empty-state-icon">
            <ShoppingBag size={32} />
          </div>

          <span className="eyebrow">YOUR SHOPPING BAG</span>
          <h1>Your bag is taking a break.</h1>

          <p>
            You haven't added anything yet.
            Explore our collection and find something you'll love.
          </p>

          <Link to="/menu" className="button button--primary">
            Explore products
            <ArrowRight size={18} />
          </Link>

          <Link to="/wishlist" className="text-link">
            Visit your wishlist
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell cart-page">

      <section className="page-intro">
        <span className="eyebrow">YOUR SELECTION</span>
        <h1>Your shopping bag.</h1>
        <p>{itemCount} items ready for your next coffee ritual.</p>
      </section>

      <section className="cart-layout">

        <div className="cart-items-section">
          <div className="cart-section-heading">
            <h2>Bag contents</h2>

            <button
              type="button"
              className="text-button cart-clear-button"
              onClick={() => {
                clearCart();
                showToast("Your shopping bag has been cleared.", "info");
              }}
            >
              <Trash2 size={16} />
              Clear bag
            </button>
          </div>

          <div className="cart-items-list">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>

                <Link
                  to={`/product/${item.slug}`}
                  className="cart-item-image"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.name}
                  />
                </Link>

                <div className="cart-item-details">
                  <span className="product-category">{item.category}</span>

                  <Link to={`/product/${item.slug}`}>
                    <h3>{item.name}</h3>
                  </Link>

                  {item.weight && (
                    <p className="cart-item-meta">{item.weight}</p>
                  )}

                  <div className="cart-item-controls">
                    <QuantitySelector
                      value={item.quantity}
                      min={1}
                      max={item.stock}
                      onChange={(quantity) =>
                        updateCartQuantity(item.id, quantity)
                      }
                    />

                    <button
                      type="button"
                      className="cart-remove-button"
                      onClick={() => handleRemove(item)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="cart-item-price">
                  <strong>
                    {formatCurrency(item.price * item.quantity)}
                  </strong>

                  <span>{formatCurrency(item.price)} each</span>
                </div>

              </article>
            ))}
          </div>

          <Link to="/menu" className="text-link continue-shopping">
            <ArrowRight size={17} />
            Continue shopping
          </Link>
        </div>

        <aside className="cart-summary">
          <h2>Order summary</h2>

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

          {subtotal > 0 && subtotal < 999 && (
            <p className="shipping-hint">
              Add {formatCurrency(999 - subtotal)} more for free demo shipping.
            </p>
          )}

          <div className="summary-total">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>

          <Link
            to="/checkout"
            className="button button--primary checkout-button"
          >
            Proceed to checkout
            <ArrowRight size={18} />
          </Link>

          <p className="summary-disclaimer">
            Frontend demo checkout. No real payment is processed.
          </p>
        </aside>

      </section>
    </main>
  );
};

export default Cart;
