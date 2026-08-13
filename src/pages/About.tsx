import aboutImage from "../assets/images/About.jpg";
import factory from "../assets/images/factory.jpg";
import Reveal from "../components/Reveal";
import { branches, company } from "../data/company";
import { useLanguage } from "../i18n/useLanguage";
import { usePageMeta } from "../seo/usePageMeta";
import "../styles/About.css";

function About() {
  const { t } = useLanguage();

  usePageMeta({
    title: `${t.about.heroTitle} — Samco Paper`,
    description: t.about.companyBody[0],
    path: "/about"
  });

  return (
    <main className="aboutPage" id="main">
      {/* PAGE HERO */}
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>{t.about.heroTitle}</h1>
          <p>{t.about.heroSub}</p>
        </Reveal>
      </section>

      {/* ABOUT COMPANY */}
      <section className="aboutCompany">
        <Reveal type="slide-right" className="aboutImage img-zoom">
          <img
            src={aboutImage}
            alt={company.legalName}
            width={900}
            height={600}
            loading="lazy"
            decoding="async"
          />
        </Reveal>

        <Reveal type="slide-left" className="aboutText">
          <h2 className="sectionTitle">{t.about.companyTitle}</h2>

          {t.about.companyBody.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </Reveal>
      </section>

      {/* BUSINESS ACTIVITIES */}
      <section className="activities">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">{t.about.activitiesTitle}</h2>
        </Reveal>

        <div className="activityGrid">
          {t.about.activities.map((activity, index) => (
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

      {/* FACILITIES */}
      <section className="facilities">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">{t.about.facilitiesTitle}</h2>
        </Reveal>

        <div className="facilityGrid">
          <Reveal type="slide-right" className="facilityCard card-hover">
            <div className="img-zoom">
              <img
                src={factory}
                alt={t.about.factoryTitle}
                width={900}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3>{t.about.factoryTitle}</h3>
            <p>{t.about.factoryBody}</p>
          </Reveal>

          <Reveal type="slide-left" className="facilityCard card-hover">
            <h3>{t.about.depotsTitle}</h3>
            <p>{t.about.depotsIntro}</p>
            <ul className="depotList">
              {branches.map((branch) => (
                <li key={branch.id}>
                  {branch.city}
                  {branch.isHeadOffice && <span> — {t.common.headOffice}</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* MARKETS SERVED */}
      <section className="markets">
        <div className="marketsInner">
          <Reveal type="fade-up" className="marketsText">
            <h2 className="sectionTitle">{t.about.marketsTitle}</h2>
            <p>{t.about.marketsBody}</p>
          </Reveal>

          <Reveal type="fade-up" delay={0.1}>
            <ul className="marketsList">
              {t.about.marketsList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* MISSION VISION */}
      <section className="missionVision">
        <div className="missionVisionInner">
          <Reveal type="zoom-in" className="mvCard card-hover">
            <h2>{t.about.missionTitle}</h2>
            <p>{t.about.missionBody}</p>
          </Reveal>

          <Reveal type="zoom-in" delay={0.15} className="mvCard card-hover">
            <h2>{t.about.visionTitle}</h2>
            <p>{t.about.visionBody}</p>
          </Reveal>
        </div>
      </section>

      {/* PEOPLE */}
      <section className="people">
        <Reveal type="fade-up" className="peopleInner">
          <h2 className="sectionTitle">{t.about.peopleTitle}</h2>
          <p>{t.about.peopleBody}</p>
        </Reveal>
      </section>

      {/* VALUES */}
      <section className="values">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">{t.about.valuesTitle}</h2>
        </Reveal>

        <ul className="valueGrid">
          {t.about.values.map((value, index) => (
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

      {/* CERTIFICATIONS — awaiting real material */}
      <section className="certifications">
        <Reveal type="fade-up" className="certInner">
          <h2 className="sectionTitle centered">{t.about.certTitle}</h2>
          <p className="placeholderNote">{t.about.certPlaceholder}</p>
        </Reveal>
      </section>
    </main>
  );
}

export default About;
