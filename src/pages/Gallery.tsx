import { useEffect, useMemo, useState } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import factory from "../assets/images/factory.jpg";
import aboutImage from "../assets/images/About.jpg";
import limbe from "../assets/images/limbe.jpg";
import doualaAkwa from "../assets/images/douala-akwa.jpg";
import doualaBonaberi from "../assets/images/douala-bonaberi.jpg";
import yaounde from "../assets/images/yaounde.jpg";
import bamenda from "../assets/images/bamenda.jpg";
import bondPaper from "../assets/products/bond-paper.jpg";
import newsprint from "../assets/products/newsprint.jpg";
import cardboard from "../assets/products/cardboard.jpg";
import artPaper from "../assets/products/art-paper.jpg";
import foldingBoard from "../assets/products/folding-board.jpg";
import greyBoard from "../assets/products/grey-board.jpg";
import exerciseBook from "../assets/products/exercise-book.jpg";
import Reveal from "../components/Reveal";
import { useLanguage } from "../i18n/useLanguage";
import { usePageMeta } from "../seo/usePageMeta";
import "../styles/Gallery.css";

type GalleryGroup = "facility" | "branches" | "products";

interface GalleryItem {
  src: string;
  group: GalleryGroup;
  caption: { en: string; fr: string };
}

/* TODO: replace with Samco's own gallery photography when supplied. */
const items: GalleryItem[] = [
  {
    src: factory,
    group: "facility",
    caption: { en: "Conversion factory, Ombe", fr: "Usine de transformation, Ombe" }
  },
  {
    src: aboutImage,
    group: "facility",
    caption: { en: "Warehouse and paper stock", fr: "Entrepôt et stock de papier" }
  },
  {
    src: limbe,
    group: "branches",
    caption: { en: "Head office, Limbe", fr: "Siège social, Limbé" }
  },
  {
    src: doualaBonaberi,
    group: "branches",
    caption: { en: "Douala — Bonaberi depot", fr: "Dépôt de Douala — Bonaberi" }
  },
  {
    src: doualaAkwa,
    group: "branches",
    caption: { en: "Douala — Akwa depot", fr: "Dépôt de Douala — Akwa" }
  },
  {
    src: yaounde,
    group: "branches",
    caption: { en: "Yaoundé branch", fr: "Agence de Yaoundé" }
  },
  {
    src: bamenda,
    group: "branches",
    caption: { en: "Bamenda depot", fr: "Dépôt de Bamenda" }
  },
  {
    src: bondPaper,
    group: "products",
    caption: { en: "Woodfree bond paper", fr: "Papier offset" }
  },
  {
    src: newsprint,
    group: "products",
    caption: { en: "Newsprint reels and sheets", fr: "Papier journal, bobines et feuilles" }
  },
  {
    src: cardboard,
    group: "products",
    caption: { en: "Bristol and file board", fr: "Bristol et carton dossier" }
  },
  {
    src: artPaper,
    group: "products",
    caption: { en: "Coated art paper", fr: "Papier couché" }
  },
  {
    src: foldingBoard,
    group: "products",
    caption: { en: "Folding box board", fr: "Carton plié" }
  },
  {
    src: greyBoard,
    group: "products",
    caption: { en: "Grey board", fr: "Carton gris" }
  },
  {
    src: exerciseBook,
    group: "products",
    caption: { en: "Exercise books", fr: "Cahiers" }
  }
];

function Gallery() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<GalleryGroup | "all">("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  usePageMeta({
    title: `${t.gallery.heroTitle} — Samco Paper`,
    description: t.gallery.introBody,
    path: "/gallery"
  });

  const filtered = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.group === filter)),
    [filter]
  );

  const filters: { id: GalleryGroup | "all"; label: string }[] = [
    { id: "all", label: t.gallery.filterAll },
    { id: "facility", label: t.gallery.filterFacility },
    { id: "branches", label: t.gallery.filterBranches },
    { id: "products", label: t.gallery.filterProducts }
  ];

  useEffect(() => {
    if (lightbox === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => ((i ?? 0) + 1) % filtered.length);
      if (e.key === "ArrowLeft")
        setLightbox((i) => ((i ?? 0) - 1 + filtered.length) % filtered.length);
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightbox, filtered.length]);

  const active = lightbox === null ? null : filtered[lightbox];

  return (
    <main className="galleryPage" id="main">
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>{t.gallery.heroTitle}</h1>
          <p>{t.gallery.heroSub}</p>
        </Reveal>
      </section>

      <section className="pageIntro">
        <Reveal type="fade-up">
          <p>{t.gallery.introBody}</p>
        </Reveal>
      </section>

      <section className="gallerySection">
        <div className="galleryInner">
          <div className="categoryFilter" role="group" aria-label={t.gallery.filterAll}>
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={filter === item.id ? "filterChip isActive" : "filterChip"}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <ul className="galleryGrid">
            {filtered.map((item, index) => (
              <Reveal
                key={item.src + item.caption.en}
                type="zoom-in"
                delay={(index % 4) * 0.06}
                className="galleryItem"
                as="li"
              >
                <button
                  type="button"
                  className="galleryButton img-zoom"
                  onClick={() => setLightbox(index)}
                  aria-label={`${item.caption[lang]} — ${t.gallery.openImage}`}
                >
                  <img
                    src={item.src}
                    alt={item.caption[lang]}
                    width={600}
                    height={400}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="galleryCaption">{item.caption[lang]}</span>
                </button>
              </Reveal>
            ))}
          </ul>

          <p className="placeholderNote">{t.gallery.placeholderNote}</p>
        </div>
      </section>

      {/* LIGHTBOX */}
      {active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption[lang]}
        >
          <button
            type="button"
            className="lightboxClose"
            onClick={() => setLightbox(null)}
            aria-label={t.gallery.closeImage}
          >
            <FaTimes aria-hidden="true" />
          </button>

          <button
            type="button"
            className="lightboxNav prev"
            aria-label={t.gallery.previous}
            onClick={() =>
              setLightbox((i) => ((i ?? 0) - 1 + filtered.length) % filtered.length)
            }
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          <figure className="lightboxFigure">
            <img src={active.src} alt={active.caption[lang]} />
            <figcaption>{active.caption[lang]}</figcaption>
          </figure>

          <button
            type="button"
            className="lightboxNav next"
            aria-label={t.gallery.next}
            onClick={() => setLightbox((i) => ((i ?? 0) + 1) % filtered.length)}
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </main>
  );
}

export default Gallery;
