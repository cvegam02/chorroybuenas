import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './LandingPage.css';
import './LandingHome.css';
import './LandingAboutFaq.css';
import { LandingAbout } from './LandingAbout';
import { LandingAiDemo } from './LandingAiDemo';
import { LandingFaq } from './LandingFaq';
import { LandingFinalCta } from './LandingFinalCta';
import { LandingGame } from './LandingGame';
import { LandingHero } from './LandingHero';
import { LandingOccasions } from './LandingOccasions';
import { LandingPaths } from './LandingPaths';
import { LandingScene } from './LandingScene';
import { LandingTour } from './LandingTour';
import { revealOnScroll } from './homeMotion';
import { useLandingPrices } from './useLandingPrices';
import { OfferBannerSlot } from '../OfferBanner/OfferBannerSlot';

interface LandingPageProps {
  onStart: () => void;
}

/** Lleva a la sección que pide la dirección (`/#que-es`), también al llegar desde otra página. */
const useScrollToHash = () => {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);
};

/** Inicio (P1), rediseñado en FEAT-68 (US R2): «Producto al frente». */
export const LandingPage = ({ onStart }: LandingPageProps) => {
  const prices = useLandingPrices();
  const rootRef = useRef<HTMLElement>(null);
  useScrollToHash();

  useEffect(() => {
    const root = rootRef.current;
    return root ? revealOnScroll(root) : undefined;
  }, []);

  return (
    <main className="landing-page home" ref={rootRef}>
      <OfferBannerSlot placement="home" />
      <div className="home-wrap">
        <LandingHero onStart={onStart} />
        <LandingScene />
        <LandingTour />
      </div>
      <LandingAiDemo aiPrice={prices.aiPrice} />
      <LandingGame />
      <div className="home-wrap">
        <LandingPaths themedPrice={prices.themedPrice} />
        <LandingOccasions />
        <section className="home-section home-section--flush home-about">
          <LandingAbout />
          <LandingFaq aiPrice={prices.aiPrice} />
        </section>
        <LandingFinalCta onStart={onStart} />
      </div>
    </main>
  );
};
