import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
  FaPhoneAlt,
  FaEnvelope,
  FaRegClock,
  FaChevronDown,
  FaWhatsapp
} from "react-icons/fa";

import logo from "../assets/images/logo.jpg";
import { company, whatsappLink } from "../data/company";
import { categories } from "../data/products";
import { useLanguage } from "../i18n/useLanguage";
import "../styles/Navbar.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );

  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const productsItemRef = useRef<HTMLLIElement>(null);

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/products", label: t.nav.products },
    { to: "/locations", label: t.nav.locations },
    { to: "/gallery", label: t.nav.gallery },
    { to: "/contact", label: t.nav.contact }
  ];

  /* Condense the header once the page starts scrolling. */
  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 60);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close the products menu on outside click. */
  useEffect(() => {
    if (!productsOpen) return;

    const handleClick = (e: MouseEvent) => {
      if (!productsItemRef.current?.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);

    return () => document.removeEventListener("mousedown", handleClick);
  }, [productsOpen]);

  /* Escape closes whichever layer is open. */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;

      setProductsOpen(false);
      setMenuOpen((open) => {
        if (open) menuBtnRef.current?.focus();
        return false;
      });
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  /* Lock body scroll and trap focus while the drawer is open. */
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;
    const focusable = drawer?.querySelectorAll<HTMLElement>(FOCUSABLE);
    focusable?.[0]?.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !drawer) return;

      const items = drawer.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleTab);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleTab);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);

    try {
      localStorage.setItem("theme", newTheme);
    } catch {
      /* storage unavailable — the choice simply will not persist */
    }
  };

  const languageSwitch = (
    <div className="langSwitch" role="group" aria-label={t.nav.language}>
      <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
      <button type="button" aria-pressed={lang === "fr"} onClick={() => setLang("fr")}>
        FR
      </button>
    </div>
  );

  const themeButton = (
    <button
      type="button"
      className="themeToggle"
      onClick={toggleTheme}
      aria-label={theme === "light" ? t.nav.theme.toDark : t.nav.theme.toLight}
    >
      {theme === "light" ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
      <span>{theme === "light" ? t.nav.theme.dark : t.nav.theme.light}</span>
    </button>
  );

  return (
    <>
      <header className={sticky ? "header sticky" : "header"}>
        {/* Utility strip */}
        <div className="utilityBar">
          <div className="utilityInner">
            <div className="utilityContacts">
              <a href={company.primaryPhoneHref}>
                <FaPhoneAlt aria-hidden="true" />
                {company.primaryPhone}
              </a>

              <a className="utilityEmail" href={`mailto:${company.primaryEmail}`}>
                <FaEnvelope aria-hidden="true" />
                {company.primaryEmail}
              </a>

              <span className="utilityHours">
                <FaRegClock aria-hidden="true" />
                {t.common.hoursWeekdays}
              </span>
            </div>

            <div className="utilityActions">
              {languageSwitch}
              {themeButton}
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className="mainBar">
          <div className="mainInner">
            <Link to="/" className="logoSection" aria-label={company.legalName}>
              <img src={logo} alt="" width={52} height={52} />
              <span>
                <span className="brandName">Samco Paper</span>
                <span className="brandTagline">{t.common.since}</span>
              </span>
            </Link>

            <div className="navCluster">
              <nav aria-label={t.nav.primary}>
                <ul className="nav">
                  {links.map((link) =>
                    link.to === "/products" ? (
                      <li
                        key={link.to}
                        ref={productsItemRef}
                        className={productsOpen ? "navItem open" : "navItem"}
                      >
                        <button
                          type="button"
                          className="navTrigger"
                          aria-expanded={productsOpen}
                          aria-haspopup="true"
                          onClick={() => setProductsOpen((open) => !open)}
                        >
                          {link.label}
                          <FaChevronDown className="navChevron" aria-hidden="true" />
                        </button>

                        {productsOpen && (
                          <div className="megaMenu">
                            {categories.map((category) => (
                              <Link
                                key={category.id}
                                to={`/products?category=${category.id}`}
                                onClick={() => setProductsOpen(false)}
                              >
                                {lang === "fr" ? category.fr : category.en}
                              </Link>
                            ))}

                            <Link
                              className="megaAll"
                              to="/products"
                              onClick={() => setProductsOpen(false)}
                            >
                              {t.nav.allProducts} →
                            </Link>
                          </div>
                        )}
                      </li>
                    ) : (
                      <li key={link.to} className="navItem">
                        <NavLink to={link.to} end={link.to === "/"}>
                          {link.label}
                        </NavLink>
                      </li>
                    )
                  )}
                </ul>
              </nav>

              <Link to="/contact" className="btn btnPrimary btnSm headerCta btn-ripple">
                {t.nav.quote}
              </Link>
            </div>

            <button
              type="button"
              className="menuBtn"
              ref={menuBtnRef}
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
            >
              <FaBars aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <>
          <div
            className="drawerBackdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          <div
            className="drawer"
            id="mobile-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.primary}
          >
            <div className="drawerHeader">
              <span className="drawerTitle">Samco Paper</span>

              <button
                type="button"
                className="menuBtn"
                onClick={() => {
                  setMenuOpen(false);
                  menuBtnRef.current?.focus();
                }}
                aria-label={t.nav.closeMenu}
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>

            <nav className="drawerNav" aria-label={t.nav.primary}>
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

            <div className="drawerFooter">
              <Link
                to="/contact"
                className="btn btnPrimary btn-ripple"
                onClick={() => setMenuOpen(false)}
              >
                {t.nav.quote}
              </Link>

              <a
                className="drawerContact"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                {t.common.whatsapp}
              </a>

              <a className="drawerContact" href={company.primaryPhoneHref}>
                <FaPhoneAlt aria-hidden="true" />
                {company.primaryPhone}
              </a>

              <a className="drawerContact" href={`mailto:${company.primaryEmail}`}>
                <FaEnvelope aria-hidden="true" />
                {company.primaryEmail}
              </a>

              <span className="drawerContact">
                <FaRegClock aria-hidden="true" />
                {t.common.hoursWeekdays}
              </span>

              <div className="drawerActions">
                {languageSwitch}
                {themeButton}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Navbar;
