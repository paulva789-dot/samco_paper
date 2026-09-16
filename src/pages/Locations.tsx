import { useState } from "react";
import { FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

import limbe from "../assets/images/limbe.jpg";
import doualaAkwa from "../assets/images/douala-akwa.jpg";
import doualaBonaberi from "../assets/images/douala-bonaberi.jpg";
import yaounde from "../assets/images/yaounde.jpg";
import bamenda from "../assets/images/bamenda.jpg";
import Reveal from "../components/Reveal";
import {
  branches,
  mapEmbedUrl,
  mapSearchUrl,
  telHref,
  whatsappLink
} from "../data/company";
import { useLanguage } from "../i18n/useLanguage";
import { usePageMeta } from "../seo/usePageMeta";
import "../styles/Locations.css";

/* TODO: yaounde.jpg is currently a duplicate of bamenda.jpg — a real photo is needed. */
const branchImages: Record<string, string> = {
  limbe,
  "douala-bonaberi": doualaBonaberi,
  "douala-akwa": doualaAkwa,
  yaounde,
  bamenda
};

function Locations() {
  const { t, format } = useLanguage();
  const [openMap, setOpenMap] = useState<string | null>(null);

  usePageMeta({
    title: `${t.locations.heroTitle} — Samco Paper`,
    description: t.locations.introBody[0],
    path: "/locations"
  });

  return (
    <main className="locationsPage" id="main">
      {/* HERO */}
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>{t.locations.heroTitle}</h1>
          <p>{t.locations.heroSub}</p>
        </Reveal>
      </section>

      {/* INTRODUCTION */}
      <section className="pageIntro">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">{t.locations.introTitle}</h2>
          {t.locations.introBody.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </Reveal>
      </section>

      {/* BRANCH CARDS */}
      <section className="branchContainer" aria-label={t.locations.heroTitle}>
        <div className="branchGrid">
          {branches.map((branch, index) => (
            <Reveal
              key={branch.id}
              type="fade-up"
              delay={(index % 3) * 0.08}
              className="branchCard card-hover"
              as="article"
            >
              <div className="img-zoom">
                <img
                  src={branchImages[branch.id]}
                  alt={branch.city}
                  width={640}
                  height={420}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="branchContent">
                <div className="branchHeading">
                  <h3>{branch.city}</h3>
                  <span className="chip">
                    {branch.isHeadOffice ? t.common.headOffice : t.common.salesDepot}
                  </span>
                </div>

                <dl className="branchMeta">
                  <div>
                    <dt>{t.common.address}</dt>
                    <dd>{branch.address}</dd>
                  </div>

                  <div>
                    <dt>{t.common.telephone}</dt>
                    <dd>
                      {branch.phones.map((phone) => (
                        <a key={phone} href={telHref(phone)} className="metaLine">
                          {phone}
                        </a>
                      ))}
                    </dd>
                  </div>

                  {branch.fax && (
                    <div>
                      <dt>{t.common.fax}</dt>
                      <dd>{branch.fax.join(" · ")}</dd>
                    </div>
                  )}

                  <div>
                    <dt>{t.common.email}</dt>
                    <dd>
                      {branch.emails.map((email) => (
                        <a key={email} href={`mailto:${email}`} className="metaLine">
                          {email}
                        </a>
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt>{t.common.hours}</dt>
                    <dd>
                      <span className="metaLine">{t.common.hoursWeekdays}</span>
                      <span className="metaLine">{t.common.hoursSaturday}</span>
                    </dd>
                  </div>
                </dl>

                <div className="branchActions">
                  <button
                    type="button"
                    className="btn btnOutline btnSm btn-ripple"
                    aria-expanded={openMap === branch.id}
                    onClick={() =>
                      setOpenMap((current) => (current === branch.id ? null : branch.id))
                    }
                  >
                    <FaMapMarkerAlt aria-hidden="true" />
                    {openMap === branch.id ? t.locations.hideMap : t.locations.showMap}
                  </button>

                  <a
                    className="btn btnOutline btnSm btn-ripple"
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp aria-hidden="true" />
                    {t.common.whatsapp}
                    <span className="srOnly">{t.common.newTab}</span>
                  </a>
                </div>

                {openMap === branch.id && (
                  <div className="mapEmbed">
                    <iframe
                      title={format(t.locations.mapTitle, { city: branch.city })}
                      src={mapEmbedUrl(branch.mapQuery)}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                    <a
                      href={mapSearchUrl(branch.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mapLink"
                    >
                      {t.common.viewMap}
                      <span className="srOnly">{t.common.newTab}</span>
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* DEPOT SUMMARY */}
      <section className="depotSection">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">{t.locations.depotsTitle}</h2>
        </Reveal>

        <ul className="depotGrid">
          {branches.map((branch, index) => (
            <Reveal
              key={branch.id}
              type="zoom-in"
              delay={index * 0.08}
              className="tile"
              as="li"
            >
              {branch.city}
            </Reveal>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Locations;
