import { FaMapMarkerAlt } from "react-icons/fa";

import limbe from "../assets/images/limbe.jpg";
import doualaAkwa from "../assets/images/douala-akwa.jpg";
import doualaBonaberi from "../assets/images/douala-bonaberi.jpg";
import yaounde from "../assets/images/yaounde.jpg";
import bamenda from "../assets/images/bamenda.jpg";
import Reveal from "../components/Reveal";
import "../styles/Locations.css";

const mapUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const branches = [
  {
    name: "Head Office — Limbe",
    image: limbe,
    description:
      "Our head office is located in Limbe, a seaside city at the foot of Mount Cameroon.",
    address: "Manga William Avenue, P.O. Box 233, Limbe",
    phones: ["+237 33 33 24 70", "+237 33 33 25 00", "+237 33 33 28 07"],
    email: "info@samcopaper.net",
    mapQuery: "Manga William Avenue, Limbe, Cameroon"
  },
  {
    name: "Douala — Bonaberi",
    image: doualaBonaberi,
    description:
      "Located in Cameroon's economic capital with easy access to transportation networks.",
    address: "4e Étage Sodiko, Bonaberi, P.O. Box 3668",
    phones: ["+237 33 39 12 55"],
    email: "contact@samcopaper.net",
    mapQuery: "Sodiko Bonaberi, Douala, Cameroon"
  },
  {
    name: "Douala — Akwa",
    image: doualaAkwa,
    description:
      "Our Akwa depot serves customers in the heart of Douala's commercial district.",
    address: "Rue Alfred Saker (Rue Kontchupe), Akwa",
    phones: ["+237 33 42 71 37"],
    email: "contact@samcopaper.net",
    mapQuery: "Rue Alfred Saker, Akwa, Douala, Cameroon"
  },
  {
    name: "Yaoundé",
    image: yaounde,
    description: "Our Yaoundé branch serves customers in the capital city of Cameroon.",
    address: "Poste Nlongkak, P.O. Box 1467",
    phones: ["+237 22 20 94 99"],
    email: "info@samcopaper.net",
    mapQuery: "Poste Nlongkak, Yaounde, Cameroon"
  },
  {
    name: "Bamenda",
    image: bamenda,
    description:
      "Our Bamenda depot supplies paper products throughout the North West Region.",
    address: "Adjacent Express Union, Commercial Avenue, P.O. Box 89",
    phones: ["+237 33 36 23 54"],
    email: "info@samcopaper.net",
    mapQuery: "Commercial Avenue, Bamenda, Cameroon"
  }
];

const depots = ["Limbe", "Douala Akwa", "Douala Bonaberi", "Yaoundé", "Bamenda"];

function Locations() {
  return (
    <main className="locationsPage" id="main">
      {/* HERO */}
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>Our Locations</h1>
          <p>Strategically located across Cameroon</p>
        </Reveal>
      </section>

      {/* INTRODUCTION */}
      <section className="pageIntro">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">
            Serving Cameroon Through Our Branch Network
          </h2>
          <p>
            Samco Paper has branch offices conveniently located in the main economic
            centres of Cameroon.
          </p>
          <p>
            Our branches are interconnected by paved roads allowing easy movement of
            goods, and each is served by a nearby airport or seaport.
          </p>
        </Reveal>
      </section>

      {/* BRANCH CARDS */}
      <section className="branchContainer" aria-label="Branch offices">
        <div className="branchGrid">
          {branches.map((branch, index) => (
            <Reveal
              key={branch.name}
              type="fade-up"
              delay={(index % 3) * 0.1}
              className="branchCard card-hover"
              as="article"
            >
              <div className="img-zoom">
                <img src={branch.image} alt={branch.name} loading="lazy" />
              </div>

              <div className="branchContent">
                <h3>{branch.name}</h3>
                <p>{branch.description}</p>

                <dl className="branchMeta">
                  <div>
                    <dt>Address</dt>
                    <dd>{branch.address}</dd>
                  </div>

                  <div>
                    <dt>Telephone</dt>
                    <dd>
                      {branch.phones.map((phone) => (
                        <span key={phone}>
                          <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
                          <br />
                        </span>
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${branch.email}`}>{branch.email}</a>
                    </dd>
                  </div>
                </dl>

                <a
                  className="btn btnOutline btnSm btn-ripple"
                  href={mapUrl(branch.mapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaMapMarkerAlt aria-hidden="true" />
                  View on map
                  <span className="srOnly">(opens in a new tab)</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* DEPOT INFORMATION */}
      <section className="depotSection">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">Our Sales Depots</h2>
        </Reveal>

        <ul className="depotGrid">
          {depots.map((depot, index) => (
            <Reveal
              key={depot}
              type="zoom-in"
              delay={index * 0.08}
              className="tile"
              as="li"
            >
              {depot}
            </Reveal>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Locations;
