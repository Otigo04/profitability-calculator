import { AddButton, NumInput, RemoveButton, TextInput } from './Field.jsx'
import Help from './Help.jsx'
import { emptyFee } from '../lib/defaults.js'
import { useT } from '../lib/i18n.js'
import { formatMoney, formatPercent, num } from '../lib/money.js'

/** Anteile vom Umsatz: Lieferdienst, Kartenzahlung, Franchise, Umsatzpacht. */
export default function FeeList({ fees, r, rate, display, onChange }) {
  const t = useT()
  const update = (id, patch) => onChange(fees.map((f) => (f.id === id ? { ...f, ...patch } : f)))

  return (
    <section className="board">
      <h2 className="board__title">
        {t('fees.title')}
        <Help topic="fees" />
      </h2>
      <p className="board__hint">{t('fees.hint')}</p>

      <div className="grid grid--fees">
        <div className="grid__head">{t('fees.add')}</div>
        <div className="grid__head grid__head--num">{t('fees.share')}</div>
        <div className="grid__head grid__head--num grid__head--drop">{t('fees.amount')}</div>
        <div />

        {fees.map((f) => (
          <div className="grid__row" key={f.id}>
            <TextInput
              value={f.name}
              placeholder={t('fees.placeholder')}
              ariaLabel={t('fees.add')}
              onChange={(v) => update(f.id, { name: v })}
            />
            <div className="cell-pair cell-pair--pct">
              <NumInput
                value={f.percent}
                ariaLabel={`${t('fees.share')} ${f.name}`}
                onChange={(v) => update(f.id, { percent: v })}
              />
              <span className="cell-unit">%</span>
            </div>
            <output className="cell-out">
              {formatMoney(r.umsatzTag * (Math.max(0, num(f.percent)) / 100), display, rate)}
            </output>
            <RemoveButton
              onClick={() => onChange(fees.filter((x) => x.id !== f.id))}
              label={t('list.remove', { name: f.name || t('fees.add') })}
            />
          </div>
        ))}
      </div>

      <div className="board__foot">
        <AddButton onClick={() => onChange([...fees, emptyFee()])}>{t('fees.add')}</AddButton>
        {fees.length > 0 && (
          <div className="board__total">
            <span>
              {t('fees.total')} {formatPercent(r.gebuehrenProzent / 100, { decimals: 1 })}
            </span>
            <strong>{formatMoney(r.gebuehrenTag, display, rate)}</strong>
          </div>
        )}
      </div>
    </section>
  )
}
