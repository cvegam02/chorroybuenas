import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import type { LandingPrices } from './useLandingPrices';
import './LandingPaths.css';
import { FaArrowRight } from 'react-icons/fa';

const THEMED_FAN = ['/media/tematicas/halloween-01.jpg', '/media/tematicas/halloween-02.jpg', '/media/tematicas/halloween-03.jpg'];
const BOARDS_FAN = [
  '/media/loteria-tradicional/pantalla/01.jpg',
  '/media/loteria-tradicional/pantalla/02.jpg',
  '/media/loteria-tradicional/pantalla/03.jpg',
];

interface FanProps {
  images: readonly string[];
  width: number;
  height: number;
}

const Fan = ({ images, width, height }: FanProps) => (
  <div className="home-paths__fan" aria-hidden="true">
    {images.map((src) => (
      <img key={src} src={src} alt="" width={width} height={height} loading="lazy" />
    ))}
  </div>
);

/** Las otras formas de tener una lotería: comprar una temática o, gratis, armar tus tableros de la suerte (FEAT-53). */
export const LandingPaths = ({ themedPrice }: Pick<LandingPrices, 'themedPrice'>) => {
  const { t } = useTranslation();

  return (
    <section className="home-section" aria-labelledby="home-paths-title">
      <h2 id="home-paths-title" className="home-heading reveal">
        <Trans i18nKey="landing.paths.title" components={{ mk: <span className="mk" /> }} />
      </h2>
      <div className="home-paths">
        <Link to="/tematicas" className="home-paths__card home-paths__card--themed reveal">
          <div>
            <h3 className="home-paths__title">{t('landing.paths.themed.title')}</h3>
            <p className="home-paths__description">{t('landing.paths.themed.description')}</p>
          </div>
          <Fan images={THEMED_FAN} width={400} height={600} />
          <div className="home-paths__footer">
            {themedPrice && (
              <span className="home-paths__price">{t('landing.paths.themed.price', { price: themedPrice })}</span>
            )}
            <span className="btn btn--primary btn--small">
              {t('landing.paths.themed.cta')}{' '}
              <span className="btn__arrow" aria-hidden="true">
                <FaArrowRight />
              </span>
            </span>
          </div>
        </Link>

        <Link to="/arma-tus-tableros" className="home-paths__card home-paths__card--boards reveal">
          <div>
            <h3 className="home-paths__title">{t('landing.paths.boards.title')}</h3>
            <p className="home-paths__description">{t('landing.paths.boards.description')}</p>
          </div>
          <Fan images={BOARDS_FAN} width={240} height={380} />
          <div className="home-paths__footer">
            <span className="home-paths__price">{t('landing.paths.boards.price')}</span>
            <span className="btn btn--dark btn--small">
              {t('landing.paths.boards.cta')}{' '}
              <span className="btn__arrow" aria-hidden="true">
                <FaArrowRight />
              </span>
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
};
