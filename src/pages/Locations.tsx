import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

import limbe from "../assets/images/limbe.jpg";
import doualaAkwa from "../assets/images/douala-akwa.jpg";
import doualaBonaberi from "../assets/images/douala-bonaberi.jpg";
import reams from "../assets/products/bond-paper.jpg";
import cartons from "../assets/products/newsprint.jpg";
import OfficeContact from "../components/OfficeContact";
import Reveal from "../components/Reveal";
import {
  branches,
  mapEmbedUrl,
  mapSearchUrl,
  telHref,
  whatsappLink
} from "../data/company";
import type { Branch } from "../data/company";
import { useLanguage } from "../i18n/useLanguage";
import { usePageMeta } from "../seo/usePageMeta";
import "../styles/Locations.css";

const branchPhotos: Record<string, string> = {
  limbe,
  "douala-bonaberi": doualaBonaberi,
  "douala-akwa": doualaAkwa
};

/* TODO: photograph the Yaoundé and Bamenda offices. Until then they show Samco stock,
   captioned as stock so nobody goes looking for a building that is not there. */
const stockPhotos: Record<string, { src: string; alt: "reamsAlt" | "cartonsAlt" }> = {
  yaounde: { src: reams, alt: "reamsAlt" },
  bamenda: { src: cartons, alt: "cartonsAlt" }
};

function Locations() {
  const { t, format } = useLanguage();
  const [openMap, setOpenMap] = useState<string | null>(null);

  usePageMeta({
    title: `${t.locations.heroTitle} — Samco Paper`,
    description: t.locations.introBody[0],
    path: "/locations"
  });

  const photoOf = (branch: Branch) => {
    const stock = stockPhotos[branch.id];

    return stock
      ? { src: stock.src, alt: t.locations[stock.alt], isStock: true }
      : {
          src: branchPhotos[branch.id],
          alt: format(t.locations.photoAlt, { city: branch.city }),
          isStock: false
        };
  };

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

      {/* BRANCH CARDS — the head office takes the full width, the depots share a row */}
      <section className="branchContainer" aria-label={t.locations.heroTitle}>
        <div className="branchGrid">
          {branches.map((branch, index) => {
            const photo = photoOf(branch);
            const mapOpen = openMap === branch.id;

            return (
              <Reveal
                key={branch.id}
                type="fade-up"
                delay={(index % 4) * 0.04}
                className={branch.isHeadOffice ? "branchCard isHeadOffice" : "branchCard"}
                as="article"
              >
                <div className="branchPhoto">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={640}
                    height={420}
                    loading="lazy"
                    decoding="async"
                  />
                  {photo.isStock && (
                    <span className="photoCaption">{t.locations.stockPhoto}</span>
                  )}
                </div>

                <div className="branchContent">
                  <div className="officeHeading">
                    <h3>{branch.city}</h3>
                    <span className="chip">
                      {branch.isHeadOffice ? t.common.headOffice : t.common.salesDepot}
                    </span>
                  </div>

                  <OfficeContact office={branch} hours />

                  <div className="branchActions">
                    <button
                      type="button"
                      className="btn btnTonal btnSm btn-ripple"
                      aria-expanded={mapOpen}
                      onClick={() => setOpenMap(mapOpen ? null : branch.id)}
                    >
                      <FaMapMarkerAlt aria-hidden="true" />
                      {mapOpen ? t.locations.hideMap : t.locations.showMap}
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

                  {mapOpen && (
                    <div className="mapEmbed">
                      {branch.mapShowsArea && (
                        <p className="mapNote">{t.locations.mapArea}</p>
                      )}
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
            );
          })}
        </div>
      </section>

      {/* CALL LIST */}
      <section className="depotSection">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">{t.locations.depotsTitle}</h2>
        </Reveal>

        <ul className="depotGrid">
          {branches.map((branch) => (
            <li key={branch.id}>
              <a className="depotCall" href={telHref(branch.phones[0])}>
                <FaPhoneAlt aria-hidden="true" />
                <span>
                  <strong>{branch.city}</strong>
                  {branch.phones[0]}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Locations;
