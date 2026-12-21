import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaArrowRight } from 'react-icons/fa';
import { CLASSIC_CARDS, classicCardsByNumber } from '../../utils/classicCards';
import type { FaqItem } from '../../utils/faqJsonLd';
import { TRADITIONAL_DECK } from '../../utils/traditionalDeck';
import { FaqSection } from '../Faq/FaqSection';
import { revealOnScroll } from '../LandingPage/homeMotion';
import '../../fonts/arvoCarta.css';
import '../LandingPage/LandingPage.css';
import '../LandingPage/LandingHome.css';
import '../LandingPage/LandingAboutFaq.css';
import '../LandingPage/LandingClosing.css';
import './AboutLoteria.css';

// Cartas clásicas con ilustración propia (decisión 55), por su número en la baraja.
const HERO_FAN = classicCardsByNumber([1, 3, 4, 6]);
const SHEET_CARDS = classicCardsByNumber([1, 6, 3, 4, 2, 11, 9, 12, 7]);
/** Casillas de la hoja que se llenan de frijoles al verla: la diagonal, un chorro (decisión 20). */
const SHEET_BEANS = [0, 4, 8];

const STATS = [
  { id: 'cards', value: '54' },
  { id: 'board', value: '4×4' },
  { id: 'caller', value: '1' },
  { id: 'generations', value: '∞' },
] as const;

const HISTORY = ['europe', 'colonial', 'mexican', 'today'] as const;
const FAQ_IDS = ['what', 'bingo', 'cards', 'origin', 'own'] as const;

/** P4 ¿Qué es la lotería? (FEAT-33, US A6). Rediseño: FEAT-68, US R5. */
export const AboutLoteria = () => {
  const { t } = useTranslation();

  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const root = rootRef.current;
    return root ? revealOnScroll(root) : undefined;
  }, []);

  const faqItems: FaqItem[] = FAQ_IDS.map((id) => ({
    question: t(`about.faq.${id}.question`),
    answer: t(`about.faq.${id}.answer`),
  }));

  return (
    <main className="landing-page home about-loteria" ref={rootRef}>
      <div className="home-wrap">
        <header className="about-loteria__hero">
          <div>
            <h1 className="about-loteria__title">{t('about.hero.title')}</h1>
            <p className="about-loteria__lead">{t('about.hero.description')}</p>
          </div>
          {/* El abanico se abre al cargar la página. */}
          <div className="about-loteria__fan">
            {HERO_FAN.map((card) => (
              <img
                key={card.number}
                className="about-loteria__fan-card"
                src={card.src}
                alt={t('about.deck.cardAlt', { name: card.name })}
                width={600}
                height={900}
              />
            ))}
          </div>
        </header>

        <section className="home-section about-loteria__stats-section" aria-label={t('about.stats.label')}>
          <ul className="about-loteria__stats">
            {STATS.map(({ id, value }) => (
              <li key={id} className="about-loteria__stat reveal">
                <span className="about-loteria__stat-value">{value}</span>
                <span className="about-loteria__stat-label">{t(`about.stats.${id}`)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="home-band about-loteria__history-band">
        <div className="home-band__inner about-loteria__history">
          <div>
            <h2 className="home-heading about-loteria__band-title reveal">{t('about.history.title')}</h2>
            <p className="about-loteria__lead reveal">{t('about.history.intro')}</p>
            {/* La línea del tiempo se dibuja al aparecer. */}
            <ol className="about-loteria__timeline reveal">
              {HISTORY.map((id) => (
                <li key={id} className="about-loteria__stage">
                  <h3 className="about-loteria__stage-title">{t(`about.history.${id}.title`)}</h3>
                  <p className="about-loteria__stage-text">{t(`about.history.${id}.text`)}</p>
                </li>
              ))}
            </ol>
          </div>
          {/* Una hoja de lotería dibujada con HTML y CSS, con nueve de las cartas clásicas; se llena de frijoles al verla. */}
          <div className="about-loteria__sheet reveal" role="group" aria-label={t('about.history.sheetLabel')}>
            <p className="about-loteria__sheet-title" lang="es" aria-hidden="true">
              LOTERÍA
            </p>
            <ul className="about-loteria__sheet-grid">
              {SHEET_CARDS.map((card, index) => (
                <li key={card.number} className="about-loteria__sheet-cell">
                  <img
                    className="about-loteria__sheet-card"
                    src={card.src}
                    alt={t('about.deck.cardAlt', { name: card.name })}
                    width={600}
                    height={900}
                    loading="lazy"
                  />
                  {SHEET_BEANS.includes(index) && <i className="about-loteria__bean" aria-hidden="true" />}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="home-band about-loteria__culture">
        <div className="about-loteria__culture-inner reveal">
          <h2 className="about-loteria__culture-title">{t('about.culture.title')}</h2>
          <p className="about-loteria__culture-text">{t('about.culture.text')}</p>
        </div>
      </section>

      <div className="home-wrap">
        <section className="home-section about-loteria__deck">
          <div className="about-loteria__header reveal">
            <h2 className="home-heading">{t('about.deck.title')}</h2>
            <p className="about-loteria__header-text">{t('about.deck.intro')}</p>
          </div>
          {/* La fila se desliza de lado en celular: con tabIndex también se puede recorrer con el teclado. */}
          <ul className="about-loteria__classic-row reveal" tabIndex={0} aria-label={t('about.deck.cardsLabel')}>
            {CLASSIC_CARDS.map((card) => (
              <li key={card.number} className="about-loteria__classic-item">
                <img
                  className="about-loteria__classic-card"
                  src={card.src}
                  alt={t('about.deck.cardAlt', { name: card.name })}
                  width={600}
                  height={900}
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
          <ol className="about-loteria__deck-list reveal" lang="es">
            {TRADITIONAL_DECK.map((name, index) => (
              <li key={name} className="about-loteria__deck-card">
                <span className="about-loteria__deck-number" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="about-loteria__deck-name">{name}</span>
              </li>
            ))}
          </ol>
        </section>

        <FaqSection title={t('about.faq.title')} items={faqItems} variant="home" />

        <section className="home-final">
          <h2 className="home-final__title reveal">{t('about.cta.title')}</h2>
          <p className="home-final__description reveal">{t('about.cta.text')}</p>
          <div className="about-loteria__final-actions reveal">
            <Link to="/cards" className="btn btn--primary">
              {t('about.cta.create')}{' '}
              <span className="btn__arrow" aria-hidden="true">
                <FaArrowRight />
              </span>
            </Link>
            <Link to="/como-se-juega" className="btn btn--light">
              {t('about.cta.learn')}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};
