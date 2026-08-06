import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

import bondPaper from "../assets/products/bond-paper.jpg";
import newsprint from "../assets/products/newsprint.jpg";
import cardboard from "../assets/products/cardboard.jpg";
import artPaper from "../assets/products/art-paper.jpg";
import foldingBoard from "../assets/products/folding-board.jpg";
import greyBoard from "../assets/products/grey-board.jpg";
import exerciseBook from "../assets/products/exercise-book.jpg";
import Reveal from "../components/Reveal";
import "../styles/Products.css";

const products = [
  {
    name: "Woodfree Bond Paper (Papier Offset)",
    category: "Printing Paper",
    image: bondPaper,
    stock: 4500,
    description:
      "High quality offset paper suitable for printing, publishing and office documents."
  },
  {
    name: "Newsprint Paper (Papier Journal)",
    category: "Printing Paper",
    image: newsprint,
    stock: 3200,
    description:
      "Reliable paper solution for newspapers, magazines and large volume printing."
  },
  {
    name: "Cardboards (Bristol & Dossier)",
    category: "Cardboard",
    image: cardboard,
    stock: 1800,
    description:
      "Strong cardboard materials for files, packaging and creative applications."
  },
  {
    name: "Art Paper, 2 Sides Coated",
    category: "Premium Paper",
    image: artPaper,
    stock: 2500,
    description:
      "Premium coated paper designed for sharp images and professional printing."
  },
  {
    name: "1 Side Coated Board",
    category: "Premium Paper",
    image: foldingBoard,
    stock: 1500,
    description: "One side coated board for packaging and promotional materials."
  },
  {
    name: "Folding Box Board (Tam White)",
    category: "Packaging",
    image: foldingBoard,
    stock: 900,
    description: "Durable packaging board for boxes and commercial applications."
  },
  {
    name: "T Grey Board",
    category: "Packaging",
    image: greyBoard,
    stock: 700,
    description: "Heavy duty grey board for industrial and creative uses."
  },
  {
    name: "Photocopy Paper",
    category: "Office Paper",
    image: bondPaper,
    stock: 6000,
    description: "Premium photocopy paper designed for everyday office printing."
  },
  {
    name: "Exercise Books (Cahiers)",
    category: "Stationery",
    image: exerciseBook,
    stock: 8500,
    description:
      "Quality exercise books available in different sizes with attractive covers."
  }
];

function Products() {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return products;

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }, [search]);

  return (
    <main className="productsPage" id="main">
      {/* HERO */}
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>Our Products</h1>
          <p>Quality paper solutions for every industry</p>
        </Reveal>
      </section>

      {/* INTRO */}
      <section className="pageIntro">
        <Reveal type="fade-up">
          <h2 className="sectionTitle centered">Complete Paper Solutions</h2>
          <p>
            Samco Paper offers a full range of paper products designed for printing,
            publishing, packaging, stationery and everyday business needs. Stock levels
            below are indicative &mdash; contact us for current availability and pricing.
          </p>
        </Reveal>
      </section>

      {/* SEARCH */}
      <section className="productToolbar">
        <div className="productToolbarInner">
          <div className="searchField">
            <FaSearch className="searchIcon" aria-hidden="true" />
            <label className="srOnly" htmlFor="product-search">
              Search products
            </label>
            <input
              id="product-search"
              className="input"
              type="search"
              placeholder="Search by product or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <p className="resultCount" aria-live="polite">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="productGrid" aria-label="Product catalogue">
        <div className="productGridInner">
          {filteredProducts.length === 0 ? (
            <div className="emptyState">
              <h3>No products matched &ldquo;{search}&rdquo;</h3>
              <p>
                Try a different keyword, or contact our sales team &mdash; we can source
                stock that is not listed here.
              </p>
            </div>
          ) : (
            filteredProducts.map((product, index) => (
              <Reveal
                key={product.name}
                type="fade-up"
                delay={(index % 3) * 0.1}
                className="productCard card-hover"
                as="article"
              >
                <div className="img-zoom">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>

                <div className="productInfo">
                  <span className="chip">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="stock">
                    <span>Available stock</span>
                    <strong>{product.stock.toLocaleString()}</strong>
                  </div>

                  <Link
                    to="/contact"
                    className="btn btnPrimary btnSm btn-ripple"
                    aria-label={`Request a quote for ${product.name}`}
                  >
                    Request Quote
                  </Link>
                </div>
              </Reveal>
            ))
          )}
        </div>
      </section>

      {/* QUALITY CTA */}
      <section className="qualityBanner">
        <Reveal type="fade-up">
          <p className="eyebrow">Insist on quality</p>
          <h2>Insist on Samco Paper</h2>
          <p>Reliable paper products backed by more than three decades of experience.</p>
          <Link to="/contact" className="btn btnGhostLight btn-ripple">
            Contact Us
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export default Products;
