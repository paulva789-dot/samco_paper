import aboutImage from "../assets/images/About.jpg";
import factory from "../assets/images/factory.jpg";
import Reveal from "../components/Reveal";
import "../styles/About.css";

const activities = [
  {
    title: "Importation",
    body: "Importation of fine paper and exercise books from carefully selected international suppliers."
  },
  {
    title: "Transformation",
    body: "Conversion of paper reels into sheets of various sizes, packaged to customer specification."
  },
  {
    title: "Distribution",
    body: "Distribution through our branch offices and sales depots across Cameroon."
  }
];

const depots = ["Limbe", "Douala Akwa", "Douala Bonaberi", "Yaounde", "Bamenda"];

const values = ["Quality", "Reliability", "Innovation", "Customer Satisfaction"];

function About() {
  return (
    <main className="aboutPage" id="main">
      {/* PAGE HERO */}
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>About Samco Paper</h1>
          <p>Quality paper solutions since 1992</p>
        </Reveal>
      </section>

      {/* ABOUT COMPANY */}
      <section className="aboutCompany">
        <Reveal type="slide-right" className="aboutImage img-zoom">
          <img
            src={aboutImage}
            alt="Samco Paper Company premises"
            loading="lazy"
          />
        </Reveal>

        <Reveal type="slide-left" className="aboutText">
          <h2 className="sectionTitle">Our Company</h2>

          <p>
            Samco Paper Company Limited was founded in 1992 and has since become an
            industry leader in the manufacturing and distribution of high-quality paper
            products to retail outlets nationally and regionally.
          </p>

          <p>Its shareholding is 100% Cameroonian owned.</p>

          <p>
            The company has built a strong reputation through consistent quality,
            dependable supply and excellent customer service.
          </p>
        </Reveal>
      </section>

      {/* BUSINESS ACTIVITIES */}
      <section className="activities">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">Our Main Business Activities</h2>
        </Reveal>

        <div className="activityGrid">
          {activities.map((activity, index) => (
            <Reveal
              key={activity.title}
              type="zoom-in"
              delay={index * 0.1}
              className="activityCard card-hover"
            >
              <h3>{activity.title}</h3>
              <p>{activity.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COMPANY FACILITIES */}
      <section className="facilities">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">Our Facilities</h2>
        </Reveal>

        <div className="facilityGrid">
          <Reveal type="slide-right" className="facilityCard card-hover">
            <div className="img-zoom">
              <img
                src={factory}
                alt="Samco Paper conversion factory in Ombe"
                loading="lazy"
              />
            </div>
            <h3>Conversion Factory</h3>
            <p>
              Our sheeting plant in Ombe converts imported paper reels into quality
              finished products cut to the sizes our customers need.
            </p>
          </Reveal>

          <Reveal type="slide-left" className="facilityCard card-hover">
            <h3>Five Sales Depots</h3>
            <p>Our strategically located depots are found in:</p>
            <ul className="depotList">
              {depots.map((depot) => (
                <li key={depot}>{depot}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* MISSION VISION */}
      <section className="missionVision">
        <div className="missionVisionInner">
          <Reveal type="zoom-in" className="mvCard card-hover">
            <h2>Our Mission</h2>
            <p>
              To provide customers with high-quality paper products supported by
              excellent service, reliable distribution and competitive prices.
            </p>
          </Reveal>

          <Reveal type="zoom-in" delay={0.15} className="mvCard card-hover">
            <h2>Our Vision</h2>
            <p>
              To remain Cameroon&rsquo;s leading paper supplier while expanding our
              presence across Africa through innovation and excellence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* VALUES */}
      <section className="values">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">Our Core Values</h2>
        </Reveal>

        <ul className="valueGrid">
          {values.map((value, index) => (
            <Reveal
              key={value}
              type="zoom-in"
              delay={index * 0.1}
              className="tile"
              as="li"
            >
              {value}
            </Reveal>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default About;
