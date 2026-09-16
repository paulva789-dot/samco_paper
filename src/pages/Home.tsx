import { Link } from "react-router-dom";

import factory from "../assets/images/About.jpg";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import { products } from "../data/products";
import { company } from "../data/company";
import { useLanguage } from "../i18n/useLanguage";
import { usePageMeta } from "../seo/usePageMeta";
import "../styles/Home.css";

function Home() {
  const { t } = useLanguage();

  usePageMeta({
    title: `${company.legalName} — ${t.products.introTitle}`,
    description: t.home.intro,
    path: "/"
  });

  const currentYear = new Date().getFullYear();

  const statValues = [
    { value: currentYear - company.founded, suffix: "" },
    { value: 5, suffix: "" },
    { value: products.length, suffix: "" },
    { value: company.exportMarkets.length + 1, suffix: "" }
  ];

  return (
    <main className="home" id="main">
      {/* HERO */}
      <section className="hero">
        <div className="heroContent">
          <Reveal type="fade-up">
            <p className="eyebrow">{t.home.eyebrow}</p>
          </Reveal>

          <Reveal type="fade-up" delay={0.1}>
            <h1>
              <span className="heroLine heroAccent">{t.home.titleLine1}</span>
              <span className="heroLine">{t.home.titleLine2}</span>
            </h1>
          </Reveal>

          <Reveal type="fade-up" delay={0.2}>
            <p>{t.home.intro}</p>
          </Reveal>

          <Reveal type="fade-up" delay={0.3}>
            <div className="heroButtons">
              <Link to="/products" className="btn btnPrimary btn-ripple">
                {t.home.ctaPrimary}
              </Link>

              <Link to="/contact" className="btn btnOutline btn-ripple">
                {t.home.ctaSecondary}
              </Link>
            </div>
          </Reveal>

          <Reveal type="fade-up" delay={0.4}>
            <ul className="heroMeta">
              {t.home.meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* WELCOME */}
      <section className="welcomeSection">
        <Reveal type="slide-right" className="welcomeText">
          <h2 className="sectionTitle">{t.home.welcomeTitle}</h2>

          {t.home.welcomeBody.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}

          <div className="welcomeActions">
            <Link to="/about" className="btn btnOutline btnSm btn-ripple">
              {t.nav.about}
            </Link>
          </div>
        </Reveal>

        <Reveal type="slide-left" className="welcomeImage img-zoom">
          <img
            src={factory}
            alt={t.home.welcomeImageAlt}
            width={900}
            height={600}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
      </section>

      {/* STATISTICS */}
      <section className="stats" aria-label={t.home.statsLabel}>
        {t.home.stats.map((label, index) => (
          <Reveal
            key={label}
            type="zoom-in"
            delay={index * 0.1}
            className="statCard card-hover"
          >
            <span className="statValue">
              <CountUp end={statValues[index].value} suffix={statValues[index].suffix} />
            </span>
            <p>{label}</p>
          </Reveal>
        ))}
      </section>

      {/* WHY CHOOSE */}
      <section className="why">
        <div className="whyInner">
          <Reveal type="fade-up">
            <h2 className="sectionTitle centered">{t.home.whyTitle}</h2>
          </Reveal>

          <div className="whyGrid">
            {t.home.reasons.map((reason, index) => (
              <Reveal
                key={reason.title}
                type="fade-up"
                delay={index * 0.1}
                className="whyCard card-hover"
              >
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="homeCta">
        <Reveal type="fade-up">
          <h2>{t.home.ctaTitle}</h2>
          <p>{t.home.ctaBody}</p>
          <Link to="/contact" className="btn btnGhostLight btn-ripple">
            {t.home.ctaButton}
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export default Home;
