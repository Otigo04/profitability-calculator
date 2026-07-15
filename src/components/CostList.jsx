import { CurrencyPick, NumInput, RemoveButton, TextInput } from './Field.jsx'
import SortableList from './SortableList.jsx'
import { emptyCost } from '../lib/defaults.js'
import { useT } from '../lib/i18n.js'
import { formatMoney, toTRY } from '../lib/money.js'

/** Trägt Fixkosten und Startinvestition: beide sind Name, Betrag und Währung. */
export default function CostList({
  title,
  hint,
  rows,
  groups,
  total,
  rate,
  display,
  addLabel,
  placeholder,
  onRows,
  onGroups,
  help,
}) {
  const t = useT()
  const update = (id, patch) => onRows(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)))

  return (
    <section className="board">
      <h2 className="board__title">
        {title}
        {help}
      </h2>
      <p className="board__hint">{hint}</p>

      <SortableList
        items={rows}
        groups={groups}
        onItems={onRows}
        onGroups={onGroups}
        gridClass="grid--costs"
        addLabel={addLabel}
        onAdd={(groupId) => onRows([...rows, emptyCost(groupId)])}
        subtotal={(drin) =>
          formatMoney(
            drin.reduce((a, r) => a + toTRY(r.amount, r.currency, rate), 0),
            display,
            rate,
          )
        }
        head={null}
        renderItem={(r) => (
          <>
            <TextInput
              value={r.name}
              placeholder={placeholder}
              ariaLabel={placeholder}
              onChange={(v) => update(r.id, { name: v })}
            />
            <div className="cell-pair">
              <NumInput
                value={r.amount}
                ariaLabel={`${r.name}`}
                onChange={(v) => update(r.id, { amount: v })}
              />
              <CurrencyPick
                value={r.currency}
                ariaLabel={`${r.name}`}
                onChange={(v) => update(r.id, { currency: v })}
              />
            </div>
            <RemoveButton
              onClick={() => onRows(rows.filter((x) => x.id !== r.id))}
              label={t('list.remove', { name: r.name || t('list.removeFallback') })}
            />
          </>
        )}
      />

      <div className="board__foot board__foot--total">
        <div className="board__total">
          <span>{t('list.sum')}</span>
          <strong>{formatMoney(total, display, rate)}</strong>
        </div>
      </div>
    </section>
  )
}
