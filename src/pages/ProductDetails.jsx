import { Link, useParams } from "react-router-dom";
import { getProductById } from "../Data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = getProductById(id);

  if (!product) {
    return (
      <main className="page">
        <div className="container">
          <h1 className="page-title">Product Not Found</h1>
          <Link to="/" className="btn btn-secondary">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">
        <div className="product-detail">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div>
            <h1 className="product-detail-name">{product.name}</h1>
            <p className="product-detail-price">${product.price}</p>
            <p className="product-detail-description">{product.description}</p>
            <div className="product-card-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => addToCart(product.id)}
              >
                Add To Cart
              </button>
              <Link to="/" className="btn btn-secondary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
