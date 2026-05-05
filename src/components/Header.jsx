function Header({ cartItemCount, onCartClick }) {
  return (
    <div className="header">
      <h1>🛒 QuickCart</h1>

      <button onClick={onCartClick}>
        🛒 {cartItemCount}
      </button>
    </div>
  );
}

export default Header;