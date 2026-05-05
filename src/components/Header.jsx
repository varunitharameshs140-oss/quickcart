import "../styles/Header.css";

function Header({ cart, setShowCart }) {
  return (
    <header className="header">
      <h1>🛒 QuickCart</h1>
      <p>Your one-stop shop</p>

      <div className="cart" onClick={() => setShowCart(true)}>
        🛒 {cart.length}
      </div>
    </header>
  );
}

export default Header;