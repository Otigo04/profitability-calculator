import Help from './Help.jsx'
import { useT } from '../lib/i18n.js'
import { formatMoney, formatNumber, formatPercent, num } from '../lib/money.js'

/**
 * Die Nulllinie: der Umsatz, ab dem der Laden sich selbst trägt. Der Balken ist
 * der geplante Umsatz, der Strich die Nulllinie. Auf einen Blick sichtbar, ob
 * der Plan darüber oder darunter liegt.
 */
export default function BreakEven({ r, state, display, rate }) {
  const t = useT()
  const be = r.breakEvenUmsatzTag
  const leitprodukt = state.products[0]

  if (be === null) {
    // Zwei sehr verschiedene Gründe für "kein Break-Even", sie brauchen verschiedene Antworten.
    const ohneUmsatz = r.umsatzTag === 0
    return (
      <section className="board board--be">
        <h2 className="board__title">
          {t('be.title')}
          <Help topic="be" align="right" />
        </h2>
        <p className={ohneUmsatz ? 'board__hint' : 'be__none'}>
          {ohneUmsatz ? t('be.noRevenue') : t('be.impossible')}
        </p>
      </section>
    )
  }

  const skalaMax = Math.max(r.umsatzTag, be) * 1.2 || 1
  const bePos = (be / skalaMax) * 100
  const planBreite = (r.umsatzTag / skalaMax) * 100
  const ueber = r.umsatzTag >= be
  const beQty = leitprodukt ? Math.max(0, num(leitprodukt.qty)) * r.breakEvenLoad : null

  return (
    <section className="board board--be">
      <h2 className="board__title">
        {t('be.title')}
        <Help topic="be" align="right" />
      </h2>
      <p className="board__hint">{t('be.hint')}</p>

      <div
        className="scale"
        role="img"
        aria-label={`${t('be.plan')} ${formatMoney(r.umsatzTag, display, rate)}, ${t('be.line')} ${formatMoney(be, display, rate)}`}
      >
        <div
          className={`scale__bar ${ueber ? 'is-profit' : 'is-loss'}`}
          style={{ width: `${planBreite}%` }}
        />
        <div className="scale__zero" style={{ left: `${bePos}%` }}>
          <span className="scale__zero-flag">0</span>
        </div>
      </div>

      <div className="scale__legend">
        <span>
          {t('be.plan')} <strong>{formatMoney(r.umsatzTag, display, rate)}</strong>
          {t('be.perDay')}
        </span>
        <span>
          {t('be.line')} <strong>{formatMoney(be, display, rate)}</strong>
          {t('be.perDay')}
        </span>
      </div>

      <div className="be__facts">
        {beQty !== null && leitprodukt?.name && (
          <p>
            {t('be.needQty', {
              qty: formatNumber(Math.ceil(beQty)),
              name: leitprodukt.name,
              planned: formatNumber(num(leitprodukt.qty)),
            })}
          </p>
        )}
        <p className={ueber ? 'is-profit' : 'is-loss'}>
          {ueber
            ? t('be.above', { pct: formatPercent(r.breakEvenPuffer, { decimals: 0 }) })
            : t('be.below', { pct: formatPercent(Math.abs(r.breakEvenPuffer), { decimals: 0 }) })}
        </p>
      </div>
    </section>
  )
}
