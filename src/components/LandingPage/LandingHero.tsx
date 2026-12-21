import { useEffect, useRef, type CSSProperties } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { FaArrowRight, FaCamera, FaCheck, FaMagic } from 'react-icons/fa';
import { HOME_CARDS, HOME_CARD_SIZE } from './homeCards';
import { prefersReducedMotion, subscribeToScrollFrames } from './homeMotion';
import { HOW_IT_WORKS_ID } from './LandingTour';
import './LandingHero.css';

interface LandingHeroProps {
  onStart: () => void;
}

/** Cartas que se ven en la pantalla del celular; la 2 y la 6 flotan alrededor. */
const PHONE_CARDS = [0, 2, 3, 4, 6, 7];
const FACTS = ['free', 'photos', 'kids', 'pdf'] as const;

/** Cuánto se mueve cada pieza al desplazar la página (efecto de profundidad). */
const depth = (value: number) => ({ '--depth': value }) as CSSProperties;

export const LandingHero = ({ onStart }: LandingHeroProps) => {
  const { t } = useTranslation();
  const stageRef = useRef<HTMLDivElement>(null);

  // El celular gira en 3D al bajar y las etiquetas suben a distinta velocidad (FEAT-68, decisión 5).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;
    return subscribeToScrollFrames(() => {
      stage.style.setProperty('--hero-progress', String(Math.min(window.scrollY / window.innerHeight, 1)));
      stage.style.setProperty('--hero-scroll', `${window.scrollY}px`);
    });
  }, []);

  return (
    <header className="home-hero">
      <div className="home-hero__content">
        <h1 className="home-hero__title">
          <span className="home-hero__eyebrow">{t('landing.hero.eyebrow')}</span>
          <Trans
            i18nKey="landing.hero.title"
            components={{ mk: <span className="mk" />, mko: <span className="mk mk--primary" /> }}
          />
        </h1>
        <p className="home-hero__description">{t('landing.hero.description')}</p>
        <div className="home-hero__actions">
          <button type="button" onClick={onStart} className="btn btn--primary">
            {t('landing.hero.cta')}{' '}
            <span className="btn__arrow" aria-hidden="true">
              <FaArrowRight />
            </span>
          </button>
          <a href={`#${HOW_IT_WORKS_ID}`} className="btn btn--light">
            {t('landing.hero.howItWorks')}
          </a>
        </div>
        <ul className="home-hero__facts">
          {FACTS.map((fact) => (
            <li key={fact}>{t(`landing.hero.facts.${fact}`)}</li>
          ))}
        </ul>
      </div>

      <div className="home-hero__stage" ref={stageRef} aria-hidden="true">
        <img
          className="home-hero__float home-hero__float--right"
          style={depth(0.5)}
          src={HOME_CARDS[1].src}
          alt=""
          {...HOME_CARD_SIZE}
        />
        <img
          className="home-hero__float home-hero__float--left"
          style={depth(0.3)}
          src={HOME_CARDS[5].src}
          alt=""
          {...HOME_CARD_SIZE}
        />
        <div className="home-hero__phone">
          <div className="home-hero__screen">
            <div className="home-hero__notch" />
            <div className="home-hero__app-bar">
              <strong>{t('landing.hero.phoneTitle')}</strong>
              <span>24/24</span>
            </div>
            <div className="home-hero__progress" />
            <div className="home-hero__grid">
              {PHONE_CARDS.map((index) => (
                <img key={index} src={HOME_CARDS[index].src} alt="" {...HOME_CARD_SIZE} />
              ))}
            </div>
          </div>
        </div>
        <div className="chip chip--float home-hero__chip home-hero__chip--photos" style={depth(0.2)}>
          <b className="chip__icon">
            <FaCamera />
          </b>
          <span>
            {t('landing.hero.chips.photos.title')}
            <small className="chip__note">{t('landing.hero.chips.photos.note')}</small>
          </span>
        </div>
        <div className="chip chip--float home-hero__chip home-hero__chip--pdf" style={depth(0.4)}>
          <b className="chip__icon">
            <FaCheck />
          </b>
          <span>
            {t('landing.hero.chips.pdf.title')}
            <small className="chip__note">{t('landing.hero.chips.pdf.note')}</small>
          </span>
        </div>
        <div className="chip chip--float home-hero__chip home-hero__chip--ai" style={depth(0.25)}>
          <b className="chip__icon">
            <FaMagic />
          </b>
          <span>
            {t('landing.hero.chips.ai.title')}
            <small className="chip__note">{t('landing.hero.chips.ai.note')}</small>
          </span>
        </div>
      </div>
    </header>
  );
};
