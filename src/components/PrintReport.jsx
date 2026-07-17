import { Fragment } from 'react'

import { calculate, ingredientCostTRY, productCostTRY, staffCostTRY, variableCostPerDayTRY } from '../lib/calc.js'
import { useT } from '../lib/i18n.js'
import { formatMoney, formatNumber, formatPercent, num, toTRY } from '../lib/money.js'

const STUETZEN = [0.6, 0.8, 1, 1.2, 1.4]

/**
 * Eigene Ansicht nur für den Druck: gesetzter Text statt Eingabefelder, keine
 * Knöpfe, keine Farbflächen. Am Bildschirm ausgeblendet.
 */
export default function PrintReport({ state, r, load }) {
  const t = useT()
  const { rate, display } = state
  const money = (v, opts) => formatMoney(v, display, rate, opts)
  const heute = new Date().toLocaleDateString(t.locale, {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
  const plan = calculate(state, 1)
  const mitRezept = state.products.filter((p) => p.costMode === 'recipe' && p.ingredients?.length > 0)
  const verlust = r.gewinnTag < 0

  return (
    <article className="print" aria-hidden="true">
      <header className="print__head">
        <h1>{state.businessName || t('app.title')}</h1>
        <p className="print__meta">
          {t('print.report', { date: heute })} · {t('print.rate', { rate: formatNumber(rate, { decimals: 2 }) })} ·{' '}
          {t('print.openDays', { days: formatNumber(state.openDays) })}
          {load !== 1 && <> · {t('print.load', { pct: formatPercent(load) })}</>}
        </p>
      </header>

      <section className={`print__hero ${verlust ? 'is-loss' : 'is-profit'}`}>
        <span className="print__hero-label">
          {verlust ? t('result.lossDay') : t('result.profitDay')}
        </span>
        <strong className="print__hero-value">{money(r.gewinnTag)}</strong>
        <span className="print__hero-sub">
          {t('result.perMonthYear', { month: money(r.gewinnMonat), year: money(r.gewinnJahr) })}
        </span>
      </section>

      <section className="print__block print__verdict">
        <h2>{t('result.ledger')}</h2>
        <table className="print__table">
          <thead>
            <tr>
              <th scope="col" />
              <th scope="col">{t('result.perDay')}</th>
              <th scope="col">{t('result.perMonth')}</th>
              <th scope="col">{t('result.perYear')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t('result.revenue')}</th>
              <td>{money(r.umsatzTag)}</td>
              <td>{money(r.umsatzMonat)}</td>
              <td>{money(r.umsatzMonat * 12)}</td>
            </tr>
            <tr>
              <th scope="row">{t('result.material')}</th>
              <td>{money(-r.wareneinsatzTag)}</td>
              <td>{money(-r.wareneinsatzMonat)}</td>
              <td>{money(-r.wareneinsatzMonat * 12)}</td>
            </tr>
            {r.variableTag !== 0 && (
              <tr>
                <th scope="row">{t('result.variable')}</th>
                <td>{money(-r.variableTag)}</td>
                <td>{money(-r.variableMonat)}</td>
                <td>{money(-r.variableMonat * 12)}</td>
              </tr>
            )}
            {r.gebuehrenTag !== 0 && (
              <tr>
                <th scope="row">
                  {t('result.fees')} ({formatPercent(r.gebuehrenProzent / 100, { decimals: 1 })})
                </th>
                <td>{money(-r.gebuehrenTag)}</td>
                <td>{money(-r.gebuehrenMonat)}</td>
                <td>{money(-r.gebuehrenMonat * 12)}</td>
              </tr>
            )}
            <tr>
              <th scope="row">{t('result.fixed')}</th>
              <td>{money(-r.fixkostenTag)}</td>
              <td>{money(-r.fixkostenMonat)}</td>
              <td>{money(-r.fixkostenMonat * 12)}</td>
            </tr>
            <tr>
              <th scope="row">{t('result.staff')}</th>
              <td>{money(-r.personalTag)}</td>
              <td>{money(-r.personalMonat)}</td>
              <td>{money(-r.personalMonat * 12)}</td>
            </tr>
            <tr className="print__total">
              <th scope="row">{t('result.profit')}</th>
              <td>{money(r.gewinnTag)}</td>
              <td>{money(r.gewinnMonat)}</td>
              <td>{money(r.gewinnJahr)}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="print__block">
        <h2>{t('be.title')}</h2>
        {plan.breakEvenUmsatzTag === null ? (
          <p>{plan.umsatzTag === 0 ? t('print.beNoRevenue') : t('print.beImpossible')}</p>
        ) : (
          <>
            <p>
              {t('print.beSentence', {
                revenue: money(plan.breakEvenUmsatzTag),
                plan: money(plan.umsatzTag),
                pct: formatPercent(Math.abs(plan.breakEvenPuffer)),
                side: plan.breakEvenPuffer >= 0 ? t('print.above') : t('print.below'),
                gross: formatPercent(plan.dbMarge, { decimals: 1 }),
                margin: formatPercent(plan.umsatzrendite, { decimals: 1 }),
              })}
            </p>
            {state.products[0]?.name && plan.breakEvenLoad !== null && (
              <p>
                {t('print.beQty', {
                  qty: formatNumber(Math.ceil(num(state.products[0].qty) * plan.breakEvenLoad)),
                  name: state.products[0].name,
                })}
              </p>
            )}
          </>
        )}
        {r.investitionSumme > 0 && (
          <p>
            {r.amortisationMonate === null
              ? t('print.investNever', { sum: money(r.investitionSumme) })
              : t('print.investSentence', {
                  sum: money(r.investitionSumme),
                  months: r.amortisationMonate.toFixed(1).replace('.', ','),
                })}
          </p>
        )}
      </section>

      <section className="print__block">
        <h2>{t('scenario.title')}</h2>
        <table className="print__table">
          <thead>
            <tr>
              <th scope="col">{t('scenario.head')}</th>
              {STUETZEN.map((s) => (
                <th scope="col" key={s}>
                  {formatPercent(s)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t('scenario.row')}</th>
              {STUETZEN.map((s) => (
                <td key={s}>{money(calculate(state, s).gewinnMonat)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </section>

      <section className="print__block">
        <h2>{t('print.assumptions')}</h2>

        <h3>{t('print.products')}</h3>
        <table className="print__table">
          <thead>
            <tr>
              <th scope="col">{t('products.name')}</th>
              <th scope="col">{t('products.price')}</th>
              <th scope="col">{t('products.cost')}</th>
              <th scope="col">{t('products.qty')}</th>
              <th scope="col">{t('result.revenue')}</th>
              <th scope="col">{t('print.grossPerDay')}</th>
            </tr>
          </thead>
          <tbody>
            {groupRows(state.products, state.groups.products).map(({ group, items }) => (
              <Fragment key={group?.id ?? 'lose'}>
                {group && (
                  <tr className="print__group">
                    <th scope="row" colSpan={6}>
                      {group.name}
                    </th>
                  </tr>
                )}
                {items.map((p) => {
                  const ek = productCostTRY(p, rate)
                  const vk = toTRY(p.price, p.currency, rate)
                  const menge = num(p.qty)
                  return (
                    <tr key={p.id}>
                      <th scope="row" className={group ? 'print__indent' : ''}>
                        {p.name}
                      </th>
                      <td>{money(vk)}</td>
                      <td>{money(ek)}</td>
                      <td>{formatNumber(menge)}</td>
                      <td>{money(vk * menge)}</td>
                      <td>{money((vk - ek) * menge)}</td>
                    </tr>
                  )
                })}
              </Fragment>
            ))}
          </tbody>
        </table>

        {mitRezept.length > 0 && (
          <>
            <h3>{t('print.ingredients')}</h3>
            <table className="print__table">
              <thead>
                <tr>
                  <th scope="col">{t('recipe.ingredient')}</th>
                  <th scope="col">{t('recipe.packQty')}</th>
                  <th scope="col">{t('recipe.packPrice')}</th>
                  <th scope="col">{t('recipe.perUnit')}</th>
                  <th scope="col">{t('recipe.cost')}</th>
                </tr>
              </thead>
              <tbody>
                {mitRezept.map((p) => (
                  <Fragment key={p.id}>
                    <tr className="print__group">
                      <th scope="row" colSpan={4}>
                        {p.name}
                      </th>
                      <td>{money(productCostTRY(p, rate))}</td>
                    </tr>
                    {p.ingredients.map((i) => (
                      <tr key={i.id}>
                        <th scope="row" className="print__indent">
                          {i.name}
                        </th>
                        <td>
                          {formatNumber(num(i.packQty), { decimals: 2 })} {i.unit}
                        </td>
                        <td>{money(toTRY(i.packPrice, i.currency, rate))}</td>
                        <td>{formatNumber(num(i.perUnit))}</td>
                        <td>{money(ingredientCostTRY(i, rate), { decimals: 2 })}</td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </>
        )}

        <div className="print__cols">
          <div>
            <h3>{t('print.fixedMonth')}</h3>
            <ListTable
              rows={state.fixedCosts}
              groups={state.groups.fixedCosts}
              value={(c) => money(toTRY(c.amount, c.currency, rate))}
              total={money(r.fixkostenMonat)}
              sumLabel={t('list.sum')}
            />
          </div>

          <div>
            <h3>{t('print.variableMonth')}</h3>
            <ListTable
              rows={state.variableCosts}
              groups={state.groups.variableCosts}
              value={(v) =>
                money(
                  variableCostPerDayTRY(v, rate, {
                    openDays: r.openDays,
                    stueckProTag: r.stueckProTag,
                  }) * r.openDays,
                )
              }
              total={money(r.variableMonat)}
              sumLabel={t('list.sum')}
            />
          </div>

          <div>
            <h3>{t('print.staffMonth')}</h3>
            <table className="print__table print__table--list">
              <tbody>
                {state.staff.map((s) => (
                  <tr key={s.id}>
                    <th scope="row">
                      {s.role} {num(s.count) > 1 && <>× {formatNumber(num(s.count))}</>}
                      {s.surchargeMode !== 'amount' && num(s.surcharge) > 0 && (
                        <span className="print__sub">
                          {' '}
                          {t('print.inclSurcharge', {
                            pct: formatNumber(num(s.surcharge), { decimals: 1 }),
                          })}
                        </span>
                      )}
                    </th>
                    <td>{money(staffCostTRY(s, rate))}</td>
                  </tr>
                ))}
                <tr className="print__total">
                  <th scope="row">{t('list.sum')}</th>
                  <td>{money(r.personalMonat)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <h3>{t('print.investTitle')}</h3>
            <ListTable
              rows={state.investments}
              groups={state.groups.investments}
              value={(i) => money(toTRY(i.amount, i.currency, rate))}
              total={money(r.investitionSumme)}
              sumLabel={t('list.sum')}
            />
          </div>
        </div>
      </section>

      <footer className="print__foot">
        {t('print.foot', {
          currency: display === 'EUR' ? t('print.currencyEUR') : t('print.currencyTRY'),
          rate: formatNumber(rate, { decimals: 2 }),
        })}
      </footer>
    </article>
  )
}

function ListTable({ rows, groups, value, total, sumLabel }) {
  return (
    <table className="print__table print__table--list">
      <tbody>
        {groupRows(rows, groups).map(({ group, items }) => (
          <Fragment key={group?.id ?? 'lose'}>
            {group && (
              <tr className="print__group">
                <th scope="row" colSpan={2}>
                  {group.name}
                </th>
              </tr>
            )}
            {items.map((row) => (
              <tr key={row.id}>
                <th scope="row" className={group ? 'print__indent' : ''}>
                  {row.name}
                </th>
                <td>{value(row)}</td>
              </tr>
            ))}
          </Fragment>
        ))}
        <tr className="print__total">
          <th scope="row">{sumLabel}</th>
          <td>{total}</td>
        </tr>
      </tbody>
    </table>
  )
}

/** Posten in Anzeigereihenfolge, nach Kategorie gebündelt. Leere Blöcke fallen weg. */
function groupRows(rows, groups) {
  const blocks = [null, ...(groups ?? [])].map((group) => ({
    group,
    items: (rows ?? []).filter((r) => (r.groupId ?? null) === (group?.id ?? null)),
  }))
  return blocks.filter((b) => b.items.length > 0)
}
