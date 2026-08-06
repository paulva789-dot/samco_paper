import aboutImage from "../assets/images/About.jpg";
import factory from "../assets/images/factory.jpg";
import Reveal from "../components/Reveal";
import "../styles/About.css";

function About() {
  return (
    <main className="aboutPage">
      {/* PAGE HERO */}
      <section className="aboutHero">
        <Reveal type="fade-up">
          <div>
            <h1>About Samco Paper</h1>
            <p>Quality Paper Solutions Since 1992</p>
          </div>
        </Reveal>
      </section>

      {/* ABOUT COMPANY */}
      <section className="aboutCompany">
        <Reveal type="slide-right" className="aboutImage img-zoom">
          <img src={aboutImage} alt="Samco Paper Company" />
        </Reveal>

        <Reveal type="slide-left" className="aboutText">
          <h2>About Us</h2>

          <p>
            SAMCO PAPER COMPANY LIMITED was founded in 1992 and has been
            an industry leader in the manufacturing and distribution of
            high-quality paper products to retail outlets nationally and
            regionally.
          </p>

          <p>Its shareholding is 100% Cameroonian owned.</p>

          <p>
            The company has built a strong reputation through quality,
            reliability and excellent customer service.
          </p>
        </Reveal>
      </section>

      {/* BUSINESS ACTIVITIES */}
      <section className="activities">
        <Reveal type="fade-up">
          <h2>Our Main Business Activities</h2>
        </Reveal>

        <div className="activityGrid">
          <Reveal type="zoom-in" delay={0.1} className="activityCard card-hover">
            <h3>Importation</h3>
            <p>
              Importation of fine paper and exercise books from
              carefully selected suppliers.
            </p>
          </Reveal>

          <Reveal type="zoom-in" delay={0.2} className="activityCard card-hover">
            <h3>Transformation</h3>
            <p>
              Transformation of paper reels into sheets of various
              sizes and packages.
            </p>
          </Reveal>

          <Reveal type="zoom-in" delay={0.3} className="activityCard card-hover">
            <h3>Distribution</h3>
            <p>
              Distribution of paper products through our branches
              and sales depots across Cameroon.
            </p>
          </Reveal>
        </div>
      </section>

      {/* COMPANY FACILITIES */}
      <section className="facilities">
        <Reveal type="fade-up">
          <h2>Our Facilities</h2>
        </Reveal>

        <div className="facilityGrid">
          <Reveal type="slide-right" className="facilityCard card-hover">
            <div className="img-zoom">
              <img src={factory} alt="Conversion Factory" />
            </div>
            <h3>Conversion Factory</h3>
            <p>
              Our sheeting plant located in Ombe converts paper reels
              into quality finished products.
            </p>
          </Reveal>

          <Reveal type="slide-left" className="facilityCard card-hover">
            <h3>Five Sales Depots</h3>
            <p>Our strategically located depots are found in:</p>
            <ul>
              <li>Limbe</li>
              <li>Douala Akwa</li>
              <li>Douala Bonaberi</li>
              <li>Yaounde</li>
              <li>Bamenda</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* MISSION VISION */}
      <section className="missionVision">
        <Reveal type="zoom-in" className="mvCard card-hover">
          <h2>Our Mission</h2>
          <p>
            To provide customers with high-quality paper products
            supported by excellent service, reliable distribution
            and competitive prices.
          </p>
        </Reveal>

        <Reveal type="zoom-in" delay={0.2} className="mvCard card-hover">
          <h2>Our Vision</h2>
          <p>
            To remain Cameroon's leading paper supplier while expanding
            our presence across Africa through innovation and excellence.
          </p>
        </Reveal>
      </section>

      {/* VALUES */}
      <section className="values">
        <Reveal type="fade-up">
          <h2>Our Core Values</h2>
        </Reveal>

        <div className="valueGrid">
          <Reveal type="zoom-in" delay={0.1}>
            <div className="card-hover">Quality</div>
          </Reveal>

          <Reveal type="zoom-in" delay={0.2}>
            <div className="card-hover">Reliability</div>
          </Reveal>

          <Reveal type="zoom-in" delay={0.3}>
            <div className="card-hover">Innovation</div>
          </Reveal>

          <Reveal type="zoom-in" delay={0.4}>
            <div className="card-hover">Customer Satisfaction</div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default About;