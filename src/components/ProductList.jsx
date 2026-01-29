import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"
import axios from "axios"

function ProductList({ onSelectProduct }) {
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  // Fetch products from API
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then(res => setProducts(res.data.products))
      .catch(err => {
        console.error(err)
        setError(true)
      })
      .finally(() => setLoading(false))
  }, [])

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(p => p.category === selectedCategory)

  if (loading) return <p style={{ margin: "30px" }}>Loading products...</p>
  if (error) return <p style={{ margin: "30px" }}>Failed to load products</p>

  return (
    <section className="product-section">
      <div className="filter-box">
        <h3>Filter</h3>
        {["all", "smartphones", "laptops", "fragrances"].map(cat => (
          <label key={cat}>
            <input
              type="radio"
              checked={selectedCategory === cat}
              onChange={() => setSelectedCategory(cat)}
            />{" "}
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </label>
        ))}
      </div>

      <div className="product-list">
        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => onSelectProduct(product)}
            />
          ))
        )}
      </div>
    </section>
  )
}

export default ProductList
