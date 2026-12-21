import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaArrowRight, FaBullhorn, FaCircle, FaLayerGroup, FaThLarge } from 'react-icons/fa';
import type { FaqItem } from '../../utils/faqJsonLd';
import { CLASSIC_CARDS } from '../../utils/classicCards';
import { minCardsForGrid } from '../../utils/gridRules';
import { BOARD_CELLS, PLAYS, boardCellTone } from '../../utils/playBoards';
import { FaqSection } from '../Faq/FaqSection';
import { StepScene } from './StepScene';
import { revealOnScroll } from '../LandingPage/homeMotion';
import '../../fonts/arvoCarta.css';
import '../LandingPage/LandingPage.css';
import '../LandingPage/LandingHome.css';
import '../LandingPage/LandingAboutFaq.css';
import '../LandingPage/LandingClosing.css';
import './HowToPlay.css';

const NEEDS = [
  { id: 'boards', Icon: FaThLarge },
  { id: 'deck', Icon: FaLayerGroup },
  { id: 'beans', Icon: FaCircle },
  { id: 'caller', Icon: FaBullhorn },
] as const;

const STEPS = ['deal', 'draw', 'mark', 'shout'] as const;

// Versos tradicionales, con el número que cada carta lleva en la baraja.
const VERSES = [
  { id: 'gallo', number: 1 },
  { id: 'dama', number: 3 },
  { id: 'sirena', number: 6 },
  { id: 'diablito', number: 2 },
] as const;

const FAQ_IDS = ['cards', 'board', 'chorro', 'shout', 'tie', 'markers'] as const;

/** P3 ¿Cómo se juega? (FEAT-33, US A5). Rediseño: FEAT-68, US R4. */
export const HowToPlay = () => {
  const { t } = useTranslation();
  // Los mínimos de cartas salen de la misma regla que usa el generador de tableros.
  const minimums = { kids: minCardsForGrid(9), classic: minCardsForGrid(16) };

  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const root = rootRef.current;
    return root ? revealOnScroll(root) : undefined;
  }, []);

  const faqItems: FaqItem[] = FAQ_IDS.map((id) => ({
    question: t(`howToPlay.faq.${id}.question`),
    answer: t(`howToPlay.faq.${id}.answer`, minimums),
  }));

  return (
    <main className="landing-page home how-to-play" ref={rootRef}>
      <div className="home-wrap">
        <header className="how-to-play__hero">
          <div>
            <h1 className="how-to-play__title">{t('howToPlay.hero.title')}</h1>
            <p className="how-to-play__lead">{t('howToPlay.hero.description')}</p>
          </div>
          <div className="how-to-play__hero-media">
            <img
              src="/media/inicio/mesa-loteria.jpg"
              alt={t('howToPlay.hero.imageAlt')}
              width={1200}
              height={800}
            />
          </div>
        </header>

        <section className="home-section how-to-play__needs-section">
          <h2 className="home-heading reveal">{t('howToPlay.need.title')}</h2>
          <ul className="how-to-play__needs">
            {NEEDS.map(({ id, Icon }) => (
              <li key={id} className="how-to-play__need reveal">
                <Icon className="how-to-play__need-icon" aria-hidden="true" />
                <h3 className="how-to-play__item-title">{t(`howToPlay.need.${id}.title`)}</h3>
                <p className="how-to-play__text">{t(`howToPlay.need.${id}.text`)}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="home-band how-to-play__steps-band">
        <div className="how-to-play__band-inner">
          <h2 className="home-heading how-to-play__band-title reveal">{t('howToPlay.steps.title')}</h2>
          <ol className="how-to-play__steps">
            {STEPS.map((id, index) => (
              <li key={id} className="how-to-play__step reveal">
                <StepScene id={id} />
                <span className="how-to-play__step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="how-to-play__item-title">{t(`howToPlay.steps.${id}.title`)}</h3>
                <p className="how-to-play__text">{t(`howToPlay.steps.${id}.text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="home-wrap">
        <section className="home-section how-to-play__calling">
          <div className="how-to-play__calling-text reveal">
            <h2 className="home-heading">{t('howToPlay.calling.title')}</h2>
            <p className="how-to-play__lead">{t('howToPlay.calling.text1')}</p>
            <p className="how-to-play__text">{t('howToPlay.calling.text2')}</p>
          </div>
          {/* Cada verso junto a su carta ilustrada; la carta ya lleva número y nombre, por eso el título no se repite. */}
          <ul className="how-to-play__verses">
            {VERSES.map(({ id, number }) => (
              <li key={id} className="how-to-play__verse reveal">
                <img
                  className="how-to-play__verse-card"
                  src={CLASSIC_CARDS[number - 1].src}
                  alt=""
                  width={600}
                  height={900}
                  loading="lazy"
                />
                <div>
                  <h3 className="home-sr-only">{t(`howToPlay.calling.${id}.name`)}</h3>
                  <p className="how-to-play__verse-text" lang="es">
                    {t(`howToPlay.calling.${id}.verse`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="home-band how-to-play__plays-band">
        <div className="how-to-play__band-inner">
          <div className="how-to-play__header reveal">
            <h2 className="home-heading how-to-play__band-title">{t('howToPlay.plays.title')}</h2>
            <p className="how-to-play__text">{t('howToPlay.plays.intro')}</p>
          </div>
          <ul className="how-to-play__plays">
            {PLAYS.map(({ id, marked }) => (
              <li key={id} className={`how-to-play__play reveal${id === 'lleno' ? ' how-to-play__play--main' : ''}`}>
                {id === 'lleno' && <span className="how-to-play__prize">{t('howToPlay.plays.mainPrize')}</span>}
                {/* El tablero es un dibujo: quien no lo ve recibe su descripción. */}
                <div className="how-to-play__board" role="img" aria-label={t(`howToPlay.plays.${id}.boardAlt`)}>
                  {BOARD_CELLS.map((cell) => (
                    <span
                      key={cell}
                      className={[
                        'how-to-play__cell',
                        `how-to-play__cell--tone-${boardCellTone(cell)}`,
                        marked.includes(cell) ? 'how-to-play__cell--marked' : '',
                      ].join(' ')}
                    />
                  ))}
                </div>
                <h3 className="how-to-play__item-title">{t(`howToPlay.plays.${id}.title`)}</h3>
                <p className="how-to-play__text">{t(`howToPlay.plays.${id}.text`)}</p>
              </li>
            ))}
          </ul>
          <p className="how-to-play__others reveal">{t('howToPlay.plays.others')}</p>
        </div>
      </section>

      <div className="home-wrap">
        <section className="home-section how-to-play__pair">
          <div className="how-to-play__buenas-block reveal">
            <h2 className="how-to-play__buenas">{t('howToPlay.buenas.title')}</h2>
            <p className="how-to-play__buenas-text">{t('howToPlay.buenas.text')}</p>
          </div>
          <div className="how-to-play__note reveal">
            <h2 className="how-to-play__note-title">{t('howToPlay.bet.title')}</h2>
            <p className="how-to-play__text">{t('howToPlay.bet.text')}</p>
          </div>
        </section>

        <section className="home-section home-section--flush how-to-play__tips">
          <div className="how-to-play__note reveal">
            <span className="pill how-to-play__tag how-to-play__tag--kids">{t('howToPlay.kids.tag')}</span>
            <h2 className="how-to-play__note-title">{t('howToPlay.kids.title')}</h2>
            <p className="how-to-play__text">{t('howToPlay.kids.text', minimums)}</p>
          </div>
          <div className="how-to-play__note reveal">
            <span className="pill how-to-play__tag">{t('howToPlay.howMany.tag')}</span>
            <h2 className="how-to-play__note-title">{t('howToPlay.howMany.title')}</h2>
            <p className="how-to-play__text">{t('howToPlay.howMany.text', minimums)}</p>
          </div>
        </section>

        <FaqSection title={t('howToPlay.faq.title')} items={faqItems} variant="home" />

        <section className="home-final">
          <h2 className="home-final__title reveal">{t('howToPlay.cta.title')}</h2>
          <p className="home-final__description reveal">{t('howToPlay.cta.text')}</p>
          <div className="how-to-play__final-actions reveal">
            <Link to="/cards" className="btn btn--primary">
              {t('howToPlay.cta.create')}{' '}
              <span className="btn__arrow" aria-hidden="true">
                <FaArrowRight />
              </span>
            </Link>
            <Link to="/tematicas" className="btn btn--light">
              {t('howToPlay.cta.themed')}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};
