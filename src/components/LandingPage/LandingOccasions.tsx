import { Trans, useTranslation } from 'react-i18next';
import './LandingOccasions.css';

const OCCASIONS = [
  { id: 'babyShower', image: 'baby-shower' },
  { id: 'family', image: 'familia' },
  { id: 'office', image: 'oficina' },
  { id: 'friends', image: 'amigos' },
  { id: 'kids', image: 'ninos' },
  { id: 'party', image: 'fiesta' },
] as const;

/** Para qué se juega: seis ocasiones, cada una con una escena de su evento de fondo y un tinte de color. */
export const LandingOccasions = () => {
  const { t } = useTranslation();

  return (
    <section className="home-section home-section--flush" aria-labelledby="home-occasions-title">
      <div className="home-occasions__header reveal">
        <h2 id="home-occasions-title" className="home-heading home-occasions__title">
          <Trans i18nKey="landing.occasions.title" components={{ mk: <span className="mk" /> }} />
        </h2>
        <p className="home-occasions__subtitle">{t('landing.occasions.subtitle')}</p>
      </div>
      <ul className="home-occasions">
        {OCCASIONS.map(({ id, image }) => (
          <li key={id} className={`home-occasions__item home-occasions__item--${id} reveal`}>
            <img
              className="home-occasions__image"
              src={`/media/inicio/ocasiones/ocasion-${image}.jpg`}
              alt=""
              width={960}
              height={536}
              loading="lazy"
              decoding="async"
            />
            <h3 className="home-occasions__name">{t(`landing.occasions.${id}.name`)}</h3>
            <p className="home-occasions__description">{t(`landing.occasions.${id}.description`)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};
