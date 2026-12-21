import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaArrowDown, FaArrowRight } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import { SeasonalRepository } from '../../repositories/SeasonalRepository';
import { TokenPricingRepository } from '../../repositories/TokenPricingRepository';
import type { FaqItem } from '../../utils/faqJsonLd';
import {
  groupCatalog,
  localizedText,
  type CatalogLoteria,
  type CatalogSeason,
} from '../../utils/seasonalCatalog';
import { FaqSection } from '../Faq/FaqSection';
import { revealOnScroll } from '../LandingPage/homeMotion';
import { ThemedCard } from './ThemedCard';
import '../LandingPage/LandingPage.css';
import '../LandingPage/LandingHome.css';
import '../LandingPage/LandingAboutFaq.css';
import './SeasonalCatalog.css';
import './SeasonalCatalogPage.css';

interface CatalogData {
  seasons: CatalogSeason[];
  loterias: CatalogLoteria[];
}

const SKELETON_CARDS = [0, 1, 2];
const CATALOG_ID = 'catalogo';

const STEPS = ['choose', 'buy', 'print'] as const;

const FAQ: { id: string; linkTo?: string }[] = [
  { id: 'receive' },
  { id: 'physical' },
  { id: 'pay' },
  { id: 'account' },
  { id: 'downloads' },
  { id: 'use', linkTo: '/como-se-juega' },
  { id: 'custom', linkTo: '/cards' },
];

// Abanico del héroe: cartas de la Lotería de Halloween, de izquierda a derecha.
const HERO_FAN = [
  { file: 'halloween-01.jpg', name: 'El Catrín' },
  { file: 'halloween-03.jpg', name: 'La Calavera' },
  { file: 'halloween-02.jpg', name: 'El Gato' },
] as const;

/** P5 Catálogo «Temáticas» (FEAT-17; rediseñado en FEAT-33, US A3, y en FEAT-68, US R8). */
export const SeasonalCatalog = () => {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [data, setData] = useState<CatalogData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [usdRate, setUsdRate] = useState<number | null>(null);
  const [ownedIds, setOwnedIds] = useState<string[]>([]);
  const rootRef = useRef<HTMLElement>(null);

  const language = i18n.language;
  const showUsd = language?.startsWith('en') ?? false;

  const load = useCallback(async () => {
    setIsLoading(true);
    const catalog = await SeasonalRepository.getCatalog();
    setLoadFailed(catalog === null);
    setData(catalog);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const root = rootRef.current;
    return root ? revealOnScroll(root) : undefined;
  }, []);

  // Si no se puede saber qué compró la cuenta, las tarjetas muestran el precio; el servidor no cobra dos veces.
  useEffect(() => {
    let cancelled = false;
    SeasonalRepository.getOwnedLoteriaIds().then((ids) => {
      if (!cancelled) setOwnedIds(ids ?? []);
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    if (!showUsd) return;
    let cancelled = false;
    TokenPricingRepository.getExchangeRateMxnUsd().then((rate) => {
      if (!cancelled) setUsdRate(rate);
    });
    return () => {
      cancelled = true;
    };
  }, [showUsd]);

  const groups = useMemo(() => (data ? groupCatalog(data.seasons, data.loterias, new Date()) : []), [data]);
  // Filtro por temática (FEAT-68, decisión 23): null es «Todas». Si la temática elegida ya no está, se ven todas.
  const [themeFilter, setThemeFilter] = useState<string | null>(null);
  const visibleGroups = groups.some(({ season }) => season.id === themeFilter)
    ? groups.filter(({ season }) => season.id === themeFilter)
    : groups;

  const faqItems: FaqItem[] = FAQ.map(({ id, linkTo }) => ({
    question: t(`seasonal.catalog.faq.${id}.q`),
    answer: t(`seasonal.catalog.faq.${id}.a`),
    ...(linkTo && { linkLabel: t(`seasonal.catalog.faq.${id}.link`), linkTo }),
  }));

  const renderLoteria = (loteria: CatalogLoteria, themeName: string) => (
    <li key={loteria.id}>
      <ThemedCard
        loteria={loteria}
        isOwned={ownedIds.includes(loteria.id)}
        usdRate={showUsd ? usdRate : null}
        themeName={themeName}
      />
    </li>
  );

  const seasonName = (season: CatalogSeason) => localizedText(season.name_es, season.name_en, language);
  const activeFilter = visibleGroups.length === 1 && groups.length > 1 ? visibleGroups[0].season.id : null;

  const renderCatalog = () => {
    if (isLoading) {
      return (
        <div className="seasonal-catalog__grid" role="status" aria-label={t('common.loading')}>
          {SKELETON_CARDS.map((index) => (
            <div key={index} className="seasonal-catalog__card seasonal-catalog__card--skeleton" aria-hidden="true">
              <div className="seasonal-catalog__cover" />
              <div className="seasonal-catalog__card-body">
                <div className="seasonal-catalog__skeleton-line" />
                <div className="seasonal-catalog__skeleton-line seasonal-catalog__skeleton-line--short" />
              </div>
            </div>
          ))}
        </div>
      );
    }
    if (loadFailed) {
      return (
        <div className="seasonal-catalog__notice" role="alert">
          <p>{t('seasonal.catalog.error')}</p>
          <button type="button" className="seasonal-catalog__button" onClick={load}>
            {t('seasonal.retry')}
          </button>
        </div>
      );
    }
    if (groups.length === 0) {
      return (
        <div className="seasonal-catalog__notice">
          <p>{t('seasonal.catalog.empty')}</p>
          <Link to="/cards" className="seasonal-catalog__button">
            {t('seasonal.catalog.emptyCta')}
          </Link>
        </div>
      );
    }
    return (
      <>
        {groups.length > 1 && (
          <div className="themed-filter" role="group" aria-label={t('seasonal.catalog.title')}>
            <button
              type="button"
              className="themed-filter__button"
              aria-pressed={activeFilter === null}
              onClick={() => setThemeFilter(null)}
            >
              {t('seasonal.catalog.filterAll')}
            </button>
            {groups.map(({ season }) => (
              <button
                key={season.id}
                type="button"
                className="themed-filter__button"
                aria-pressed={activeFilter === season.id}
                onClick={() => setThemeFilter(season.id)}
              >
                {seasonName(season)}
              </button>
            ))}
          </div>
        )}
        <ul className="themed-catalog__grid">
          {visibleGroups.flatMap(({ season, loterias }) =>
            loterias.map((loteria) => renderLoteria(loteria, seasonName(season))),
          )}
        </ul>
        {showUsd && <p className="seasonal-catalog__disclaimer">{t('buyTokens.disclaimerUsd')}</p>}
      </>
    );
  };

  return (
    <main className="landing-page home themed-page" ref={rootRef}>
      <div className="home-wrap">
        <header className="themed-hero">
          <div>
            <h1 className="themed-hero__title">
              {t('seasonal.catalog.title')}, <span className="mk">{t('seasonal.catalog.heroHighlight')}</span>
            </h1>
            <p className="themed-hero__description">{t('seasonal.catalog.subtitle')}</p>
            <ul className="themed-hero__tags">
              <li className="pill">{t('seasonal.catalog.tags.letter')}</li>
              <li className="pill">{t('seasonal.catalog.tags.noWatermark')}</li>
              <li className="pill">{t('seasonal.catalog.tags.instant')}</li>
            </ul>
            <a href={`#${CATALOG_ID}`} className="btn btn--primary">
              {t('seasonal.catalog.viewCatalog')}{' '}
              <span className="btn__arrow" aria-hidden="true">
                <FaArrowDown />
              </span>
            </a>
          </div>
          <div className="themed-hero__fan">
            {HERO_FAN.map(({ file, name }) => (
              <img
                key={file}
                className="themed-hero__fan-card"
                src={`/media/tematicas/${file}`}
                alt={t('seasonal.catalog.fanAlt', { name })}
                width={190}
                height={285}
              />
            ))}
          </div>
        </header>

        <section className="home-section themed-how" aria-labelledby="seasonal-how-title">
          <h2 id="seasonal-how-title" className="home-heading themed-how__title reveal">
            {t('seasonal.catalog.howTitle')}
          </h2>
          <ol className="themed-how__list">
            {STEPS.map((id, index) => (
              <li key={id} className="themed-how__step reveal">
                <span className="themed-how__number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="themed-how__step-title">{t(`seasonal.catalog.steps.${id}.title`)}</h3>
                <p className="themed-how__text">{t(`seasonal.catalog.steps.${id}.text`)}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section id={CATALOG_ID} className="themed-catalog" aria-labelledby="seasonal-catalog-title">
        <div className="home-wrap themed-catalog__inner">
          <h2 id="seasonal-catalog-title" className="home-sr-only">
            {t('seasonal.catalog.title')}
          </h2>
          {renderCatalog()}
        </div>
      </section>

      <div className="home-wrap">
        <section className="home-section themed-custom reveal">
          <div className="themed-custom__cards" aria-hidden="true">
            <img className="themed-custom__card" src="/media/inicio/cartas/carta-05.jpg" alt="" width={300} height={450} loading="lazy" />
            <img className="themed-custom__card" src="/media/inicio/cartas/carta-03.jpg" alt="" width={300} height={450} loading="lazy" />
          </div>
          <div className="themed-custom__text">
            <h2 className="themed-custom__title">{t('seasonal.catalog.custom.title')}</h2>
            <p className="themed-custom__description">{t('seasonal.catalog.custom.text')}</p>
            <Link to="/cards" className="btn btn--dark">
              {t('seasonal.catalog.custom.cta')}{' '}
              <span className="btn__arrow" aria-hidden="true">
                <FaArrowRight />
              </span>
            </Link>
          </div>
        </section>

        <FaqSection title={t('seasonal.catalog.faqTitle')} items={faqItems} variant="home" />
      </div>
    </main>
  );
};
