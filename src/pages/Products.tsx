import { useState } from "react";

import bondPaper from "../assets/products/bond-paper.jpg";
import newsprint from "../assets/products/newsprint.jpg";
import cardboard from "../assets/products/cardboard.jpg";
import artPaper from "../assets/products/art-paper.jpg";
import coatedBoard from "../assets/products/folding-board.jpg"; /* fallback */
import foldingBoard from "../assets/products/folding-board.jpg";
import greyBoard from "../assets/products/grey-board.jpg";
import copyPaper from "../assets/products/bond-paper.jpg"; /* fallback */
import exerciseBook from "../assets/products/exercise-book.jpg";
import Reveal from "../components/Reveal";
import "../styles/Products.css";

function Products() {
  const [search, setSearch] = useState("");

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
      name: "Art Paper 2 Sides Coated",
      category: "Premium Paper",
      image: artPaper,
      stock: 2500,
      description:
        "Premium coated paper designed for sharp images and professional printing."
    },
    {
      name: "1 Side Coated Board",
      category: "Premium Paper",
      image: coatedBoard,
      stock: 1500,
      description:
        "One side coated board for packaging and promotional materials."
    },
    {
      name: "Folding Box Board (Tam White)",
      category: "Packaging",
      image: foldingBoard,
      stock: 900,
      description:
        "Durable packaging board for boxes and commercial applications."
    },
    {
      name: "T Grey Board",
      category: "Packaging",
      image: greyBoard,
      stock: 700,
      description:
        "Heavy duty grey board for industrial and creative uses."
    },
    {
      name: "Photocopy Paper",
      category: "Office Paper",
      image: copyPaper,
      stock: 6000,
      description:
        "Premium photocopy paper designed for everyday office printing."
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

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="productsPage">
      {/* HERO */}
      <section className="productsHero">
        <Reveal type="fade-up">
          <h1>Our Products</h1>
          <p>Quality paper solutions for every industry</p>
        </Reveal>
      </section>

      {/* INTRO */}
      <section className="productIntro">
        <Reveal type="fade-up">
          <h2>Complete Paper Solutions</h2>
          <p>
            Samco Paper offers a full range of paper products designed for
            printing, publishing, packaging, stationery and business needs.
          </p>
        </Reveal>
      </section>

      {/* SEARCH */}
      <section className="productSearch">
        <Reveal type="fade-up">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Reveal>
      </section>

      {/* PRODUCTS */}
      <section className="productGrid">
        {filteredProducts.map((product, index) => (
          <Reveal
            key={index}
            type="zoom-in"
            delay={(index % 3) * 0.15}
            className="productCard card-hover"
          >
            <div className="img-zoom">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="productInfo">
              <span>{product.category}</span>
              <h3>{product.name}</h3>
              <p>{product.description}</p>

              <div className="stock">
                Available Stock: <strong>{product.stock}</strong>
              </div>

              <button className="btn-ripple">Request Quote</button>
            </div>
          </Reveal>
        ))}
      </section>

      {/* QUALITY CTA */}
      <section className="qualityBanner">
        <Reveal type="zoom-in">
          <h2>Insist on Quality!</h2>
          <h1>Insist on Samco Paper</h1>
          <p>Reliable paper products backed by decades of experience.</p>
          <button className="btn-ripple">Contact Us</button>
        </Reveal>
      </section>
    </main>
  );
}

export default Products;