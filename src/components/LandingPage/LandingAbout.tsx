import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ABOUT_SECTION_ID } from './anchors';

const TOPICS = ['ai', 'google', 'content'] as const;

/**
 * Qué es el sitio, para qué usa la IA y Google, y qué contenido no se permite. Google la exige para
 * verificar el inicio de sesión (FEAT-22): tiene que leerse completa sin hacer clic.
 */
export const LandingAbout = () => {
  const { t } = useTranslation();

  return (
    <div id={ABOUT_SECTION_ID} className="home-about__intro reveal">
      <div className="home-about__header">
        <h2 className="home-heading home-about__title">{t('landing.about.title')}</h2>
        <p className="home-about__description">{t('landing.about.description')}</p>
      </div>
      <ul className="home-about__facts">
        {TOPICS.map((id) => (
          <li key={id} className="home-about__fact">
            <h3 className="home-about__fact-title">{t(`landing.about.${id}.title`)}</h3>
            <p className="home-about__fact-description">{t(`landing.about.${id}.description`)}</p>
          </li>
        ))}
      </ul>
      <p className="home-about__privacy">
        {t('landing.about.privacyPrefix')} <Link to="/privacidad">{t('landing.about.privacyLink')}</Link>.
      </p>
    </div>
  );
};
