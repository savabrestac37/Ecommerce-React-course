import { Link } from "react-router-dom";
import { getProductById } from "../Data/products";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const {
    cartItems,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const items = cartItems
    .map((item) => {
      const product = getProductById(item.id);

      if (!product) {
        return null;
      }

      return {
        ...product,
        quantity: item.quantity,
        total: product.price * item.quantity,
      };
    })
    .filter(Boolean);

  const subtotal = items.reduce((total, item) => total + item.total, 0);

  if (items.length === 0) {
    return (
      <main className="page">
        <div className="container">
          <section className="empty-cart">
            <div className="empty-cart-visual" aria-hidden="true">
              <div className="empty-cart-bag" />
              <div className="empty-cart-shadow" />
            </div>
            <div className="empty-cart-content">
              <span className="empty-cart-kicker">Cart Status</span>
              <h1 className="empty-cart-title">
                Your cart is waiting for something good
              </h1>
              <p className="empty-cart-message">
                You have not added any products yet. Browse the catalog and send
                your picks here when you are ready.
              </p>
              <div className="empty-cart-actions">
                <Link to="/" className="btn btn-primary btn-large">
                  Start Shopping
                </Link>
                <Link to="/" className="btn btn-secondary btn-large">
                  View Products
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">
        <h1 className="page-title">Your Cart</h1>
        <div className="checkout-container">
          <section className="checkout-items">
            <h2 className="checkout-section-title">Items</h2>
            {items.map((item) => (
              <article key={item.id} className="checkout-item">
                <img
                  className="checkout-item-image"
                  src={item.image}
                  alt={item.name}
                />
                <div className="checkout-item-details">
                  <h3 className="checkout-item-name">{item.name}</h3>
                  <p className="checkout-item-price">
                    ${item.price.toFixed(2)}
                  </p>
                  <button
                    type="button"
                    className="checkout-remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
                <div className="checkout-item-controls">
                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="quantity-btn"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="quantity-btn"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>
                  <p className="checkout-item-total">
                    ${item.total.toFixed(2)}
                  </p>
                </div>
              </article>
            ))}
          </section>

          <aside className="checkout-summary">
            <h2 className="checkout-section-title">Summary</h2>
            <div className="checkout-total">
              <span className="checkout-total-label">Subtotal</span>
              <span className="checkout-total-value">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="checkout-total">
              <span className="checkout-total-label">Shipping</span>
              <span className="checkout-total-value">Free</span>
            </div>
            <div className="checkout-total">
              <span className="checkout-total-label checkout-total-final">
                Total
              </span>
              <span className="checkout-total-value checkout-total-final">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <Link to="/" className="btn btn-primary btn-block">
              Keep Shopping
            </Link>
            <Link
              to="/"
              className="btn checkout-buy-btn btn-block"
              onClick={clearCart}
            >
              Buy Now
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
