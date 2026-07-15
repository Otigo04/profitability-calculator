import Help from './Help.jsx'
import { calculate } from '../lib/calc.js'
import { useT } from '../lib/i18n.js'
import { formatMoney, formatPercent } from '../lib/money.js'

const STUETZEN = [0.6, 0.8, 1, 1.2, 1.4]

export default function ScenarioSlider({ state, load, onLoad, display, rate }) {
  const t = useT()

  return (
    <section className="board board--scenario">
      <h2 className="board__title">
        {t('scenario.title')}
        <Help topic="scenario" align="right" />
      </h2>
      <p className="board__hint">{t('scenario.hint')}</p>

      <div className="slider">
        <input
          type="range"
          min="0.2"
          max="1.6"
          step="0.05"
          value={load}
          aria-label={t('scenario.load')}
          onChange={(e) => onLoad(Number(e.target.value))}
        />
        <output className="slider__value">{formatPercent(load)}</output>
      </div>

      <div className="cases-wrap">
        <table className="cases">
          <thead>
            <tr>
              <th scope="col">{t('scenario.head')}</th>
              {STUETZEN.map((s) => (
                <th scope="col" key={s} className={s === 1 ? 'is-plan' : ''}>
                  {formatPercent(s)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t('scenario.row')}</th>
              {STUETZEN.map((s) => {
                const g = calculate(state, s).gewinnMonat
                return (
                  <td
                    key={s}
                    className={`${g < 0 ? 'is-loss' : 'is-profit'} ${s === 1 ? 'is-plan' : ''}`}
                  >
                    {formatMoney(g, display, rate)}
                  </td>
                )
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
