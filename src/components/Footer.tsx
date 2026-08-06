import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa6";

import { NavLink } from "react-router-dom";
import "../styles/Footer.css";

/* Replace the placeholder hrefs once the official profiles are confirmed. */
const socials = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: FaFacebookF },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: FaLinkedinIn },
  { label: "X", href: "https://x.com/", icon: FaXTwitter },
  { label: "Instagram", href: "https://www.instagram.com/", icon: FaInstagram },
  { label: "WhatsApp", href: "https://wa.me/23733332470", icon: FaWhatsapp }
];

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/locations", label: "Locations" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" }
];

const productLinks = [
  "Bond Paper",
  "Newsprint Paper",
  "Cardboards",
  "Photocopy Paper",
  "Exercise Books"
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footerContainer">
        {/* COMPANY */}
        <div className="footerColumn">
          <p className="footerBrand">Samco Paper</p>

          <p>
            Cameroon&rsquo;s trusted paper merchant, supplying quality paper products
            to the printing, publishing, packaging and stationery industries since
            1992.
          </p>

          <div className="footerSocial">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={`Samco Paper on ${label}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <nav className="footerColumn" aria-label="Footer">
          <h3>Quick Links</h3>

          <ul>
            {quickLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === "/"}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* PRODUCTS */}
        <div className="footerColumn">
          <h3>Products</h3>

          <ul>
            {productLinks.map((product) => (
              <li key={product}>{product}</li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footerColumn">
          <h3>Contact</h3>

          <dl className="footerContact">
            <div>
              <dt>Head Office</dt>
              <dd>
                Manga William Avenue
                <br />
                Limbe, Cameroon
              </dd>
            </div>

            <div>
              <dt>Telephone</dt>
              <dd>
                <a href="tel:+23733332470">+237 33 33 24 70</a>
              </dd>
            </div>

            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:info@samcopaper.net">info@samcopaper.net</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="footerBottom">
        <div className="footerBottomInner">
          <p>&copy; {year} Samco Paper Company Limited. All rights reserved.</p>
          <p>Insist on quality. Insist on Samco Paper.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
