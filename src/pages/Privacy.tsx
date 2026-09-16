import Reveal from "../components/Reveal";
import { useLanguage } from "../i18n/useLanguage";
import { usePageMeta } from "../seo/usePageMeta";
import "../styles/Privacy.css";

function Privacy() {
  const { t } = useLanguage();

  usePageMeta({
    title: `${t.privacy.title} — Samco Paper`,
    description: t.privacy.intro,
    path: "/privacy"
  });

  return (
    <main className="privacyPage" id="main">
      <section className="pageHero">
        <Reveal type="fade-up">
          <h1>{t.privacy.title}</h1>
          <p>{t.privacy.updated}</p>
        </Reveal>
      </section>

      <section className="privacyBody">
        <Reveal type="fade-up" className="privacyInner">
          <p className="lead">{t.privacy.intro}</p>

          {t.privacy.sections.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </Reveal>
      </section>
    </main>
  );
}

export default Privacy;
