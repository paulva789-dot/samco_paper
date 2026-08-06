import limbe from "../assets/images/limbe.jpg";
import doualaAkwa from "../assets/images/douala-akwa.jpg";
import doualaBonaberi from "../assets/images/douala-bonaberi.jpg";
import yaounde from "../assets/images/yaounde.jpg";
import bamenda from "../assets/images/bamenda.jpg";
import Reveal from "../components/Reveal";
import "../styles/Locations.css";

function Locations() {
  const branches = [
    {
      name: "Head Office - Limbe",
      image: limbe,
      description:
        "Our head office is located in Limbe, a seaside city at the foot of Mount Cameroon.",
      address: "Manga William Avenue, P.O Box 233 Limbe",
      phone: "+237 33 33 24 70 / +237 33 33 25 00 / +237 33 33 28 07",
      email: "info@samcopaper.net"
    },
    {
      name: "Douala - Bonaberi",
      image: doualaBonaberi,
      description:
        "Located in Cameroon's economic capital with easy access to transportation networks.",
      address: "4 Etage Sodiko, Bonaberi, P.O Box 3668",
      phone: "+237 33 39 12 55",
      email: "contact@samcopaper.net"
    },
    {
      name: "Douala - Akwa",
      image: doualaAkwa,
      description:
        "Our Akwa depot serves customers in the heart of Douala's commercial district.",
      address: "Rue Alfred Saker (Rue Kontchupe), Akwa",
      phone: "+237 33 42 71 37",
      email: "contact@samcopaper.net"
    },
    {
      name: "Yaounde",
      image: yaounde,
      description:
        "Our Yaounde branch serves customers in the capital city of Cameroon.",
      address: "Poste Nlongkak, P.O Box 1467",
      phone: "+237 22 20 94 99",
      email: "info@samcopaper.net"
    },
    {
      name: "Bamenda",
      image: bamenda,
      description:
        "Our Bamenda depot supplies paper products throughout the North West Region.",
      address: "Adjacent Express Union Commercial Avenue, P.O Box 89",
      phone: "+237 33 36 23 54",
      email: "info@samcopaper.net"
    }
  ];

  return (
    <main className="locationsPage">
      {/* HERO */}
      <section className="locationHero">
        <Reveal type="fade-up">
          <h1>Our Locations</h1>
          <p>Strategically located across Cameroon</p>
        </Reveal>
      </section>

      {/* INTRODUCTION */}
      <section className="locationIntro">
        <Reveal type="fade-up">
          <h2>Serving Cameroon Through Our Branch Network</h2>
          <p>
            Samco Paper has branch offices conveniently located in the main
            economic centres of Cameroon.
          </p>
          <p>
            Our branches are interconnected by paved roads allowing easy movement
            of goods. There is an airport or seaport in or around one of our branch
            offices.
          </p>
        </Reveal>
      </section>

      {/* BRANCH CARDS */}
      <section className="branchContainer">
        <div className="branchGrid">
          {branches.map((branch, index) => (
            <Reveal
              key={index}
              type="zoom-in"
              delay={(index % 2) * 0.2}
              className="branchCard card-hover"
            >
              <div className="img-zoom">
                <img src={branch.image} alt={branch.name} />
              </div>

              <div className="branchContent">
                <h3>{branch.name}</h3>
                <p>{branch.description}</p>

                <h4>Address</h4>
                <p>{branch.address}</p>

                <h4>Contact</h4>
                <p>{branch.phone}</p>
                <p>{branch.email}</p>

                <button className="btn-ripple">View Map</button>

                <div className="mapPlaceholder">Google Maps Location</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* DEPOT INFORMATION */}
      <section className="depotSection">
        <Reveal type="fade-up">
          <h2>Our Sales Depots</h2>
        </Reveal>

        <div className="depotGrid">
          <Reveal type="zoom-in" delay={0.1}>
            <div className="card-hover">Limbe</div>
          </Reveal>
          <Reveal type="zoom-in" delay={0.2}>
            <div className="card-hover">Douala Akwa</div>
          </Reveal>
          <Reveal type="zoom-in" delay={0.3}>
            <div className="card-hover">Douala Bonaberi</div>
          </Reveal>
          <Reveal type="zoom-in" delay={0.4}>
            <div className="card-hover">Yaounde</div>
          </Reveal>
          <Reveal type="zoom-in" delay={0.5}>
            <div className="card-hover">Bamenda</div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default Locations;