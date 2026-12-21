import { useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { useCardVoice } from '../../hooks/useCardVoice';
import { HOME_CARDS, HOME_CARD_SIZE } from './homeCards';
import './LandingGame.css';

/** Orden fijo del tablero: igual en la página pre-generada y en el navegador. */
const BOARD = [3, 0, 6, 1, 7, 4, 2, 5];

const shuffled = (items: readonly number[]): number[] => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

interface GameState {
  /** Cartas que faltan por cantar; vacía al empezar y al terminar una partida. */
  deck: number[];
  hits: number[];
  called: number | null;
  calls: number;
}

const START: GameState = { deck: [], hits: [], called: null, calls: 0 };

/** «¡Se va y se corre!»: el visitante canta cartas y caen los frijoles hasta llenar el tablero. */
export const LandingGame = () => {
  const { t } = useTranslation();
  const [game, setGame] = useState<GameState>(START);
  // Copia al día de la partida: aunque se toque el botón muy rápido, cada canto parte del último.
  const gameRef = useRef(game);
  const { say } = useCardVoice();
  const { hits, called, calls } = game;
  const won = hits.length === BOARD.length;

  // Se canta en voz alta, con la misma voz del cantador de la app (FEAT-55): el toque deja hablar al celular.
  const sing = () => {
    const current = gameRef.current;
    const fresh = current.deck.length === 0;
    const pile = fresh ? shuffled(BOARD) : current.deck;
    const card = pile[pile.length - 1];
    const next: GameState = {
      deck: pile.slice(0, -1),
      hits: [...(fresh ? [] : current.hits), card],
      called: card,
      calls: current.calls + 1,
    };
    gameRef.current = next;
    setGame(next);
    say(HOME_CARDS[card].name);
  };

  return (
    <section className="home-band home-game">
      <div className="home-band__inner home-game__inner">
        <div className="reveal">
          <h2 className="home-game__title">
            <Trans i18nKey="landing.game.title" components={{ mk: <span className="mk" /> }} />
          </h2>
          <p className="home-game__description">{t('landing.game.description')}</p>
          <div className="home-game__caller">
            <div key={calls} className={`home-game__called${called === null ? '' : ' home-game__called--shown'}`}>
              {called !== null && <img src={HOME_CARDS[called].src} alt={HOME_CARDS[called].name} {...HOME_CARD_SIZE} />}
            </div>
            <div>
              <button type="button" className="btn btn--dark" onClick={sing}>
                {t('landing.game.sing')}
              </button>
              {won && <div className="home-game__win">{t('landing.game.win')}</div>}
            </div>
          </div>
          <p className="home-sr-only" aria-live="polite">
            {called !== null && t('landing.game.called', { name: HOME_CARDS[called].name })}
            {won && ` ${t('landing.game.win')}`}
          </p>
        </div>
        <ul className="home-game__board reveal" aria-label={t('landing.game.boardLabel')}>
          {BOARD.map((card) => (
            <li key={card} className={hits.includes(card) ? 'home-game__cell--hit' : undefined}>
              <img src={HOME_CARDS[card].src} alt={HOME_CARDS[card].name} loading="lazy" {...HOME_CARD_SIZE} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
