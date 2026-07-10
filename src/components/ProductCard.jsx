import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card-content">
      <h3 className="product-card-name">{product.name}</h3>
      <p className="product-card-price">${product.price}</p>
      <div className="product-card-actions">
        <Link to={`/products/${product.id}`} className="btn btn-secondary">
          View Details
        </Link>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => addToCart(product.id)}
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}
