import "../styles/Home.css";

import hero from "../assets/hero.png";
import factory from "../assets/hero.png";

function Home() {
  return (
    <main className="home">

      {/* HERO SECTION */}

      <section className="hero">

        <img src={hero} alt="Samco Paper" className="heroImage" />

        <div className="heroOverlay">

          <div className="heroContent">

            <h3>WELCOME TO</h3>

            <h1>SAMCO PAPER COMPANY LTD</h1>

            <p>
              One of Cameroon's leading paper merchants supplying quality
              paper products since 1992.
            </p>

            <div className="heroButtons">

              <a href="/products" className="primaryBtn">
                Explore Products
              </a>

              <a href="/contact" className="secondaryBtn">
                Contact Us
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* WELCOME */}

      <section className="welcomeSection">

        <div className="welcomeText">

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

        </div>

        <div className="welcomeImage">

          <img src={factory} alt="Factory" />

        </div>

      </section>

      {/* STATISTICS */}

      <section className="stats">

        <div className="statCard">
          <h2>34+</h2>
          <p>Years of Experience</p>
        </div>

        <div className="statCard">
          <h2>5</h2>
          <p>Sales Depots</p>
        </div>

        <div className="statCard">
          <h2>15+</h2>
          <p>Product Categories</p>
        </div>

        <div className="statCard">
          <h2>1000+</h2>
          <p>Satisfied Customers</p>
        </div>

      </section>

      {/* WHY CHOOSE */}

      <section className="why">

        <h2>Why Choose Samco Paper?</h2>

        <div className="whyGrid">

          <div className="whyCard">
            <h3>Premium Quality</h3>
            <p>
              We provide internationally recognized paper products suitable
              for every printing and stationery requirement.
            </p>
          </div>

          <div className="whyCard">
            <h3>Nationwide Distribution</h3>
            <p>
              Five strategically located branches ensure quick delivery across
              Cameroon.
            </p>
          </div>

          <div className="whyCard">
            <h3>Trusted Since 1992</h3>
            <p>
              Over three decades of excellence serving businesses,
              organizations and individuals.
            </p>
          </div>

          <div className="whyCard">
            <h3>Affordable Pricing</h3>
            <p>
              High-quality products at competitive prices for wholesale and
              retail customers.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;