import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  PRIVACY_INTRO,
  PRIVACY_LAST_UPDATED,
  PRIVACY_SECTIONS,
} from './privacyNoticeContent';
import '../LandingPage/LandingHome.css';
import './PrivacyNotice.css';

const PAGE_TITLE = 'Aviso de privacidad';
const INDEX_TITLE = 'En este aviso';

/** Separa «6. Cookies…» en el número y el título, sin cambiar el texto. */
const splitTitle = (title: string) => {
  const match = /^(\d+)\.\s*(.*)$/.exec(title);
  return match ? { number: match[1], text: match[2] } : { number: '', text: title };
};

/** P7 Aviso de privacidad (FEAT-20). Rediseño: FEAT-68, US R6 (decisión 21). */
export const PrivacyNotice = () => {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = PRIVACY_SECTIONS.map((section, index) => ({
    ...section,
    id: `apartado-${index + 1}`,
    ...splitTitle(section.title),
  }));

  return (
    <main className="home privacy-notice" lang="es">
      <div className="home-wrap">
        <header className="privacy-notice__header">
          <Link to="/" className="privacy-notice__back">
            <span aria-hidden="true">←</span> {t('common.back')}
          </Link>
          <h1 className="privacy-notice__title">{PAGE_TITLE}</h1>
          <p className="privacy-notice__updated">Última actualización: {PRIVACY_LAST_UPDATED}</p>
          <p className="privacy-notice__intro">{PRIVACY_INTRO}</p>
        </header>

        <div className="privacy-notice__layout">
          <nav className="privacy-notice__index" aria-labelledby="privacy-index-title">
            <h2 id="privacy-index-title" className="privacy-notice__index-title">
              {INDEX_TITLE}
            </h2>
            <ol className="privacy-notice__index-list">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="privacy-notice__index-link">
                    <span className="privacy-notice__index-number">{section.number}</span>
                    <span>{section.text}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="privacy-notice__sections">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="privacy-notice__section">
                <h2 className="privacy-notice__section-title">
                  <span className="privacy-notice__section-number">{section.number}.</span> {section.text}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="privacy-notice__text">
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <ul className="privacy-notice__list">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.closing && <p className="privacy-notice__text">{section.closing}</p>}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
