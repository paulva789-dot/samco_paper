import { Routes, Route, useLocation } from "react-router-dom";
import { Suspense, lazy, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";
import Loader from "./components/Loader";
import Home from "./pages/Home";
import { useLanguage } from "./i18n/useLanguage";

/* Home ships in the main bundle; the rest are fetched on demand. */
const About = lazy(() => import("./pages/About"));
const Products = lazy(() => import("./pages/Products"));
const Locations = lazy(() => import("./pages/Locations"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const location = useLocation();
  const { t } = useLanguage();

  /* Land at the top of every new page, respecting reduced-motion preferences. */
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }, [location.pathname]);

  return (
    <>
      <a className="skipLink" href="#main">
        {t.common.skipToContent}
      </a>

      <Navbar />

      <AnimatePresence mode="wait">
        <motion.div
          className="pageShell"
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Suspense fallback={<Loader overlay label={t.common.loading} />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>

      <ScrollTop />

      <Footer />
    </>
  );
}

export default App;
