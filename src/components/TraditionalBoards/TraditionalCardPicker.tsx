import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaExchangeAlt, FaLock, FaLockOpen, FaTimes } from 'react-icons/fa';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { usePageScrollLock } from '../../hooks/usePageScrollLock';
import { TRADITIONAL_DECK } from '../../utils/traditionalDeck';
import { traditionalCardImage, type TraditionalCell } from '../../utils/traditionalBoards';

interface TraditionalCardPickerProps {
  boardNumber: number;
  cell: number;
  /** Las cartas del tablero, en el orden de sus casillas. */
  boardCards: readonly TraditionalCell[];
  /** Si la carta de la casilla está fijada (US A3). */
  isFixed: boolean;
  onChoose: (card: number) => void;
  onToggleFixed: () => void;
  onClose: () => void;
}

/**
 * Elegir la carta de una casilla tocándola (FEAT-53, US A2). Las que ya están en el tablero se marcan:
 * elegir una de ellas intercambia las dos casillas. Si la casilla ya tiene carta, primero sale un menú corto:
 * «Cambiar carta» (abre la baraja) o «Fijar carta» (US A3); si está fijada, solo «Quitar el fijado», para no
 * confundir las dos cosas (FEAT-68, US R10). Una casilla vacía abre directo la baraja.
 */
export const TraditionalCardPicker = ({
  boardNumber,
  cell,
  boardCards,
  isFixed,
  onChoose,
  onToggleFixed,
  onClose,
}: TraditionalCardPickerProps) => {
  const { t } = useTranslation();
  useEscapeKey(onClose);
  usePageScrollLock();
  const current = boardCards[cell];
  const [showDeck, setShowDeck] = useState(current === null);
  const title = t('traditional.picker.title', { cell: cell + 1, board: boardNumber });

  const toggleAndClose = () => {
    onToggleFixed();
    onClose();
  };

  return (
    <div
      className="traditional-picker__overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`traditional-picker${showDeck ? '' : ' traditional-picker--menu'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="traditional-picker-title"
      >
        <div className="traditional-picker__head">
          <h2 id="traditional-picker-title" className="traditional-picker__title">
            {title}
          </h2>
          <button
            type="button"
            className="traditional-picker__close"
            onClick={onClose}
            aria-label={t('common.close')}
            autoFocus
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>

        {!showDeck && current !== null ? (
          <div className="traditional-picker__menu">
            <div className="traditional-picker__current">
              <img
                className={`traditional-picker__current-card${isFixed ? ' traditional-picker__current-card--fixed' : ''}`}
                src={traditionalCardImage(current, 'screen')}
                alt=""
              />
              <p className="traditional-picker__current-name">
                {TRADITIONAL_DECK[current - 1]}
                {isFixed && <FaLock className="traditional-picker__current-lock" aria-hidden="true" />}
              </p>
            </div>
            <div className="traditional-picker__actions">
              {isFixed ? (
                <button type="button" className="traditional-picker__action" onClick={toggleAndClose}>
                  <FaLockOpen className="traditional-picker__action-icon" aria-hidden="true" />
                  <span className="traditional-picker__action-text">
                    <span className="traditional-picker__action-label">{t('traditional.picker.unfix')}</span>
                    <span className="traditional-picker__action-hint">{t('traditional.picker.unfixHint')}</span>
                  </span>
                </button>
              ) : (
                <>
                  <button type="button" className="traditional-picker__action" onClick={() => setShowDeck(true)}>
                    <FaExchangeAlt className="traditional-picker__action-icon" aria-hidden="true" />
                    <span className="traditional-picker__action-text">
                      <span className="traditional-picker__action-label">{t('traditional.picker.change')}</span>
                    </span>
                  </button>
                  <button type="button" className="traditional-picker__action" onClick={toggleAndClose}>
                    <FaLock className="traditional-picker__action-icon" aria-hidden="true" />
                    <span className="traditional-picker__action-text">
                      <span className="traditional-picker__action-label">{t('traditional.picker.fix')}</span>
                      <span className="traditional-picker__action-hint">{t('traditional.picker.fixHint')}</span>
                    </span>
                  </button>
                </>
              )}
              <button type="button" className="traditional-picker__cancel" onClick={onClose}>
                {t('common.cancel')}
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="traditional-picker__hint">{t('traditional.picker.hint')}</p>
            <ul className="traditional-picker__grid">
              {TRADITIONAL_DECK.map((name, i) => {
                const card = i + 1;
                const tag =
                  card === current
                    ? t('traditional.picker.here')
                    : boardCards.includes(card)
                      ? t('traditional.picker.onBoard')
                      : null;
                return (
                  <li key={name}>
                    <button
                      type="button"
                      className={`traditional-picker__card${card === current ? ' traditional-picker__card--current' : ''}`}
                      onClick={() => onChoose(card)}
                      aria-label={tag ? `${name} (${tag})` : name}
                    >
                      <img src={traditionalCardImage(card, 'screen')} alt="" loading="lazy" />
                      {tag && <span className="traditional-picker__tag">{tag}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};
