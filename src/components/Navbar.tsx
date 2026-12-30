import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
  FaPhoneAlt,
  FaEnvelope,
  FaChevronDown,
  FaWhatsapp
} from "react-icons/fa";

import logo from "../assets/images/logo.png";
import logoReversed from "../assets/images/logo-reversed.png";
import {
  company,
  primaryEmail,
  primaryPhone,
  telHref,
  whatsappLink
} from "../data/company";
import { categories } from "../data/products";
import { useLanguage } from "../i18n/useLanguage";
import "../styles/Navbar.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/* Below this width the links move into the drawer. Keep in step with Navbar.css. */
const DESKTOP = "(min-width: 960px)";

function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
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

  /* The header's top row scrolls away (sticky with a negative top). --p says how far
     along that is, from 0 to 1, and CSS uses it to scale the logo. Nothing here may
     change the header's height: a header that resizes on scroll moves the page, which
     changes the scroll position, which resizes the header again. */
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let distance = 1;
    let frame = 0;

    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / distance));
      header.style.setProperty("--p", progress.toFixed(3));
    };

    const measure = () => {
      distance = -parseFloat(getComputedStyle(header).top) || 1;
      update();
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  /* Slide the tab that hangs from the sheet line to the current page's link. */
  useLayoutEffect(() => {
    const list = navRef.current;
    if (!list) return;

    const place = () => {
      const current = list.querySelector<HTMLElement>(".navItem.isCurrent");

      list.style.setProperty("--tab-x", `${current?.offsetLeft ?? 0}px`);
      list.style.setProperty("--tab-w", `${current?.offsetWidth ?? 0}px`);
    };

    place();

    /* Widths change with the language and once the web font arrives. */
    const observer = new ResizeObserver(place);
    observer.observe(list);

    return () => observer.disconnect();
  }, [pathname, lang]);

  /* The drawer belongs to small screens: close it if the window grows past them. */
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    const handleChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    desktop.addEventListener("change", handleChange);

    return () => desktop.removeEventListener("change", handleChange);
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
      className="iconBtn"
      onClick={toggleTheme}
      aria-label={theme === "light" ? t.nav.theme.toDark : t.nav.theme.toLight}
      title={theme === "light" ? t.nav.theme.toDark : t.nav.theme.toLight}
    >
      {theme === "light" ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
    </button>
  );

  const contactLinks = (
    <>
      <a className="headerContact" href={telHref(primaryPhone)}>
        <FaPhoneAlt aria-hidden="true" />
        {primaryPhone}
      </a>

      <a className="headerContact" href={`mailto:${primaryEmail}`}>
        <FaEnvelope aria-hidden="true" />
        {primaryEmail}
      </a>
    </>
  );

  const itemClass = (to: string) =>
    pathname === to ? "navItem isCurrent" : "navItem";

  return (
    <>
      <header className="header" ref={headerRef}>
        {/* Phones and tablets: the two contacts, above the bar */}
        <div className="contactStrip">{contactLinks}</div>

        <div className="bar">
          <Link to="/" className="logoSection" aria-label={company.legalName}>
            <img
              src={theme === "dark" ? logoReversed : logo}
              alt=""
              width={704}
              height={448}
            />
          </Link>

          {/* Carries on from the sheet the elephant is pulling off the reel */}
          <span className="sheetLine" aria-hidden="true" />

          <div className="barTop">
            <Link to="/" className="brandText" tabIndex={-1} aria-hidden="true">
              <span className="brandName">Samco Paper</span>
              <span className="brandTagline">{t.common.since}</span>
            </Link>

            <div className="headerActions">
              {contactLinks}

              <a
                className="iconBtn"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.common.whatsapp}
                title={t.common.whatsapp}
              >
                <FaWhatsapp aria-hidden="true" />
              </a>

              {languageSwitch}
              {themeButton}
            </div>
          </div>

          <div className="barNav">
            <nav aria-label={t.nav.primary}>
              <ul className="nav" ref={navRef}>
                {links.map((link) =>
                  link.to === "/products" ? (
                    <li
                      key={link.to}
                      ref={productsItemRef}
                      className={
                        productsOpen ? `${itemClass(link.to)} open` : itemClass(link.to)
                      }
                    >
                      <button
                        type="button"
                        className="navTrigger"
                        aria-expanded={productsOpen}
                        aria-haspopup="true"
                        aria-current={pathname === link.to ? "page" : undefined}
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
                    <li key={link.to} className={itemClass(link.to)}>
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

              <a className="drawerContact" href={telHref(primaryPhone)}>
                <FaPhoneAlt aria-hidden="true" />
                {primaryPhone}
              </a>

              <a className="drawerContact" href={`mailto:${primaryEmail}`}>
                <FaEnvelope aria-hidden="true" />
                {primaryEmail}
              </a>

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
