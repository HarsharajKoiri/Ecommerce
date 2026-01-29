import ProductList from "./ProductList"
import { useNavigate } from "react-router-dom"

function Home() {
  const navigate = useNavigate()

  return (
    <ProductList
      onSelectProduct={(product) => navigate(`/product/${product.id}`)}
    />
  )
}

export default Home
