import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { prefersReducedMotion } from './homeMotion';
import './LandingAiDemo.css';
import { FaArrowRight } from 'react-icons/fa';

interface LandingAiDemoProps {
  /** Precio de un token, ya escrito; sin él no se muestra la cifra. */
  aiPrice: string | null;
}

type DemoState = 'photo' | 'creating' | 'ai';

interface Spark {
  id: number;
  x: number;
  y: number;
}

const PHOTO = { src: '/media/beneficios/antes-la-chata.jpg', width: 600, height: 800 };
const AI_CARD = { src: '/media/beneficios/ia-la-chata.jpg', width: 400, height: 600 };
/** La demo tarda 3 segundos; en la lotería de verdad puede tardar hasta un minuto. */
const DEMO_DELAY_MS = 3000;
const SPARK_COUNT = 18;
const SPARK_LIFE_MS = 900;

/** «De foto a carta ilustrada»: demo del botón «Transformar con IA» y lo que cuesta. No llama a la IA. */
export const LandingAiDemo = ({ aiPrice }: LandingAiDemoProps) => {
  const { t } = useTranslation();
  const [state, setState] = useState<DemoState>('photo');
  const [reveals, setReveals] = useState(0);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const later = (callback: () => void, delay: number) => {
    timers.current.push(window.setTimeout(callback, delay));
  };

  const handleClick = () => {
    if (state === 'ai') {
      setState('photo');
      return;
    }
    setState('creating');
    later(() => {
      setState('ai');
      setReveals((count) => count + 1);
      if (prefersReducedMotion()) return;
      const burst = Date.now();
      setSparks(
        Array.from({ length: SPARK_COUNT }, (_, index) => ({
          id: burst + index,
          x: (Math.random() - 0.5) * 420,
          y: (Math.random() - 0.5) * 420,
        }))
      );
      later(() => setSparks([]), SPARK_LIFE_MS);
    }, DEMO_DELAY_MS);
  };

  const image = state === 'ai' ? AI_CARD : PHOTO;

  return (
    <section className="home-band home-ai">
      <div className="home-band__inner">
        <div className="reveal">
          <span className="pill">
            <b className="pill__mark home-ai__mark">{t('landing.ai.badge')}</b> {t('landing.ai.badgeText')}
          </span>
          <h2 className="home-ai__title">
            <Trans i18nKey="landing.ai.title" components={{ mk: <span className="mk" /> }} />
          </h2>
          <p className="home-ai__description">{t('landing.ai.description')}</p>
          <ul className="home-ai__prices">
            <li>
              <b>{t('landing.ai.tokenPerPhoto.value')}</b>
              {t('landing.ai.tokenPerPhoto.label')}
            </li>
            {aiPrice && (
              <li>
                <b>{t('landing.ai.price.value', { price: aiPrice })}</b>
                {t('landing.ai.price.label')}
              </li>
            )}
            <li>
              <b>{t('landing.ai.minimum.value')}</b>
              {t('landing.ai.minimum.label')}
            </li>
          </ul>
          <Link to="/beneficios" className="btn btn--light">
            {t('landing.ai.cta')}{' '}
            <span className="btn__arrow" aria-hidden="true">
              <FaArrowRight />
            </span>
          </Link>
        </div>

        <div className="home-ai__demo reveal">
          <div key={reveals} className={`home-ai__card${state === 'ai' && reveals > 0 ? ' home-ai__card--pop' : ''}`}>
            <img
              className={state === 'creating' ? 'home-ai__image--busy' : undefined}
              src={image.src}
              alt={state === 'ai' ? t('landing.ai.cardAlt') : t('landing.ai.photoAlt')}
              width={image.width}
              height={image.height}
              loading="lazy"
            />
            {state === 'creating' && (
              <div className="home-ai__creating" role="status">
                <i className="home-ai__spinner" aria-hidden="true" />
                <strong>{t('landing.ai.creating')}</strong>
                <span>{t('landing.ai.creatingTime')}</span>
              </div>
            )}
            {state === 'ai' && <span className="home-ai__tag">✨ {t('landing.ai.tag')}</span>}
          </div>
          {sparks.map((spark) => (
            <i
              key={spark.id}
              className="home-ai__spark"
              aria-hidden="true"
              style={{ '--spark-x': `${spark.x}px`, '--spark-y': `${spark.y}px` } as CSSProperties}
            />
          ))}
          <button type="button" className="home-ai__button" onClick={handleClick} disabled={state === 'creating'}>
            {state === 'ai' ? t('landing.ai.revert') : `✨ ${t('landing.ai.transform')}`}
          </button>
          <small className="home-ai__note">{t('landing.ai.demoNote')}</small>
        </div>
      </div>
    </section>
  );
};
