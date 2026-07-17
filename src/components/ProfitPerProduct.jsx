import { useT } from '../lib/i18n.js'
import { formatMoney, formatPercent } from '../lib/money.js'

/** Rohertrag je Produkt, vor Fixkosten. Zeigt, was den Laden trägt. */
export default function ProfitPerProduct({ r, display, rate }) {
  const t = useT()
  const rows = r.products.filter((p) => p.name || p.beitragTag)
  if (rows.length === 0) return null

  const gesamt = rows.reduce((a, p) => a + Math.max(0, p.beitragTag), 0)
  const groesster = Math.max(...rows.map((p) => Math.abs(p.beitragTag)), 1)

  return (
    <section className="board board--products">
      <h2 className="board__title">{t('bars.title')}</h2>
      <p className="board__hint">{t('bars.hint')}</p>

      <ul className="bars">
        {rows.map((p) => {
          const negativ = p.beitragTag < 0
          return (
            <li className="bar" key={p.id}>
              <span className="bar__name-wrap">
                <span className="bar__name">{p.name || t('bars.unnamed')}</span>
                <span className="bar__revenue">
                  {t('bars.revenueShort', { value: formatMoney(p.umsatzTag, display, rate) })}
                </span>
              </span>
              <span className="bar__track">
                <span
                  className={`bar__fill ${negativ ? 'is-loss' : 'is-profit'}`}
                  style={{ width: `${(Math.abs(p.beitragTag) / groesster) * 100}%` }}
                />
              </span>
              <span className="bar__value">{formatMoney(p.beitragTag, display, rate)}</span>
              <span className="bar__share">
                {gesamt > 0 && !negativ ? formatPercent(p.beitragTag / gesamt) : ''}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
