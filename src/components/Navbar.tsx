import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

import "../styles/Navbar.css";

import logo from "../assets/hero.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 70);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={sticky ? "header sticky" : "header"}>
      <div className="topHeader">

        <div className="logoSection">

          <img src={logo} alt="Samco Paper Logo" />

          <div>
            <h1>SAMCO PAPER</h1>
            <span>COMPANY LTD</span>
          </div>

        </div>

        <button
          className="menuBtn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      <nav className={menuOpen ? "nav active" : "nav"}>

        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          Home
        </NavLink>

        <NavLink to="/about" onClick={() => setMenuOpen(false)}>
          About
        </NavLink>

        <NavLink to="/locations" onClick={() => setMenuOpen(false)}>
          Locations
        </NavLink>

        <NavLink to="/products" onClick={() => setMenuOpen(false)}>
          Products
        </NavLink>

        <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </NavLink>

      </nav>
    </header>
  );
}

export default Navbar;