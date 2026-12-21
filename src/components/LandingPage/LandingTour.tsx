import { useEffect, useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import './LandingTour.css';

const STEPS = [
  { id: 'step1', image: '/media/inicio/paso-1-fotos.png', width: 520, height: 420 },
  { id: 'step2', image: '/media/inicio/paso-2-tablero.jpg', width: 664, height: 940 },
  { id: 'step3', image: '/media/inicio/paso-3-baraja.jpg', width: 664, height: 940 },
] as const;

/** Igual al corte de `LandingTour.css`. */
const MOBILE_QUERY = '(max-width: 900px)';

/** Ancla del botón «Cómo funciona» del héroe. */
export const HOW_IT_WORKS_ID = 'como-funciona';

/**
 * Los tres pasos: el celular se queda fijo mientras bajas, y al llegar a cada paso cambian su pantalla y el
 * color de fondo (FEAT-68, decisión 5).
 */
export const LandingTour = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  const triggerRefs = useRef<(HTMLDivElement | null)[]>([]);

  // En computadora los pasos están fijos junto al celular y unas marcas invisibles miden el avance; en celular
  // los pasos bajan con la página y se miden ellos mismos.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const mobile = window.matchMedia(MOBILE_QUERY);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        }),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    const observe = () => {
      observer.disconnect();
      const targets = mobile.matches ? stepRefs.current : triggerRefs.current;
      targets.forEach((target) => target && observer.observe(target));
    };
    observe();
    mobile.addEventListener('change', observe);
    return () => {
      mobile.removeEventListener('change', observe);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="home-tour" id={HOW_IT_WORKS_ID} aria-labelledby="home-tour-title">
      <h2 id="home-tour-title" className="home-heading home-tour__heading reveal">
        <Trans i18nKey="landing.steps.title" components={{ mk: <span className="mk" /> }} />
      </h2>
      <div className="home-tour__body">
        <div className="home-tour__aside">
          {/* En computadora: los tres pasos a la vista, con el actual encendido. */}
          <ol className="home-tour__rail" aria-hidden="true">
            {STEPS.map(({ id }, index) => (
              <li key={id} className={index === active ? 'home-tour__rail-item--active' : undefined}>
                {t(`landing.steps.${id}.title`)}
              </li>
            ))}
          </ol>
          <ol className="home-tour__steps">
            {STEPS.map(({ id }, index) => (
              <li
                key={id}
                ref={(element) => {
                  stepRefs.current[index] = element;
                }}
                data-step={index}
                className={`home-tour__step${index === active ? ' home-tour__step--active' : ''}`}
              >
                <div className="home-tour__card">
                  <span className="home-tour__big-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="home-tour__number">{t('landing.steps.step', { number: index + 1 })}</span>
                  <h3 className="home-tour__title">{t(`landing.steps.${id}.title`)}</h3>
                  <p className="home-tour__description">{t(`landing.steps.${id}.description`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className={`home-tour__stage home-tour__stage--${active}`} aria-hidden="true">
          <div className="home-tour__phone">
            <div className="home-tour__screen">
              {STEPS.map(({ id, image, width, height }, index) => (
                <img
                  key={id}
                  className={index === active ? 'home-tour__shot--active' : undefined}
                  src={image}
                  alt=""
                  width={width}
                  height={height}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>
        <div className="home-tour__triggers" aria-hidden="true">
          {STEPS.map(({ id }, index) => (
            <div
              key={id}
              ref={(element) => {
                triggerRefs.current[index] = element;
              }}
              data-step={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
