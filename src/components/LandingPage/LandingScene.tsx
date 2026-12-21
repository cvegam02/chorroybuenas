import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { prefersReducedMotion, subscribeToScrollFrames } from './homeMotion';
import './LandingScene.css';

/** Foto de la mesa de juego, con la imagen moviéndose más lento que la página. */
export const LandingScene = () => {
  const { t } = useTranslation();
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || prefersReducedMotion()) return;
    return subscribeToScrollFrames(() => {
      const box = frame.getBoundingClientRect();
      const progress = 1 - (box.top + box.height) / (window.innerHeight + box.height);
      frame.style.setProperty('--scene-shift', `${Math.min(Math.max(progress, 0), 1) * -16}%`);
    });
  }, []);

  return (
    <figure className="home-scene reveal" ref={frameRef}>
      <img
        className="home-scene__image"
        src="/media/inicio/mesa-loteria.jpg"
        alt={t('landing.scene.imageAlt')}
        width={1200}
        height={800}
        loading="lazy"
      />
      <figcaption className="home-scene__caption">
        <strong>{t('landing.scene.title')}</strong>
        <span>{t('landing.scene.description')}</span>
      </figcaption>
    </figure>
  );
};
