import { AddButton, CurrencyPick, NumInput, RemoveButton, TextInput } from './Field.jsx'
import { emptyStaff } from '../lib/defaults.js'
import { staffCostTRY } from '../lib/calc.js'
import { useT } from '../lib/i18n.js'
import { formatMoney } from '../lib/money.js'

export default function StaffList({ staff, total, nebenkosten, rate, display, onChange }) {
  const t = useT()
  const update = (id, patch) => onChange(staff.map((s) => (s.id === id ? { ...s, ...patch } : s)))

  return (
    <section className="board">
      <h2 className="board__title">{t('staff.title')}</h2>
      <p className="board__hint">{t('staff.hint')}</p>

      <div className="grid grid--staff">
        <div className="grid__head">{t('staff.role')}</div>
        <div className="grid__head grid__head--num">{t('staff.count')}</div>
        <div className="grid__head grid__head--num">{t('staff.wage')}</div>
        <div className="grid__head grid__head--num">{t('staff.surcharge')}</div>
        <div className="grid__head grid__head--num grid__head--drop">{t('staff.cost')}</div>
        <div />

        {staff.map((s) => {
          const alsProzent = s.surchargeMode !== 'amount'
          return (
            <div className="grid__row" key={s.id}>
              <TextInput
                value={s.role}
                placeholder={t('staff.placeholder')}
                ariaLabel={t('staff.role')}
                onChange={(v) => update(s.id, { role: v })}
              />
              <NumInput
                value={s.count}
                step="1"
                ariaLabel={`${t('staff.count')} ${s.role}`}
                onChange={(v) => update(s.id, { count: v })}
              />
              <div className="cell-pair">
                <NumInput
                  value={s.wage}
                  ariaLabel={`${t('staff.wage')} ${s.role}`}
                  onChange={(v) => update(s.id, { wage: v })}
                />
                <CurrencyPick
                  value={s.currency}
                  ariaLabel={`${t('staff.wage')} ${s.role}`}
                  onChange={(v) => update(s.id, { currency: v })}
                />
              </div>

              <div className="cell-pair cell-pair--pct">
                {alsProzent ? (
                  <NumInput
                    value={s.surcharge}
                    ariaLabel={`${t('staff.surcharge')} ${s.role}`}
                    onChange={(v) => update(s.id, { surcharge: v })}
                  />
                ) : (
                  <NumInput
                    value={s.surchargeAmount}
                    ariaLabel={`${t('staff.surcharge')} ${s.role}`}
                    onChange={(v) => update(s.id, { surchargeAmount: v })}
                  />
                )}
                <button
                  type="button"
                  className="unit-btn"
                  title={alsProzent ? t('staff.modePercent') : t('staff.modeAmount')}
                  aria-label={alsProzent ? t('staff.modePercent') : t('staff.modeAmount')}
                  onClick={() =>
                    update(s.id, { surchargeMode: alsProzent ? 'amount' : 'percent' })
                  }
                >
                  {alsProzent ? '%' : s.currency === 'EUR' ? '€' : '₺'}
                </button>
              </div>

              <output className="cell-out">{formatMoney(staffCostTRY(s, rate), display, rate)}</output>
              <RemoveButton
                onClick={() => onChange(staff.filter((x) => x.id !== s.id))}
                label={t('list.remove', { name: s.role || t('staff.add') })}
              />
            </div>
          )
        })}
      </div>

      <div className="board__foot">
        <AddButton onClick={() => onChange([...staff, emptyStaff()])}>{t('staff.add')}</AddButton>
        <div className="board__total">
          <span>
            {t('list.sum')}
            {nebenkosten > 0 && (
              <>, {t('staff.ofWhich', { amount: formatMoney(nebenkosten, display, rate) })}</>
            )}
          </span>
          <strong>{formatMoney(total, display, rate)}</strong>
        </div>
      </div>
    </section>
  )
}
