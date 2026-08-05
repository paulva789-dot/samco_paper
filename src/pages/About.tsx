
import aboutImage from "../assets/images/About.jpg";
import factory from "../assets/images/factory.jpg";
import "../styles/About.css";


function About() {

  return (

    <main className="aboutPage">


      {/* PAGE HERO */}

      <section className="aboutHero">

        <div>

          <h1>About Samco Paper</h1>

          <p>
            Quality Paper Solutions Since 1992
          </p>

        </div>

      </section>



      {/* ABOUT COMPANY */}

      <section className="aboutCompany">


        <div className="aboutImage">

          <img 
          src={aboutImage}
          alt="Samco Paper Company"
          />

        </div>



        <div className="aboutText">


          <h2>About Us</h2>


          <p>

          SAMCO PAPER COMPANY LIMITED was founded in 1992 and has been
          an industry leader in the manufacturing and distribution of
          high-quality paper products to retail outlets nationally and
          regionally.

          </p>



          <p>

          Its shareholding is 100% Cameroonian owned.

          </p>



          <p>

          The company has built a strong reputation through quality,
          reliability and excellent customer service.

          </p>


        </div>


      </section>





      {/* BUSINESS ACTIVITIES */}


      <section className="activities">


        <h2>
          Our Main Business Activities
        </h2>



        <div className="activityGrid">


          <div className="activityCard">

            <h3>
              Importation
            </h3>

            <p>

            Importation of fine paper and exercise books from
            carefully selected suppliers.

            </p>

          </div>




          <div className="activityCard">

            <h3>
              Transformation
            </h3>

            <p>

            Transformation of paper reels into sheets of various
            sizes and packages.

            </p>

          </div>





          <div className="activityCard">

            <h3>
              Distribution
            </h3>

            <p>

            Distribution of paper products through our branches
            and sales depots across Cameroon.

            </p>

          </div>


        </div>


      </section>





      {/* COMPANY FACILITIES */}


      <section className="facilities">


        <h2>
          Our Facilities
        </h2>



        <div className="facilityGrid">


          <div className="facilityCard">


            <img
            src={factory}
            alt="Conversion Factory"
            />


            <h3>
              Conversion Factory
            </h3>


            <p>

            Our sheeting plant located in Ombe converts paper reels
            into quality finished products.

            </p>


          </div>





          <div className="facilityCard">


            <h3>
              Five Sales Depots
            </h3>


            <p>

            Our strategically located depots are found in:

            </p>


            <ul>

              <li>Limbe</li>

              <li>Douala Akwa</li>

              <li>Douala Bonaberi</li>

              <li>Yaounde</li>

              <li>Bamenda</li>


            </ul>


          </div>



        </div>


      </section>






      {/* MISSION VISION */}


      <section className="missionVision">


        <div className="mvCard">


          <h2>
            Our Mission
          </h2>


          <p>

          To provide customers with high-quality paper products
          supported by excellent service, reliable distribution
          and competitive prices.

          </p>


        </div>




        <div className="mvCard">


          <h2>
            Our Vision
          </h2>


          <p>

          To remain Cameroon's leading paper supplier while expanding
          our presence across Africa through innovation and excellence.

          </p>


        </div>


      </section>






      {/* VALUES */}


      <section className="values">


        <h2>
          Our Core Values
        </h2>



        <div className="valueGrid">


          <div>
            Quality
          </div>


          <div>
            Reliability
          </div>


          <div>
            Innovation
          </div>


          <div>
            Customer Satisfaction
          </div>


        </div>


      </section>



    </main>

  );

}


export default About;