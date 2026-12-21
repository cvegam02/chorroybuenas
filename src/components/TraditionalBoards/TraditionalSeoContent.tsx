import { useTranslation } from 'react-i18next';
import type { FaqItem } from '../../utils/faqJsonLd';
import { FaqSection } from '../Faq/FaqSection';

const STEP_IDS = ['size', 'cards', 'print'] as const;
const FAQ_IDS = ['free', 'howMany', 'size', 'account', 'deck', 'why'] as const;

/**
 * Texto de P8 debajo de las herramientas (FEAT-53): cómo se crean los tableros, para qué sirven y preguntas
 * frecuentes con sus datos `FAQPage`. Es lo que lee Google para mostrar la página a quien busca crear o generar
 * tableros de lotería; va abajo para no estorbar a quien viene a armar.
 */
export const TraditionalSeoContent = () => {
  const { t } = useTranslation();
  const faqItems: FaqItem[] = FAQ_IDS.map((id) => ({
    question: t(`traditional.seo.faq.${id}.question`),
    answer: t(`traditional.seo.faq.${id}.answer`),
  }));

  return (
    <>
      <section className="home-section traditional-seo">
        <div className="home-wrap">
          <h2 className="home-heading traditional-seo__title">{t('traditional.seo.steps.title')}</h2>
          <ol className="traditional-seo__steps">
            {STEP_IDS.map((id, index) => (
              <li key={id} className="traditional-seo__step">
                <span className="traditional-seo__number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="traditional-seo__step-title">{t(`traditional.seo.steps.${id}.title`)}</h3>
                <p className="traditional-seo__text">{t(`traditional.seo.steps.${id}.description`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-band traditional-seo__about-band">
        <div className="home-band__inner traditional-seo__about">
          <h2 className="traditional-seo__about-title">{t('traditional.seo.about.title')}</h2>
          <p className="traditional-seo__about-text">{t('traditional.seo.about.text')}</p>
        </div>
      </section>

      <div className="home-wrap">
        <FaqSection title={t('traditional.seo.faq.title')} items={faqItems} variant="home" />
      </div>
    </>
  );
};
