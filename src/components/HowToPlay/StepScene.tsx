import { useTranslation } from 'react-i18next';
import { HOME_CARDS, HOME_CARD_SIZE } from '../LandingPage/homeCards';

export type StepId = 'deal' | 'draw' | 'mark' | 'shout';

/** Cartas de los tableritos de las escenas: dos tableros de 2 × 2 con las cartas 3D de inicio. */
const BOARDS = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
] as const;

const MiniBoard = ({ cards, beans = [] }: { cards: readonly number[]; beans?: readonly number[] }) => (
  <span className="step-scene__board">
    {cards.map((card) => (
      <span key={card} className="step-scene__cell">
        <img src={HOME_CARDS[card].src} alt="" loading="lazy" {...HOME_CARD_SIZE} />
        {beans.includes(card) && <i className="step-scene__bean" />}
      </span>
    ))}
  </span>
);

/**
 * Escenita animada de cada paso de «Paso a paso» (FEAT-68, decisión 19). Es adorno: el texto del paso ya lo dice.
 * Se mueve una vez al aparecer; sin movimiento, se ve directo en su estado final.
 */
export const StepScene = ({ id }: { id: StepId }) => {
  const { t } = useTranslation();
  return (
    <div className={`step-scene step-scene--${id}`} aria-hidden="true">
      {id === 'deal' &&
        BOARDS.map((cards, index) => (
          <span key={index} className="step-scene__dealt">
            <MiniBoard cards={cards} />
          </span>
        ))}
      {id === 'draw' && (
        <>
          <span className="step-scene__deck" />
          <img className="step-scene__drawn" src={HOME_CARDS[6].src} alt="" loading="lazy" {...HOME_CARD_SIZE} />
        </>
      )}
      {id === 'mark' && <MiniBoard cards={BOARDS[0]} beans={[2]} />}
      {id === 'shout' && (
        <>
          <MiniBoard cards={BOARDS[1]} beans={BOARDS[1]} />
          <span className="step-scene__shout">{t('landing.game.win')}</span>
        </>
      )}
    </div>
  );
};
