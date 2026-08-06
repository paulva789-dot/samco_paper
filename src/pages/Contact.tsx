import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaWhatsapp
} from "react-icons/fa";

import Loader from "../components/Loader";
import Reveal from "../components/Reveal";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });

  const offices = [
    {
      id: "limbe",
      name: "Head Office - Limbe",
      address: "Manga William Avenue, P.O Box 233 Limbe",
      phone: "+237 33 33 24 70 / +237 33 33 25 00 / +237 33 33 28 07",
      email: "info@samcopaper.net",
      description: "Our head office is the primary point for corporate enquiries."
    },
    {
      id: "douala-bonaberi",
      name: "Douala - Bonaberi",
      address: "4 Etage Sodiko, Bonaberi, P.O Box 3668",
      phone: "+237 33 39 12 55",
      email: "contact@samcopaper.net",
      description: "Sales depot serving Douala Bonaberi area."
    },
    {
      id: "douala-akwa",
      name: "Douala - Akwa",
      address: "Rue Alfred Saker (Rue Kontchupe), Akwa",
      phone: "+237 33 42 71 37",
      email: "contact@samcopaper.net",
      description: "Central commercial district depot in Douala."
    },
    {
      id: "yaounde",
      name: "Yaounde",
      address: "Poste Nlongkak, P.O Box 1467",
      phone: "+237 22 20 94 99",
      email: "info@samcopaper.net",
      description: "Our branch serving the Yaounde region."
    },
    {
      id: "bamenda",
      name: "Bamenda",
      address: "Adjacent Express Union, Commercial Avenue, P.O Box 89",
      phone: "+237 33 36 23 54",
      email: "info@samcopaper.net",
      description: "Bamenda depot for North West Region customers."
    }
  ];

  const [selectedOffice, setSelectedOffice] = useState(offices[0].id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      const payload = {
        office: selectedOffice,
        ...formData
      };

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || 'Failed to send message');
      }

      setSuccessMessage('Your message was sent. A confirmation email has been dispatched to the selected office.');
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    } catch (err: unknown) {
      console.error(err);
      const errMsg = err instanceof Error ? err.message : String(err);
      setErrorMessage(errMsg || 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const office = offices.find((o) => o.id === selectedOffice) || offices[0];

  return (
    <main className="contactPage">
      {/* HERO */}
      <section className="contactHero">
        <Reveal type="fade-up">
          <h1>Contact Samco Paper</h1>
          <p>We are always ready to assist you</p>
        </Reveal>
      </section>

      {/* INTRO */}
      <section className="contactIntro">
        <Reveal type="fade-up">
          <h2>Get In Touch</h2>
          <p>
            You are always welcome to contact Samco Paper with your questions.
            Have a look at our office locations, give us a call or send us an email.
          </p>
        </Reveal>
      </section>

      {/* CONTACT AREA */}
      <section className="contactContainer">
        {/* FORM */}
        <Reveal type="slide-right" className="contactForm card-hover">
          <h2>Send Us A Message</h2>

          <form onSubmit={handleSubmit}>
            <label htmlFor="office">Which office should receive this message?</label>
            <select
              name="officeSelect"
              id="office"
              value={selectedOffice}
              onChange={(e) => setSelectedOffice(e.target.value as string)}
              style={{ width: '100%', padding: 12, borderRadius: 10, margin: '10px 0' }}
            >
              {offices.map((o) => (
                <option key={o.id} value={o.id}>{o.name}</option>
              ))}
            </select>

            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
            <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
            <input type="text" name="company" placeholder="Company Name" value={formData.company} onChange={handleChange} />
            <textarea name="message" placeholder="Your Message" rows={6} value={formData.message} onChange={handleChange} required />

            {isSubmitting ? <Loader /> : <button type="submit" className="btn-ripple">Send Message</button>}

            {successMessage && <p style={{ color: 'green', marginTop: 12 }}>{successMessage}</p>}
            {errorMessage && <p style={{ color: 'red', marginTop: 12 }}>{errorMessage}</p>}
          </form>
        </Reveal>

        {/* OFFICE DETAILS */}
        <Reveal type="slide-left" className="officeDetails">
          <h2>Office Information</h2>
          <div className="officePanel card-hover">
            <h3>{office.name}</h3>
            <p>{office.description}</p>
            <h4>Address</h4>
            <p>{office.address}</p>
            <h4>Contact</h4>
            <p>{office.phone}</p>
            <p>Email: {office.email}</p>
          </div>
        </Reveal>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="socialSection">
        <Reveal type="fade-up">
          <h2>Connect With Us</h2>
        </Reveal>

        <div className="socialIcons">
          <Reveal type="zoom-in" delay={0.1}>
            <a className="card-hover"><FaFacebook /></a>
          </Reveal>
          <Reveal type="zoom-in" delay={0.2}>
            <a className="card-hover"><FaLinkedin /></a>
          </Reveal>
          <Reveal type="zoom-in" delay={0.3}>
            <a className="card-hover"><FaTwitter /></a>
          </Reveal>
          <Reveal type="zoom-in" delay={0.4}>
            <a className="card-hover"><FaInstagram /></a>
          </Reveal>
          <Reveal type="zoom-in" delay={0.5}>
            <a className="card-hover"><FaWhatsapp /></a>
          </Reveal>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <Reveal type="zoom-in">
          <h2>Subscribe To Our Newsletter</h2>
          <p>Receive updates about new products and company information.</p>

          <div>
            <input type="email" placeholder="Enter your email" />
            <button className="btn-ripple">Subscribe</button>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default Contact;