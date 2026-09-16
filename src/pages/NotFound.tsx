import { Link } from "react-router-dom";

import Reveal from "../components/Reveal";
import { useLanguage } from "../i18n/useLanguage";
import { usePageMeta } from "../seo/usePageMeta";

function NotFound() {
  const { t } = useLanguage();

  usePageMeta({
    title: `${t.notFound.title} — Samco Paper`,
    description: t.notFound.body,
    path: "/404"
  });

  return (
    <main id="main">
      <section className="pageHero">
        <Reveal type="fade-up">
          <p className="eyebrow">{t.notFound.eyebrow}</p>
          <h1>{t.notFound.title}</h1>
          <p>{t.notFound.body}</p>
        </Reveal>
      </section>

      <section className="pageIntro">
        <Reveal type="fade-up">
          <p>{t.notFound.help}</p>

          <div className="buttonRow">
            <Link to="/" className="btn btnPrimary btn-ripple">
              {t.notFound.home}
            </Link>
            <Link to="/products" className="btn btnOutline btn-ripple">
              {t.notFound.products}
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default NotFound;
