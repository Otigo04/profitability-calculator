import Help from './Help.jsx'
import { useT } from '../lib/i18n.js'
import { formatMoney, formatPercent } from '../lib/money.js'

export default function ResultPanel({ r, display, rate }) {
  const t = useT()
  const verlust = r.gewinnTag < 0
  const money = (v) => formatMoney(v, display, rate)

  return (
    <div className="result">
      <div className={`verdict ${verlust ? 'is-loss' : 'is-profit'}`}>
        <span className="verdict__label">{verlust ? t('result.lossDay') : t('result.profitDay')}</span>
        <strong className="verdict__value">{money(r.gewinnTag)}</strong>
        <span className="verdict__sub">
          {t('result.perMonthYear', { month: money(r.gewinnMonat), year: money(r.gewinnJahr) })}
        </span>
      </div>

      <div className="ledger-wrap">
        <table className="ledger">
          <thead>
          <tr>
            <th scope="col">{t('result.ledger')}</th>
            <th scope="col">{t('result.perDay')}</th>
            <th scope="col">{t('result.perMonth')}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{t('result.revenue')}</th>
            <td>{money(r.umsatzTag)}</td>
            <td>{money(r.umsatzMonat)}</td>
          </tr>
          <tr className="ledger__minus">
            <th scope="row">{t('result.material')}</th>
            <td>{money(-r.wareneinsatzTag)}</td>
            <td>{money(-r.wareneinsatzMonat)}</td>
          </tr>
          {r.variableTag !== 0 && (
            <tr className="ledger__minus">
              <th scope="row">{t('result.variable')}</th>
              <td>{money(-r.variableTag)}</td>
              <td>{money(-r.variableMonat)}</td>
            </tr>
          )}
          {r.gebuehrenTag !== 0 && (
            <tr className="ledger__minus">
              <th scope="row">{t('result.fees')}</th>
              <td>{money(-r.gebuehrenTag)}</td>
              <td>{money(-r.gebuehrenMonat)}</td>
            </tr>
          )}
          <tr className="ledger__sub">
            <th scope="row">
              {t('result.contribution')}
              <Help topic="contribution" align="right" />
            </th>
            <td>{money(r.deckungsbeitragTag)}</td>
            <td>{money(r.deckungsbeitragMonat)}</td>
          </tr>
          <tr className="ledger__minus">
            <th scope="row">{t('result.fixed')}</th>
            <td>{money(-r.fixkostenTag)}</td>
            <td>{money(-r.fixkostenMonat)}</td>
          </tr>
          <tr className="ledger__minus">
            <th scope="row">{t('result.staff')}</th>
            <td>{money(-r.personalTag)}</td>
            <td>{money(-r.personalMonat)}</td>
          </tr>
            <tr className={`ledger__total ${verlust ? 'is-loss' : 'is-profit'}`}>
              <th scope="row">{t('result.profit')}</th>
              <td>{money(r.gewinnTag)}</td>
              <td>{money(r.gewinnMonat)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <dl className="facts">
        <div className="fact">
          <dt>
            {t('result.margin')}
            <Help topic="margin" />
          </dt>
          <dd>{formatPercent(r.umsatzrendite, { decimals: 1 })}</dd>
        </div>
        <div className="fact">
          <dt>
            {t('result.grossMargin')}
            <Help topic="grossMargin" />
          </dt>
          <dd>{formatPercent(r.dbMarge, { decimals: 1 })}</dd>
        </div>
        <div className="fact">
          <dt>{t('result.investment')}</dt>
          <dd>{money(r.investitionSumme)}</dd>
        </div>
        <div className="fact">
          <dt>
            {t('result.payback')}
            <Help topic="payback" align="right" />
          </dt>
          <dd>
            {r.amortisationMonate === null
              ? t('result.paybackNever')
              : t('result.paybackMonths', {
                  months: r.amortisationMonate.toFixed(1).replace('.', ','),
                })}
          </dd>
        </div>
      </dl>
    </div>
  )
}
