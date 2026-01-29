import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext); // ✅ Get addToCart from context
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        const found = res.data.products.find((p) => p.id === parseInt(id));
        if (found) setProduct(found);
        else setError(true);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ margin: "30px" }}>Loading...</p>;
  if (error) return <p style={{ margin: "30px" }}>Product Not Found</p>;

  return (
    <section className="product-details">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-container">
        <div className="details-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="details-info">
          <h2>{product.title}</h2>
          <p className="price">Price: ${product.price}</p>
          <p>Category: {product.category}</p>
          <p>Rating: ⭐ {product.rating}</p>

          {product.stock > 0 ? (
            <p className="in-stock">In Stock</p>
          ) : (
            <p className="out-stock">Out of Stock</p>
          )}

          <button
            className="buy-btn"
            disabled={product.stock === 0}
            onClick={() => addToCart(product)} // ✅ Add to Cart instead of alert
          >
            Add to Cart
          </button>
          <button className="buy-btn" disabled={product.stock === 0} onClick={() => alert("Purchased successfully!")} > Buy Now </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
