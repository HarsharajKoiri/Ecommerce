import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext"; // ✅ Import context

function Header() {
  const { cartItems } = useContext(CartContext); // ✅ Get cart items

  return (
    <header>
      <div className="logo">Narmada</div>

      <nav>
        <ul>
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
              Contact Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={({ isActive }) => (isActive ? "active" : "")}>
              Cart ({cartItems.length}) {/* ✅ Show cart count */}
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
