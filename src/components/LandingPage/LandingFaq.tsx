import { useTranslation } from 'react-i18next';
import { aiCostAnswerKey } from '../../utils/landingPrices';

interface LandingFaqProps {
  /** Precio de un token, ya escrito; sin él la respuesta del costo sale sin cifra. */
  aiPrice: string | null;
}

export const LandingFaq = ({ aiPrice }: LandingFaqProps) => {
  const { t } = useTranslation();

  const questions = [
    { id: 'free', answer: t('landing.faq.free.answer') },
    { id: 'aiCost', answer: t(aiCostAnswerKey(aiPrice), { price: aiPrice }) },
    { id: 'photos', answer: t('landing.faq.photos.answer') },
  ];

  return (
    <div className="home-faq reveal">
      <h2 className="home-faq__title">{t('landing.faq.title')}</h2>
      <div className="home-faq__list">
        {questions.map(({ id, answer }, index) => (
          <details key={id} className="home-faq__item" open={index === 0}>
            <summary className="home-faq__question">{t(`landing.faq.${id}.question`)}</summary>
            <p className="home-faq__answer">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
};
