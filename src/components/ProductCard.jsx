function ProductCard({ product, onClick }) {
  return (
    <article className="product-card" onClick={onClick}>
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="price">${product.price}</p>
      <p className="rating">⭐ {product.rating}</p>
    </article>
  )
}

export default ProductCard