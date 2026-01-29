import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
    const { cartItems, increment, decrement, removeItem } = useContext(CartContext);

    if (cartItems.length === 0) return <p className="cart-section">Cart is empty</p>;

    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <section className="cart-section">
            <h2>Your Cart</h2>
            {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                    <img src={item.thumbnail} alt={item.title} />
                    <div className="cart-item-details">
                        <h4>{item.title}</h4>
                        <p>Price: ${item.price}</p>
                        <p>Quantity: {item.quantity}</p>
                        <div className="cart-buttons">
                            <button onClick={() => increment(item.id)}>+</button>
                            <button onClick={() => decrement(item.id)}>-</button>
                            <button onClick={() => removeItem(item.id)}>Remove</button>
                        </div>
                    </div>
                </div>
            ))}
            <h3 className="cart-total">Total: ${total.toFixed(2)}</h3>
            <button className="buy-btn"  onClick={() => alert("Purchased successfully!")} > Buy Now </button>

        </section>
    );
}

export default Cart;
