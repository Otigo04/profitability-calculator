import { NumInput, TextInput } from './Field.jsx'
import { useT } from '../lib/i18n.js'
import { formatNumber } from '../lib/money.js'

export default function SettingsBar({ state, onPatch, onReset }) {
  const t = useT()

  return (
    <section className="board board--settings">
      <h2 className="board__title">{t('frame.title')}</h2>

      <div className="settings">
        <label className="set">
          <span className="set__label">{t('frame.business')}</span>
          <TextInput
            value={state.businessName}
            placeholder={t('frame.businessPlaceholder')}
            ariaLabel={t('frame.business')}
            onChange={(v) => onPatch({ businessName: v })}
          />
        </label>

        <label className="set">
          <span className="set__label">{t('frame.rate')}</span>
          <div className="set__rate">
            <NumInput
              value={state.rate}
              ariaLabel={t('frame.rate')}
              onChange={(v) => onPatch({ rate: v })}
            />
            <span className="set__unit">₺</span>
          </div>
        </label>

        <label className="set">
          <span className="set__label">{t('frame.openDays')}</span>
          <NumInput
            value={state.openDays}
            step="1"
            ariaLabel={t('frame.openDays')}
            onChange={(v) => onPatch({ openDays: v })}
          />
        </label>

        <div className="set">
          <span className="set__label">{t('frame.display')}</span>
          <div className="toggle" role="group" aria-label={t('frame.display')}>
            <button
              type="button"
              className={`toggle__opt ${state.display === 'TRY' ? 'is-on' : ''}`}
              aria-pressed={state.display === 'TRY'}
              onClick={() => onPatch({ display: 'TRY' })}
            >
              {t('frame.displayTRY')}
            </button>
            <button
              type="button"
              className={`toggle__opt ${state.display === 'EUR' ? 'is-on' : ''}`}
              aria-pressed={state.display === 'EUR'}
              onClick={() => onPatch({ display: 'EUR' })}
            >
              {t('frame.displayEUR')}
            </button>
          </div>
          <span className="set__note">
            {t('frame.rateNote', { rate: formatNumber(state.rate, { decimals: 2 }) })}
          </span>
        </div>
      </div>

      <div className="board__foot">
        <button type="button" className="ghost" onClick={onReset}>
          {t('frame.reset')}
        </button>
      </div>
    </section>
  )
}
