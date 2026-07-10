import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/auth-context";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { currentUser, logout } = useContext(AuthContext);
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          ShopHub
        </Link>

        <div className="navbar-links">
          <Link to="/" className="navbar-link">
            Home
          </Link>
          <Link to="/checkout" className="navbar-link">
            Cart ({cartCount})
          </Link>
        </div>

        <div className="navbar-auth">
          {currentUser ? (
            <div className="navbar-auth-links">
              <div className="navbar-user-chip">
                <span className="navbar-user-label">Signed in as</span>
                <span className="navbar-user-email">{currentUser.email}</span>
              </div>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="navbar-auth-links">
              <Link to="/auth" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/auth" className="btn btn-primary">
                Signup
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
