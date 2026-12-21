import { useTranslation } from 'react-i18next';
import { FaCheck, FaCoins } from 'react-icons/fa';

const MEDIA = '/media/beneficios';

// Los nombres van impresos en las cartas, así que no se traducen.
const PAIRS = [
  { id: 'chata', name: 'La Chata', before: 'antes-la-chata.jpg', after: 'ia-la-chata.jpg' },
  { id: 'vaquero', name: 'El Vaquero', before: 'antes-el-vaquero.jpg', after: 'galeria/carta-02.jpg' },
  { id: 'consentida', name: 'La Consentida', before: 'antes-la-consentida.jpg', after: 'galeria/carta-03.jpg' },
  { id: 'payasita', name: 'La Payasita', before: 'antes-la-payasita.jpg', after: 'galeria/carta-06.jpg' },
] as const;

const GALLERY = ['La Jefita', 'El Vaquero', 'La Consentida', 'El Michi', 'Los Abuelos', 'La Payasita'] as const;

const STEPS = ['step1', 'step2', 'step3'] as const;

const ACCOUNT_BENEFITS = ['saved', 'devices', 'tokens'] as const;

/** Muestra de «Mis loterías» (U1) en el bloque de la cuenta: sus cartas son las de la galería. */
const PREVIEW_TOKENS = 5;
const PREVIEW_SETS = [
  { id: 'posada', cards: [1, 2, 3], count: 16, status: 'statusReady' },
  { id: 'birthday', cards: [4, 5, 6], count: 12, status: 'statusMissingBoards' },
] as const;

export const BenefitsBeforeAfter = () => {
  const { t } = useTranslation();
  return (
    <section className="home-section benefits-pairs">
      <div className="benefits-section-header reveal">
        <h2 className="home-heading">{t('landing.benefitsPage.beforeAfter.title')}</h2>
        <p className="benefits-section-header__text">{t('landing.benefitsPage.beforeAfter.subtitle')}</p>
      </div>
      <ul className="benefits-pairs__list">
        {PAIRS.map(({ id, name, before, after }) => (
          <li key={id} className="benefits-pairs__pair reveal">
            <figure className="benefits-pairs__side benefits-pairs__side--before">
              <img
                className="benefits-pairs__image"
                src={`${MEDIA}/${before}`}
                alt={t(`landing.benefitsPage.beforeAfter.${id}`)}
                width={300}
                height={400}
                loading="lazy"
              />
              <figcaption className="benefits-pairs__tag">{t('landing.benefitsPage.beforeAfter.before')}</figcaption>
            </figure>
            <figure className="benefits-pairs__side benefits-pairs__side--after">
              <img
                className="benefits-pairs__image"
                src={`${MEDIA}/${after}`}
                alt={t('landing.benefitsPage.gallery.cardAlt', { name })}
                width={300}
                height={450}
                loading="lazy"
              />
              <figcaption className="benefits-pairs__tag benefits-pairs__tag--after">
                {t('landing.benefitsPage.beforeAfter.after')}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
};

/** `welcomeTokens`: tokens de regalo de una cuenta nueva; sin ellos el paso 1 no promete regalo. */
export const BenefitsHow = ({ welcomeTokens }: { welcomeTokens: number | null }) => {
  const { t } = useTranslation();
  return (
    <section className="home-band benefits-how">
      <div className="benefits-how__inner">
        <h2 className="home-heading benefits-how__title reveal">{t('landing.benefitsPage.how.title')}</h2>
        <ol className="benefits-how__list">
          {STEPS.map((id, index) => (
            <li key={id} className="benefits-how__step reveal">
              <span className="benefits-how__number" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="benefits-how__step-title">{t(`landing.benefitsPage.how.${id}.title`)}</h3>
              <p className="benefits-how__description">
                {t(`landing.benefitsPage.how.${id}.description`)}
                {id === 'step1' && welcomeTokens !== null && (
                  <> {t('landing.benefitsPage.how.step1.gift', { count: welcomeTokens })}</>
                )}
              </p>
            </li>
          ))}
        </ol>
        <p className="benefits-how__note reveal">{t('landing.benefitsPage.how.note')}</p>
      </div>
    </section>
  );
};

export const BenefitsGallery = () => {
  const { t } = useTranslation();
  return (
    <section className="home-section home-section--flush benefits-gallery">
      <div className="benefits-section-header reveal">
        <h2 className="home-heading">{t('landing.benefitsPage.gallery.title')}</h2>
        <p className="benefits-section-header__text">{t('landing.benefitsPage.gallery.subtitle')}</p>
      </div>
      <ul className="benefits-gallery__row reveal" tabIndex={0} aria-label={t('landing.benefitsPage.gallery.rowLabel')}>
        {GALLERY.map((name, index) => (
          <li key={name} className="benefits-gallery__item">
            <img
              className="benefits-gallery__card"
              src={`${MEDIA}/galeria/carta-${String(index + 1).padStart(2, '0')}.jpg`}
              alt={t('landing.benefitsPage.gallery.cardAlt', { name })}
              width={170}
              height={255}
              loading="lazy"
            />
          </li>
        ))}
      </ul>
    </section>
  );
};

/** Lo que da la cuenta: los tres puntos y, al lado, cómo se ve «Mis loterías» en Mi cuenta (decisión 17). */
export const BenefitsAccount = () => {
  const { t } = useTranslation();
  return (
    <section className="home-band benefits-account">
      <div className="home-band__inner">
        <div className="reveal">
          <h2 className="benefits-account__title">{t('landing.benefitsPage.account.title')}</h2>
          <ul className="benefits-account__list">
            {ACCOUNT_BENEFITS.map((id) => (
              <li key={id} className="benefits-account__item">
                <FaCheck className="benefits-account__check" aria-hidden="true" />
                <div>
                  <h3 className="benefits-account__item-title">{t(`landing.benefitsPage.account.${id}.title`)}</h3>
                  <p className="benefits-account__description">{t(`landing.benefitsPage.account.${id}.description`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="benefits-account__preview reveal" aria-hidden="true">
          <div className="benefits-account__preview-header">
            <span className="benefits-account__preview-title">
              {t('dashboard.loterias.title')}
              <span className="benefits-account__preview-count">{PREVIEW_SETS.length}</span>
            </span>
            <span className="benefits-account__tokens">
              <FaCoins />
              <b>{PREVIEW_TOKENS}</b> {t('dashboard.header.photos', { count: PREVIEW_TOKENS })}
            </span>
          </div>
          <ul className="benefits-account__sets">
            {PREVIEW_SETS.map(({ id, cards, count, status }) => (
              <li key={id} className="benefits-account__set">
                <span className="benefits-account__fan">
                  {cards.map((card) => (
                    <img
                      key={card}
                      src={`${MEDIA}/galeria/carta-${String(card).padStart(2, '0')}.jpg`}
                      alt=""
                      width={170}
                      height={255}
                      loading="lazy"
                    />
                  ))}
                </span>
                <span className="benefits-account__set-text">
                  <b className="benefits-account__set-name">{t(`landing.benefitsPage.account.preview.${id}`)}</b>
                  <span className="benefits-account__set-meta">
                    {t('dashboard.loterias.typeClassic')} · {t('dashboard.loterias.cards', { count })}
                  </span>
                  <span className={`benefits-account__status benefits-account__status--${status}`}>
                    {t(`dashboard.loterias.${status}`)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
