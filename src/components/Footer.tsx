import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa6";
import { Link, NavLink } from "react-router-dom";

import { branches, company, whatsappLink } from "../data/company";
import { products } from "../data/products";
import { useLanguage } from "../i18n/useLanguage";
import "../styles/Footer.css";

const socials = [
  { label: "Facebook", href: company.socials.facebook, icon: FaFacebookF },
  { label: "LinkedIn", href: company.socials.linkedin, icon: FaLinkedinIn },
  { label: "X", href: company.socials.x, icon: FaXTwitter },
  { label: "Instagram", href: company.socials.instagram, icon: FaInstagram },
  { label: "WhatsApp", href: whatsappLink(), icon: FaWhatsapp }
];

function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const headOffice = branches.find((branch) => branch.isHeadOffice) ?? branches[0];

  const quickLinks = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/locations", label: t.nav.locations },
    { to: "/products", label: t.nav.products },
    { to: "/gallery", label: t.nav.gallery },
    { to: "/contact", label: t.nav.contact }
  ];

  return (
    <footer className="footer">
      <div className="footerContainer">
        {/* COMPANY */}
        <div className="footerColumn">
          <p className="footerBrand">Samco Paper</p>

          <p>{t.footer.blurb}</p>

          <div className="footerSocial">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={`Samco Paper — ${label}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <nav className="footerColumn" aria-label={t.footer.footerNav}>
          <h3>{t.footer.quickLinks}</h3>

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
          <h3>{t.footer.productsTitle}</h3>

          <ul>
            {products.slice(0, 6).map((product) => (
              <li key={product.id}>
                <Link to={`/products?q=${encodeURIComponent(product.name)}`}>
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footerColumn">
          <h3>{t.footer.contactTitle}</h3>

          <dl className="footerContact">
            <div>
              <dt>{t.common.headOffice}</dt>
              <dd>{headOffice.address}</dd>
            </div>

            <div>
              <dt>{t.common.telephone}</dt>
              <dd>
                <a href={company.primaryPhoneHref}>{company.primaryPhone}</a>
              </dd>
            </div>

            <div>
              <dt>{t.common.email}</dt>
              <dd>
                <a href={`mailto:${company.primaryEmail}`}>{company.primaryEmail}</a>
              </dd>
            </div>

            <div>
              <dt>{t.footer.hoursTitle}</dt>
              <dd>
                {t.common.hoursWeekdays}
                <br />
                {t.common.hoursSaturday}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="footerBottom">
        <div className="footerBottomInner">
          <p>
            &copy; {year} {company.legalName}. {t.footer.rights}
          </p>

          <p className="footerLegal">
            <Link to="/privacy">{t.footer.privacy}</Link>
            <span aria-hidden="true"> · </span>
            {t.footer.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
