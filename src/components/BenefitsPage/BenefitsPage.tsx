import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaArrowRight } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import { useWelcomeTokens } from '../../hooks/useWelcomeTokens';
import type { FaqItem } from '../../utils/faqJsonLd';
import { AuthChoice } from '../Auth/AuthChoice';
import { EmailAuthModal } from '../Auth/EmailAuthModal';
import { FaqSection } from '../Faq/FaqSection';
import { PromoVideo } from '../LandingPage/PromoVideo';
import { revealOnScroll } from '../LandingPage/homeMotion';
import { BenefitsCost } from './BenefitsCost';
import { BenefitsAccount, BenefitsBeforeAfter, BenefitsGallery, BenefitsHow } from './BenefitsSections';
import '../LandingPage/LandingPage.css';
import '../LandingPage/LandingHome.css';
import '../LandingPage/LandingAboutFaq.css';
import '../LandingPage/LandingClosing.css';
import './BenefitsPage.css';

const FAQ_IDS = ['needAi', 'badResult', 'pay', 'privacy', 'notAllowed'] as const;

/** P2 Beneficios (FEAT-33, US A2): qué se gana con una cuenta y cómo queda una foto con IA. Rediseño: FEAT-68, US R3. */
const BenefitsPage = () => {
  const { t } = useTranslation();
  const { user, isLoading } = useAuth();
  const welcomeTokens = useWelcomeTokens();
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const isLoggedIn = !isLoading && !!user;
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const root = rootRef.current;
    return root ? revealOnScroll(root) : undefined;
  }, []);

  const arrow = (
    <span className="btn__arrow" aria-hidden="true">
      <FaArrowRight />
    </span>
  );

  const faqItems: FaqItem[] = FAQ_IDS.map((id) => ({
    question: t(`landing.benefitsPage.faq.${id}.question`),
    answer: t(`landing.benefitsPage.faq.${id}.answer`),
    ...(id === 'privacy' && { linkLabel: t('landing.benefitsPage.faq.privacy.linkLabel'), linkTo: '/privacidad' }),
  }));

  return (
    <main className="landing-page home benefits" ref={rootRef}>
      <div className="home-wrap">
        <header className="benefits-hero">
          <div className="benefits-hero__content">
            {!isLoggedIn && welcomeTokens !== null && (
              <span className="pill benefits-hero__badge">{t('landing.benefitsPage.hero.badge', { count: welcomeTokens })}</span>
            )}
            <h1 className="benefits-hero__title">
              {t('landing.benefitsPage.hero.titleBefore')}{' '}
              <span className="mk">{t('landing.benefitsPage.hero.titleHighlight')}</span>{' '}
              {t('landing.benefitsPage.hero.titleAfter')}
            </h1>
            <p className="benefits-hero__description">{t('landing.benefitsPage.hero.description')}</p>
            {isLoggedIn ? (
              <div className="benefits-hero__actions">
                <Link to="/cards" className="btn btn--primary">
                  {t('landing.benefitsPage.hero.create')} {arrow}
                </Link>
                <Link to="/comprar-tokens" className="btn btn--light">
                  {t('landing.benefitsPage.hero.buyTokens')}
                </Link>
              </div>
            ) : (
              <AuthChoice tone="onLight" />
            )}
            <span className="benefits-hero__note">{t('landing.benefitsPage.hero.freeNote')}</span>
          </div>
          <div className="benefits-hero__media">
            <PromoVideo name="hero-cartas" alt={t('landing.benefitsPage.hero.videoAlt')} className="benefits-hero__video" />
          </div>
        </header>

        <BenefitsBeforeAfter />
      </div>
      <BenefitsHow welcomeTokens={welcomeTokens} />
      <div className="home-wrap">
        <BenefitsCost welcomeTokens={welcomeTokens} />
        <BenefitsGallery />
      </div>
      <BenefitsAccount />
      <div className="home-wrap">
        <FaqSection title={t('landing.benefitsPage.faq.title')} items={faqItems} openFirst variant="home" />

        <section className="home-final">
          {isLoggedIn ? (
            <>
              <h2 className="home-final__title reveal">{t('landing.benefitsPage.cta.loggedTitle')}</h2>
              <p className="home-final__description reveal">{t('landing.benefitsPage.cta.loggedDescription')}</p>
              <Link to="/comprar-tokens" className="btn btn--primary reveal">
                {t('landing.benefitsPage.cta.loggedButton')} {arrow}
              </Link>
            </>
          ) : (
            <>
              <h2 className="home-final__title reveal">
                {welcomeTokens !== null
                  ? t('landing.benefitsPage.cta.title', { count: welcomeTokens })
                  : t('landing.benefitsPage.cta.titleNoGift')}
              </h2>
              <p className="home-final__description reveal">
                {welcomeTokens !== null
                  ? t('landing.benefitsPage.cta.description', { count: welcomeTokens })
                  : t('landing.benefitsPage.cta.descriptionNoGift')}
              </p>
              <button type="button" className="btn btn--primary reveal" onClick={() => setIsSignUpOpen(true)}>
                {t('landing.benefitsPage.cta.button')} {arrow}
              </button>
            </>
          )}
        </section>
      </div>

      <EmailAuthModal isOpen={isSignUpOpen} onClose={() => setIsSignUpOpen(false)} initialMode="signup" />
    </main>
  );
};

export default BenefitsPage;
