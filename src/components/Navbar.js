import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme, colors } = useTheme();

  const closeMenu = () => setIsOpen(false);

  const linkClass = ({ isActive }) => `navbar-link${isActive ? " active" : ""}`;
  const linkStyle = ({ isActive }) => ({
    color: isActive ? colors.primary : colors.textSecondary,
  });

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">🚛</span>
          <span className="logo-text">Transport TP</span>
        </Link>

        <ul className={`navbar-menu${isOpen ? " active" : ""}`}>
          <li className="navbar-item">
            <NavLink to="/" end className={linkClass} style={linkStyle} onClick={closeMenu}>
              🏠 Bosh sahifa
            </NavLink>
          </li>
          <li className="navbar-item">
            <NavLink to="/learn" className={linkClass} style={linkStyle} onClick={closeMenu}>
              📚 O'quv kursi
            </NavLink>
          </li>
          <li className="navbar-item">
            <NavLink to="/solver" className={linkClass} style={linkStyle} onClick={closeMenu}>
              🧮 Masala yechish
            </NavLink>
          </li>
          <li className="navbar-item">
            <NavLink to="/guide" className={linkClass} style={linkStyle} onClick={closeMenu}>
              📖 Qo'llanma
            </NavLink>
          </li>
        </ul>

        <div className="navbar-right">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title={isDark ? "Kun rejimi" : "Tun rejimi"}
            style={{
              background: isDark ? "rgba(0, 212, 255, 0.1)" : "rgba(0, 132, 255, 0.1)",
              color: colors.primary,
              border: `1px solid ${colors.primary}40`,
            }}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            style={{ color: colors.primary }}
            aria-label="Menyu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
