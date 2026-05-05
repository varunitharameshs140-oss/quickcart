import { Link } from "react-router-dom";

function Cart({ cart, removeFromCart, increaseQty, decreaseQty }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <p>
            {item.name} × {item.quantity} - ₹
            {item.price * item.quantity}
          </p>

          <button onClick={() => decreaseQty(item.id)}>-</button>
          <span> {item.quantity} </span>
          <button onClick={() => increaseQty(item.id)}>+</button>

          <br />

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>

          <hr />
        </div>
      ))}

      <h3 className="total">Total: ₹{total}</h3>

      <Link to="/">
        <button>Back to Shop</button>
      </Link>
    </div>
  );
}

export default Cart;