import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";

import logo from "../assets/images/logo.jpg";
import "../styles/Navbar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/locations", label: "Locations" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );
  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 70);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <header className={sticky ? "header sticky" : "header"}>
      <div className="topHeader">
        <NavLink to="/" className="logoSection" aria-label="Samco Paper — home">
          <img src={logo} alt="" width={58} height={58} />
          <span className="brandText">
            <span className="brandName">Samco Paper Company Ltd</span>
            <span className="brandTagline">Quality paper since 1992</span>
          </span>
        </NavLink>

        <div className="headerRight">
          <div className="headerContact">
            <span>Head office</span>
            <a href="tel:+23733332470">+237 33 33 24 70</a>
          </div>

          <button
            type="button"
            className="themeToggle btn-ripple"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
            <span>{theme === "light" ? "Dark" : "Light"}</span>
          </button>

          <button
            type="button"
            className="menuBtn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className={menuOpen ? "navRow open" : "navRow"}>
        <nav className="nav" id="primary-navigation" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
