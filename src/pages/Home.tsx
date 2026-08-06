import { Link } from "react-router-dom";

import factory from "../assets/images/About.jpg";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import "../styles/Home.css";

const stats = [
  { value: 34, suffix: "+", label: "Years of experience" },
  { value: 5, suffix: "", label: "Sales depots" },
  { value: 15, suffix: "+", label: "Product categories" },
  { value: 1000, suffix: "+", label: "Satisfied customers" }
];

const reasons = [
  {
    title: "Premium Quality",
    body: "Internationally recognised paper products in the correct substance, grammage and sheet count."
  },
  {
    title: "Nationwide Distribution",
    body: "Five strategically located depots and a conversion factory ensure quick delivery across Cameroon."
  },
  {
    title: "Trusted Since 1992",
    body: "Over three decades serving businesses, institutions, publishers and individuals."
  },
  {
    title: "Competitive Pricing",
    body: "Wholesale and retail pricing structured for print houses, packagers and stationers alike."
  }
];

function Home() {
  return (
    <main className="home" id="main">
      {/* HERO */}
      <section className="hero">
        <div className="heroContent">
          <Reveal type="fade-up">
            <p className="eyebrow">Welcome to</p>
          </Reveal>

          <Reveal type="fade-up" delay={0.1}>
            <h1>
              <span className="heroLine heroAccent">Samco Paper</span>
              <span className="heroLine">Company Ltd</span>
            </h1>
          </Reveal>

          <Reveal type="fade-up" delay={0.2}>
            <p>
              One of Cameroon&rsquo;s leading paper merchants, supplying quality paper
              products to the printing, publishing, packaging and stationery industries
              since 1992.
            </p>
          </Reveal>

          <Reveal type="fade-up" delay={0.3}>
            <div className="heroButtons">
              <Link to="/products" className="btn btnPrimary btn-ripple">
                Explore Products
              </Link>

              <Link to="/contact" className="btn btnOutline btn-ripple">
                Request a Quote
              </Link>
            </div>
          </Reveal>

          <Reveal type="fade-up" delay={0.4}>
            <ul className="heroMeta">
              <li>Importation</li>
              <li>Transformation</li>
              <li>Distribution</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* WELCOME */}
      <section className="welcomeSection">
        <Reveal type="slide-right" className="welcomeText">
          <h2 className="sectionTitle">Welcome to Samco Paper</h2>

          <p>
            Samco Paper Company Limited is one of Cameroon&rsquo;s most successful
            national paper merchants. We have sold quality paper in the correct
            substance, grammage and sheet count since 1992.
          </p>

          <p>
            With five sales depots and a conversion factory strategically located
            throughout Cameroon, we supply the printing, publishing, sign and display,
            packaging and stationery industries, and have a growing presence in both
            the public and private sectors.
          </p>

          <p>
            Our range covers everything from large-format banners to everyday copier
            paper and vibrant specialty stock. We also produce exercise books in
            various sizes with eye-catching covers.
          </p>

          <p>
            Our paper is widely used in web printing including magazines, newspapers,
            invoice booklets, forms and printing presses &mdash; backed by a firm policy
            of giving customers the highest level of service and a carefully selected
            product range.
          </p>
        </Reveal>

        <Reveal type="slide-left" className="welcomeImage img-zoom">
          <img
            src={factory}
            alt="Samco Paper conversion facility and paper stock"
            loading="lazy"
          />
        </Reveal>
      </section>

      {/* STATISTICS */}
      <section className="stats" aria-label="Company at a glance">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            type="zoom-in"
            delay={index * 0.1}
            className="statCard card-hover"
          >
            <span className="statValue">
              <CountUp end={stat.value} suffix={stat.suffix} />
            </span>
            <p>{stat.label}</p>
          </Reveal>
        ))}
      </section>

      {/* WHY CHOOSE */}
      <section className="why">
        <div className="whyInner">
          <Reveal type="fade-up">
            <h2 className="sectionTitle centered">Why Choose Samco Paper?</h2>
          </Reveal>

          <div className="whyGrid">
            {reasons.map((reason, index) => (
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
          <h2>Insist on quality. Insist on Samco Paper.</h2>
          <p>
            Tell us what you print, pack or publish and our team will recommend the
            right stock at the right price.
          </p>
          <Link to="/contact" className="btn btnGhostLight btn-ripple">
            Talk to our sales team
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export default Home;
