import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa6";
import { FaPhoneAlt, FaEnvelope, FaRegClock, FaCheck } from "react-icons/fa";

import Loader from "../components/Loader";
import OfficeContact from "../components/OfficeContact";
import Reveal from "../components/Reveal";
import {
  branches,
  company,
  primaryEmail,
  primaryPhone,
  telHref,
  whatsappLink
} from "../data/company";
import { useLanguage } from "../i18n/useLanguage";
import { usePageMeta } from "../seo/usePageMeta";
import "../styles/Contact.css";

const socials = [
  { label: "Facebook", href: company.socials.facebook, icon: FaFacebookF },
  { label: "LinkedIn", href: company.socials.linkedin, icon: FaLinkedinIn },
  { label: "X", href: company.socials.x, icon: FaXTwitter },
  { label: "Instagram", href: company.socials.instagram, icon: FaInstagram },
  { label: "WhatsApp", href: whatsappLink(), icon: FaWhatsapp }
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  message: ""
};

function Contact() {
  const { t, format } = useLanguage();
  const [params] = useSearchParams();
  const requestedProduct = params.get("product");

  usePageMeta({
    title: `${t.contact.heroTitle} — Samco Paper`,
    description: t.contact.introBody,
    path: "/contact"
  });

  const [formData, setFormData] = useState({
    ...emptyForm,
    message: requestedProduct
      ? format(t.contact.quotePrefill, { product: requestedProduct })
      : ""
  });
  const [selectedOffice, setSelectedOffice] = useState(branches[0].id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  /* Honeypot: real users never fill a hidden field, bots usually do. */
  const [botField, setBotField] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          office: selectedOffice,
          website: botField,
          ...formData
        })
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || t.contact.error);
      }

      setSuccessMessage(t.contact.success);
      setFormData(emptyForm);
    } catch (err: unknown) {
      console.error(err);
      setErrorMessage(t.contact.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNewsletterStatus(format(t.contact.newsletterThanks, { email: newsletterEmail }));
    setNewsletterEmail("");
  };

  /* Address the form to an office from its own details, then take the reader there. */
  const writeTo = (officeId: string) => {
    setSelectedOffice(officeId);
    nameRef.current?.focus();
  };

  return (
    <main className="contactPage" id="main">
      {/* HERO */}
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>{t.contact.heroTitle}</h1>
          <p>{t.contact.heroSub}</p>
        </Reveal>
      </section>

      {/* QUICK CONTACT */}
      <section className="quickContact">
        <div className="quickContactInner">
          <a className="quickCard isMain" href={telHref(primaryPhone)}>
            <FaPhoneAlt aria-hidden="true" />
            <span>
              <strong>{t.common.callUs}</strong>
              {primaryPhone}
            </span>
          </a>

          <a
            className="quickCard"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" />
            <span>
              <strong>WhatsApp</strong>
              {t.common.whatsapp}
            </span>
          </a>

          <a className="quickCard" href={`mailto:${primaryEmail}`}>
            <FaEnvelope aria-hidden="true" />
            <span>
              <strong>{t.common.email}</strong>
              {primaryEmail}
            </span>
          </a>

          <div className="quickCard">
            <FaRegClock aria-hidden="true" />
            <span>
              <strong>{t.common.hours}</strong>
              <span>{t.common.hoursWeekdays}</span>
              <span>{t.common.hoursSaturday}</span>
              <span>{t.common.hoursSunday}</span>
            </span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="pageIntro">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">{t.contact.introTitle}</h2>
          <p>{t.contact.introBody}</p>
        </Reveal>
      </section>

      {/* CONTACT AREA */}
      <section className="contactContainer">
        <div className="contactInner">
          {/* FORM */}
          <Reveal type="slide-right" className="contactForm">
            <h2>{t.contact.formTitle}</h2>

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label className="fieldLabel" htmlFor="office">
                  {t.contact.officeLabel}
                </label>
                <select
                  className="select"
                  name="officeSelect"
                  id="office"
                  value={selectedOffice}
                  onChange={(e) => setSelectedOffice(e.target.value)}
                >
                  {branches.map((branchOption) => (
                    <option key={branchOption.id} value={branchOption.id}>
                      {branchOption.city}
                      {branchOption.isHeadOffice ? ` — ${t.common.headOffice}` : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="formRow">
                <div className="field">
                  <label className="fieldLabel" htmlFor="name">
                    {t.contact.name} *
                  </label>
                  <input
                    className="input"
                    id="name"
                    ref={nameRef}
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field">
                  <label className="fieldLabel" htmlFor="email">
                    {t.contact.email} *
                  </label>
                  <input
                    className="input"
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="formRow">
                <div className="field">
                  <label className="fieldLabel" htmlFor="phone">
                    {t.contact.phone}
                  </label>
                  <input
                    className="input"
                    id="phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="field">
                  <label className="fieldLabel" htmlFor="country">
                    {t.contact.country}
                  </label>
                  <input
                    className="input"
                    id="country"
                    type="text"
                    name="country"
                    autoComplete="country-name"
                    value={formData.country}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="field">
                <label className="fieldLabel" htmlFor="company">
                  {t.contact.company}
                </label>
                <input
                  className="input"
                  id="company"
                  type="text"
                  name="company"
                  autoComplete="organization"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label className="fieldLabel" htmlFor="message">
                  {t.contact.message} *
                </label>
                <textarea
                  className="textarea"
                  id="message"
                  name="message"
                  rows={7}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Honeypot — hidden from users, harvested by bots */}
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                />
              </div>

              <p className="formHint">{t.contact.requiredNote}</p>

              <button
                type="submit"
                className="btn btnPrimary btn-ripple"
                disabled={isSubmitting}
              >
                {isSubmitting && <Loader label={t.common.loading} />}
                {isSubmitting ? t.contact.sending : t.contact.send}
              </button>

              <div aria-live="polite">
                {successMessage && (
                  <p className="formStatus isSuccess">{successMessage}</p>
                )}
                {errorMessage && <p className="formStatus isError">{errorMessage}</p>}
              </div>
            </form>
          </Reveal>

          {/* OFFICE DETAILS */}
          <Reveal type="slide-left" className="officeDetails">
            <h2>{t.contact.infoTitle}</h2>

            <ul className="officeList">
              {branches.map((office) => (
                <li
                  key={office.id}
                  className={
                    office.id === selectedOffice ? "officeItem isSelected" : "officeItem"
                  }
                >
                  <div className="officeHeading">
                    <div className="officeName">
                      <h3>{office.city}</h3>
                      {office.isHeadOffice && (
                        <span className="chip">{t.common.headOffice}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      className="btn btnTonal btnSm"
                      aria-pressed={office.id === selectedOffice}
                      onClick={() => writeTo(office.id)}
                    >
                      {office.id === selectedOffice && <FaCheck aria-hidden="true" />}
                      {t.contact.writeHere}
                      <span className="srOnly">: {office.city}</span>
                    </button>
                  </div>

                  <OfficeContact office={office} compact />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="socialSection">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">{t.contact.socialTitle}</h2>
        </Reveal>

        <div className="socialIcons">
          {socials.map(({ label, href, icon: Icon }, index) => (
            <Reveal key={label} type="zoom-in" delay={index * 0.08}>
              <a
                href={href}
                aria-label={format(t.contact.socialLabel, { network: label })}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <Reveal type="fade-up">
          <h2>{t.contact.newsletterTitle}</h2>
          <p>{t.contact.newsletterBody}</p>

          <form className="newsletterForm" onSubmit={handleNewsletter}>
            <label className="srOnly" htmlFor="newsletter-email">
              {t.contact.email}
            </label>
            <input
              className="input"
              id="newsletter-email"
              type="email"
              placeholder={t.contact.newsletterPlaceholder}
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btnPrimary btn-ripple">
              {t.contact.subscribe}
            </button>
          </form>

          <p className="newsletterStatus" aria-live="polite">
            {newsletterStatus}
          </p>
        </Reveal>
      </section>
    </main>
  );
}

export default Contact;
