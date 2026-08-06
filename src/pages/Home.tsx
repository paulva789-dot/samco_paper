import factory from "../assets/images/About.jpg";
import Reveal from "../components/Reveal";
import CountUp from "../components/CountUp";
import "../styles/Home.css";

function Home() {
  return (
    <main className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="heroContent">
          <Reveal type="fade-up">
            <h3>WELCOME TO</h3>
          </Reveal>

          <Reveal type="fade-up" delay={0.2}>
            <h1>
              <span> SAMCO PAPER </span>
              <span>COMPANY LTD</span>
            </h1>
          </Reveal>

          <Reveal type="fade-up" delay={0.4}>
            <p>
              One of Cameroon's leading paper merchants supplying quality
              paper products since 1992.
            </p>
          </Reveal>

          <Reveal type="fade-up" delay={0.6}>
            <div className="heroButtons">
              <a href="/products" className="primaryBtn btn-ripple">
                Explore Products
              </a>

              <a href="/contact" className="secondaryBtn btn-ripple">
                Contact Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WELCOME */}
      <section className="welcomeSection">
        <Reveal type="slide-right" className="welcomeText">
          <h2>Welcome to Samco Paper!</h2>

          <p>
            Samco Paper Company Limited is one of Cameroon's most successful
            national paper merchants.
          </p>

          <p>
            We sell quality paper in the correct substance, grammage and sheets
            since 1992.
          </p>

          <p>
            We bring our brand of paper to the world with confidence,
            competence and a touch of spice.
          </p>

          <p>
            With five sales depots and a conversion factory strategically
            located throughout Cameroon, we supply the printing, publishing,
            sign and display, packaging and stationery industries and have a
            growing presence in both the public and private sectors.
          </p>

          <p>
            We sell exercise books of various sizes which come with brilliant
            eye-catching covers.
          </p>

          <p>
            We are proud to offer a full array of paper products designed to
            meet every imaginable use. From large-format banners to everyday
            copier paper and vibrant specialty paper, Samco Paper has the right
            product at the right price.
          </p>

          <p>
            Our paper products are largely used in web printing including
            magazines, newspapers, invoice booklets, forms and printing presses.
          </p>

          <p>
            We have a firm policy to provide our customers with the highest
            levels of service backed by a massive, carefully selected product
            range.
          </p>
        </Reveal>

        <Reveal type="slide-left" className="welcomeImage img-zoom">
          <img src={factory} alt="Factory" />
        </Reveal>
      </section>

      {/* STATISTICS */}
      <section className="stats">
        <Reveal type="zoom-in" className="statCard card-hover">
          <h2>
            <CountUp end={34} suffix="+" />
          </h2>
          <p>Years of Experience</p>
        </Reveal>

        <Reveal type="zoom-in" delay={0.15} className="statCard card-hover">
          <h2>
            <CountUp end={5} />
          </h2>
          <p>Sales Depots</p>
        </Reveal>

        <Reveal type="zoom-in" delay={0.3} className="statCard card-hover">
          <h2>
            <CountUp end={15} suffix="+" />
          </h2>
          <p>Product Categories</p>
        </Reveal>

        <Reveal type="zoom-in" delay={0.45} className="statCard card-hover">
          <h2>
            <CountUp end={1000} suffix="+" />
          </h2>
          <p>Satisfied Customers</p>
        </Reveal>
      </section>

      {/* WHY CHOOSE */}
      <section className="why">
        <Reveal type="fade-up">
          <h2>Why Choose Samco Paper?</h2>
        </Reveal>

        <div className="whyGrid">
          <Reveal type="fade-up" delay={0.1} className="whyCard card-hover">
            <h3>Premium Quality</h3>
            <p>
              We provide internationally recognized paper products suitable
              for every printing and stationery requirement.
            </p>
          </Reveal>

          <Reveal type="fade-up" delay={0.2} className="whyCard card-hover">
            <h3>Nationwide Distribution</h3>
            <p>
              Five strategically located branches ensure quick delivery across
              Cameroon.
            </p>
          </Reveal>

          <Reveal type="fade-up" delay={0.3} className="whyCard card-hover">
            <h3>Trusted Since 1992</h3>
            <p>
              Over three decades of excellence serving businesses,
              organizations and individuals.
            </p>
          </Reveal>

          <Reveal type="fade-up" delay={0.4} className="whyCard card-hover">
            <h3>Affordable Pricing</h3>
            <p>
              High-quality products at competitive prices for wholesale and
              retail customers.
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default Home;