import { Link, NavLink } from "react-router-dom";
import "../styles/Header.css";

function Header({ cartCount }) {
  return (
    <div className="header">
      <Link to="/" className="logo">
        <h1>🛒 QuickCart</h1>
      </Link>

      <div className="nav">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          🛒 {cartCount}
        </NavLink>
      </div>
    </div>
  );
}

export default Header;