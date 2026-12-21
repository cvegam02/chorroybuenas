import { Trans, useTranslation } from 'react-i18next';
import './LandingClosing.css';
import { FaArrowRight } from 'react-icons/fa';

interface LandingFinalCtaProps {
  onStart: () => void;
}

export const LandingFinalCta = ({ onStart }: LandingFinalCtaProps) => {
  const { t } = useTranslation();

  return (
    <section className="home-final">
      <h2 className="home-final__title reveal">
        <Trans i18nKey="landing.ctaSection.title" components={{ mko: <span className="mk mk--primary" /> }} />
      </h2>
      <p className="home-final__description reveal">{t('landing.ctaSection.description')}</p>
      <button type="button" onClick={onStart} className="btn btn--primary reveal">
        {t('landing.hero.cta')}{' '}
        <span className="btn__arrow" aria-hidden="true">
          <FaArrowRight />
        </span>
      </button>
    </section>
  );
};
