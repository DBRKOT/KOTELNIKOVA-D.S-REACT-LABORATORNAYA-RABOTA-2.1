import { NavLink, Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Menu() {
  const { theme, toggleTheme, cartItems } = useContext(ThemeContext);

  const navLinkStyle = ({ isActive }) => {
    return {
      color: isActive ? "red" : theme === "dark" ? "#fff" : "#000",
      fontWeight: isActive ? "bold" : "normal",
      marginRight: "10px",
      textDecoration: "none"
    };
  };

  return (
    <nav style={{ marginBottom: "20px", padding: "10px", backgroundColor: theme === "dark" ? "#333" : "#f0f0f0" }}>
      <NavLink to="/" end style={navLinkStyle}>
        Главная
      </NavLink>
      <NavLink to="/about" style={navLinkStyle}>
        О нас
      </NavLink>
      <Link to="/product/1" style={navLinkStyle({})}>Товар 1</Link>
      <Link to="/product/2" style={navLinkStyle({})}>Товар 2</Link>
      <Link to="/cart" style={navLinkStyle({})}>Корзина ({cartItems.length})</Link>{/*на корзину*/}
      <Link to="/login" style={navLinkStyle({})}>Вход</Link>
      <button onClick={toggleTheme} style={{ marginLeft: "20px" }}>
        Переключить тему ({theme})
      </button>
    </nav>
  );
}

export default Menu;