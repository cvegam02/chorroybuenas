import { Link } from 'react-router-dom';
import { faqJsonLd, type FaqItem } from '../../utils/faqJsonLd';
import '../LandingPage/LandingPage.css';
import '../LandingPage/LandingFaq.css';

interface FaqSectionProps {
  title: string;
  items: readonly FaqItem[];
  /** La primera pregunta llega abierta. */
  openFirst?: boolean;
  /** «home»: el estilo del rediseño (FEAT-68), título a la izquierda y preguntas a la derecha; va dentro de `.home`. */
  variant?: 'classic' | 'home';
}

// Dentro de <script> no puede aparecer «</script»: el «<» viaja escapado.
const toScriptText = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

/**
 * Preguntas frecuentes con `<details>`, que Google sí lee, y sus datos `FAQPage`, que salen de los
 * mismos textos que se ven.
 */
export const FaqSection = ({ title, items, openFirst = false, variant = 'classic' }: FaqSectionProps) => {
  const jsonLd = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toScriptText(faqJsonLd(items)) }} />;
  const answer = (item: FaqItem) => (
    <>
      {item.answer}
      {item.linkLabel && item.linkTo && (
        <>
          {' '}
          <Link to={item.linkTo}>{item.linkLabel}</Link>.
        </>
      )}
    </>
  );

  if (variant === 'home') {
    return (
      <section className="home-faq home-faq--page reveal">
        <h2 className="home-faq__title">{title}</h2>
        <div className="home-faq__list">
          {items.map((item, index) => (
            <details key={item.question} className="home-faq__item" open={openFirst && index === 0}>
              <summary className="home-faq__question">{item.question}</summary>
              <p className="home-faq__answer">{answer(item)}</p>
            </details>
          ))}
        </div>
        {jsonLd}
      </section>
    );
  }

  return (
    <section className="landing-faq">
      <h2 className="landing-section__title landing-faq__title">{title}</h2>
      {items.map((item, index) => (
        <details key={item.question} className="landing-faq__item" open={openFirst && index === 0}>
          <summary className="landing-faq__question">{item.question}</summary>
          <p className="landing-faq__answer">{answer(item)}</p>
        </details>
      ))}
      {jsonLd}
    </section>
  );
};
