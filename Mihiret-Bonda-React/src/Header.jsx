import { useState } from "react";
import "./Header.css";
import { useTheme } from "./ThemeContext";

const Header = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  const toggleMobileMenu = () => {
    setIsMenuActive((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMenuActive(false);
  };

  return (
    <header>
      <h1>Welcome to Mihiret Bonda 😊</h1>
      <nav>
        <div className="navContainer">
          <a href="#home">Home</a>
          <a href="#about_us">About us</a>
          <a href="#product_service">Products</a>
          <a href="#contact">Contact</a>
          <a href="#location">Location</a>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-label={
              isDarkMode ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {isDarkMode ? (
              <span className="sun-icon">☀️</span>
            ) : (
              <span className="moon-icon">🌙</span>
            )}
          </button>
        </div>

        <button
          type="button"
          className="hamburg"
          id="hamburg"
          onClick={toggleMobileMenu}
          aria-label="Open mobile menu"
          aria-expanded={isMenuActive}
        >
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <div
          className={`dropdown ${isMenuActive ? "active" : ""}`}
          id="dropdown"
          onClick={(e) => {
            if (e.target.closest("a")) {
              closeMobileMenu();
            }
          }}
        >
          <button
            type="button"
            className="cancel"
            id="cancel"
            onClick={toggleMobileMenu}
            aria-label="Close mobile menu"
          />
          <a href="#home">Home</a>
          <a href="#about_us">About Us</a>
          <a href="#product_service">Products & Services</a>
          <a href="#contact">Contact</a>
          <a href="#location">Location</a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
