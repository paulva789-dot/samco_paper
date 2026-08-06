import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa6";

import Loader from "../components/Loader";
import Reveal from "../components/Reveal";
import "../styles/Contact.css";

const offices = [
  {
    id: "limbe",
    name: "Head Office — Limbe",
    address: "Manga William Avenue, P.O. Box 233, Limbe",
    phone: "+237 33 33 24 70 / +237 33 33 25 00 / +237 33 33 28 07",
    email: "info@samcopaper.net",
    description: "Our head office is the primary point for corporate enquiries."
  },
  {
    id: "douala-bonaberi",
    name: "Douala — Bonaberi",
    address: "4e Étage Sodiko, Bonaberi, P.O. Box 3668",
    phone: "+237 33 39 12 55",
    email: "contact@samcopaper.net",
    description: "Sales depot serving the Douala Bonaberi area."
  },
  {
    id: "douala-akwa",
    name: "Douala — Akwa",
    address: "Rue Alfred Saker (Rue Kontchupe), Akwa",
    phone: "+237 33 42 71 37",
    email: "contact@samcopaper.net",
    description: "Central commercial district depot in Douala."
  },
  {
    id: "yaounde",
    name: "Yaoundé",
    address: "Poste Nlongkak, P.O. Box 1467",
    phone: "+237 22 20 94 99",
    email: "info@samcopaper.net",
    description: "Our branch serving the Yaoundé region."
  },
  {
    id: "bamenda",
    name: "Bamenda",
    address: "Adjacent Express Union, Commercial Avenue, P.O. Box 89",
    phone: "+237 33 36 23 54",
    email: "info@samcopaper.net",
    description: "Bamenda depot for North West Region customers."
  }
];

/* Replace the placeholder hrefs once the official profiles are confirmed. */
const socials = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: FaFacebookF },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: FaLinkedinIn },
  { label: "X", href: "https://x.com/", icon: FaXTwitter },
  { label: "Instagram", href: "https://www.instagram.com/", icon: FaInstagram },
  { label: "WhatsApp", href: "https://wa.me/23733332470", icon: FaWhatsapp }
];

const emptyForm = { name: "", email: "", phone: "", company: "", message: "" };

function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [selectedOffice, setSelectedOffice] = useState(offices[0].id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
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
        body: JSON.stringify({ office: selectedOffice, ...formData })
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "Failed to send message");
      }

      setSuccessMessage(
        "Your message was sent. A confirmation email has been dispatched to the address you provided."
      );
      setFormData(emptyForm);
    } catch (err: unknown) {
      console.error(err);
      const errMsg = err instanceof Error ? err.message : String(err);
      setErrorMessage(
        errMsg ||
          "We could not send your message. Please try again or call the office directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNewsletterStatus(
      `Thank you — ${newsletterEmail} has been added to our mailing list.`
    );
    setNewsletterEmail("");
  };

  const office = offices.find((o) => o.id === selectedOffice) || offices[0];

  return (
    <main className="contactPage" id="main">
      {/* HERO */}
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>Contact Samco Paper</h1>
          <p>We are always ready to assist you</p>
        </Reveal>
      </section>

      {/* INTRO */}
      <section className="pageIntro">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">Get In Touch</h2>
          <p>
            You are always welcome to contact Samco Paper with your questions. Choose the
            branch closest to you, give us a call, or send the message below and the right
            office will receive it directly.
          </p>
        </Reveal>
      </section>

      {/* CONTACT AREA */}
      <section className="contactContainer">
        <div className="contactInner">
          {/* FORM */}
          <Reveal type="slide-right" className="contactForm">
            <h2>Send Us A Message</h2>

            <form onSubmit={handleSubmit} noValidate={false}>
              <div className="field">
                <label className="fieldLabel" htmlFor="office">
                  Which office should receive this message?
                </label>
                <select
                  className="select"
                  name="officeSelect"
                  id="office"
                  value={selectedOffice}
                  onChange={(e) => setSelectedOffice(e.target.value)}
                >
                  {offices.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="formRow">
                <div className="field">
                  <label className="fieldLabel" htmlFor="name">
                    Your name *
                  </label>
                  <input
                    className="input"
                    id="name"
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
                    Email address *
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
                    Phone number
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
                  <label className="fieldLabel" htmlFor="company">
                    Company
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
              </div>

              <div className="field">
                <label className="fieldLabel" htmlFor="message">
                  Your message *
                </label>
                <textarea
                  className="textarea"
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <p className="formHint">* Required fields</p>

              <button
                type="submit"
                className="btn btnPrimary btn-ripple"
                disabled={isSubmitting}
              >
                {isSubmitting && <Loader label="Sending message" />}
                {isSubmitting ? "Sending..." : "Send Message"}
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
            <h2>Office Information</h2>

            <div className="officePanel">
              <h3>{office.name}</h3>
              <p>{office.description}</p>

              <dl className="officeMeta">
                <div>
                  <dt>Address</dt>
                  <dd>{office.address}</dd>
                </div>

                <div>
                  <dt>Telephone</dt>
                  <dd>{office.phone}</dd>
                </div>

                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${office.email}`}>{office.email}</a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="socialSection">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">Connect With Us</h2>
        </Reveal>

        <div className="socialIcons">
          {socials.map(({ label, href, icon: Icon }, index) => (
            <Reveal key={label} type="zoom-in" delay={index * 0.08}>
              <a
                href={href}
                aria-label={`Samco Paper on ${label}`}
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
          <h2>Subscribe To Our Newsletter</h2>
          <p>Receive updates about new products, stock arrivals and company news.</p>

          <form className="newsletterForm" onSubmit={handleNewsletter}>
            <label className="srOnly" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              className="input"
              id="newsletter-email"
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btnPrimary btn-ripple">
              Subscribe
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
