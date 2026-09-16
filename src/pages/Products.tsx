import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

import { categories, products } from "../data/products";
import type { CategoryId } from "../data/products";
import Reveal from "../components/Reveal";
import { useLanguage } from "../i18n/useLanguage";
import { usePageMeta } from "../seo/usePageMeta";
import "../styles/Products.css";

function Products() {
  const { t, lang, format } = useLanguage();
  const [params, setParams] = useSearchParams();

  usePageMeta({
    title: `${t.products.heroTitle} — Samco Paper`,
    description: t.products.introBody,
    path: "/products"
  });

  const search = params.get("q") ?? "";
  const activeCategory = (params.get("category") as CategoryId | null) ?? null;

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);

    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = !activeCategory || product.category === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.nameFr.toLowerCase().includes(query) ||
        product.description[lang].toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [search, activeCategory, lang]);

  return (
    <main className="productsPage" id="main">
      {/* HERO */}
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>{t.products.heroTitle}</h1>
          <p>{t.products.heroSub}</p>
        </Reveal>
      </section>

      {/* INTRO */}
      <section className="pageIntro">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">{t.products.introTitle}</h2>
          <p>{t.products.introBody}</p>
        </Reveal>
      </section>

      {/* TOOLBAR */}
      <section className="productToolbar">
        <div className="productToolbarInner">
          <div className="searchField">
            <FaSearch className="searchIcon" aria-hidden="true" />
            <label className="srOnly" htmlFor="product-search">
              {t.products.searchLabel}
            </label>
            <input
              id="product-search"
              className="input"
              type="search"
              placeholder={t.products.searchPlaceholder}
              value={search}
              onChange={(e) => updateParam("q", e.target.value || null)}
            />
          </div>

          <div
            className="categoryFilter"
            role="group"
            aria-label={t.products.filterLabel}
          >
            <button
              type="button"
              className={!activeCategory ? "filterChip isActive" : "filterChip"}
              aria-pressed={!activeCategory}
              onClick={() => updateParam("category", null)}
            >
              {t.products.allCategories}
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={
                  activeCategory === category.id ? "filterChip isActive" : "filterChip"
                }
                aria-pressed={activeCategory === category.id}
                onClick={() => updateParam("category", category.id)}
              >
                {lang === "fr" ? category.fr : category.en}
              </button>
            ))}
          </div>

          <p className="resultCount" aria-live="polite">
            {format(t.products.showing, {
              count: filtered.length,
              total: products.length
            })}
          </p>
        </div>
      </section>

      {/* CATALOGUE */}
      <section className="productGrid" aria-label={t.products.heroTitle}>
        <div className="productGridInner">
          {filtered.length === 0 ? (
            <div className="emptyState">
              <h3>{t.products.emptyTitle}</h3>
              <p>{t.products.emptyBody}</p>
              <button
                type="button"
                className="btn btnOutline btnSm"
                onClick={() => setParams(new URLSearchParams(), { replace: true })}
              >
                {t.products.clearFilters}
              </button>
            </div>
          ) : (
            filtered.map((product, index) => (
              <Reveal
                key={product.id}
                type="fade-up"
                delay={(index % 3) * 0.08}
                className="productCard card-hover"
                as="article"
              >
                <div className="img-zoom">
                  <img
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={400}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="productInfo">
                  <span className="chip">
                    {lang === "fr"
                      ? categories.find((c) => c.id === product.category)?.fr
                      : categories.find((c) => c.id === product.category)?.en}
                  </span>

                  <div>
                    <h3>{product.name}</h3>
                    <p className="productAltName">{product.nameFr}</p>
                  </div>

                  <p>{product.description[lang]}</p>

                  <dl className="specList">
                    <div>
                      <dt>{t.products.specGrammage}</dt>
                      <dd>{product.grammage}</dd>
                    </div>
                    <div>
                      <dt>{t.products.specSizes}</dt>
                      <dd>{product.sizes}</dd>
                    </div>
                    <div>
                      <dt>{t.products.specPackaging}</dt>
                      <dd>{product.packaging[lang]}</dd>
                    </div>
                  </dl>

                  <p className="specNote">{t.products.indicative}</p>

                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="btn btnPrimary btnSm btn-ripple"
                    aria-label={format(t.products.quoteFor, { product: product.name })}
                  >
                    {t.products.quote}
                  </Link>
                </div>
              </Reveal>
            ))
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="qualityBanner">
        <Reveal type="fade-up">
          <p className="eyebrow">{t.products.bannerEyebrow}</p>
          <h2>{t.products.bannerTitle}</h2>
          <p>{t.products.bannerBody}</p>
          <Link to="/contact" className="btn btnGhostLight btn-ripple">
            {t.products.bannerButton}
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export default Products;
