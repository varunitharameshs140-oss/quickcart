function Cart({
  cart,
  setShowCart,
  removeFromCart,
  increaseQty,
  decreaseQty
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🛒 Your Cart</h2>

      {cart.map(item => (
        <div key={item.id}>
          <p>
            {item.name} × {item.quantity} - ₹{item.price * item.quantity}
          </p>

          {/* 👇 Buttons MUST be inside here */}
          <button onClick={() => decreaseQty(item.id)}>-</button>

          <span style={{ margin: "0 10px" }}>
            {item.quantity}
          </span>

          <button onClick={() => increaseQty(item.id)}>+</button>

          <br />

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>

          <hr />
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button onClick={() => setShowCart(false)}>
        Back to Shop
      </button>
    </div>
  );
}

export default Cart;