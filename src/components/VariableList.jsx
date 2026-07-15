import { CurrencyPick, NumInput, Pick, RemoveButton, TextInput } from './Field.jsx'
import SortableList from './SortableList.jsx'
import Help from './Help.jsx'
import { emptyVariable } from '../lib/defaults.js'
import { variableCostPerDayTRY } from '../lib/calc.js'
import { useT } from '../lib/i18n.js'
import { formatMoney } from '../lib/money.js'

/**
 * Kosten, die mitlaufen, aber nicht als Zutat je Produkt geführt werden.
 * Der Bezug entscheidet, ob der Betrag am Tag, am Monat oder am verkauften
 * Stück hängt; alles wird für die Anzeige auf einen Tageswert gebracht.
 */
export default function VariableList({ state, r, rate, display, onPatch }) {
  const t = useT()
  const rows = state.variableCosts
  const update = (id, patch) =>
    onPatch({ variableCosts: rows.map((v) => (v.id === id ? { ...v, ...patch } : v)) })

  const proTag = (v) =>
    variableCostPerDayTRY(v, rate, { openDays: r.openDays, stueckProTag: r.stueckProTag })

  const optionen = [
    { value: 'day', label: t('variable.basisDay') },
    { value: 'month', label: t('variable.basisMonth') },
    { value: 'unit', label: t('variable.basisUnit') },
  ]

  return (
    <section className="board">
      <h2 className="board__title">
        {t('variable.title')}
        <Help topic="variable" />
      </h2>
      <p className="board__hint">{t('variable.hint')}</p>

      <SortableList
        items={rows}
        groups={state.groups.variableCosts}
        onItems={(variableCosts) => onPatch({ variableCosts })}
        onGroups={(g) => onPatch({ groups: { ...state.groups, variableCosts: g } })}
        gridClass="grid--variable"
        addLabel={t('variable.add')}
        onAdd={(groupId) => onPatch({ variableCosts: [...rows, emptyVariable(groupId)] })}
        subtotal={(drin) =>
          formatMoney(drin.reduce((a, v) => a + proTag(v), 0), display, rate)
        }
        head={
          <>
            <div className="grid__head grid__head--handle" />
            <div className="grid__head">{t('variable.add')}</div>
            <div className="grid__head grid__head--num">{t('fees.amount')}</div>
            <div className="grid__head">{t('variable.basis')}</div>
            <div className="grid__head grid__head--num grid__head--drop">
              {t('variable.basisDay')}
            </div>
            <div />
          </>
        }
        renderItem={(v) => (
          <>
            <TextInput
              value={v.name}
              placeholder={t('variable.placeholder')}
              ariaLabel={t('variable.add')}
              onChange={(val) => update(v.id, { name: val })}
            />
            <div className="cell-pair">
              <NumInput
                value={v.amount}
                ariaLabel={`${v.name}`}
                onChange={(val) => update(v.id, { amount: val })}
              />
              <CurrencyPick
                value={v.currency}
                ariaLabel={`${v.name}`}
                onChange={(val) => update(v.id, { currency: val })}
              />
            </div>
            <Pick
              value={v.basis}
              options={optionen}
              ariaLabel={`${t('variable.basis')} ${v.name}`}
              onChange={(val) => update(v.id, { basis: val })}
            />
            <output className="cell-out">{formatMoney(proTag(v), display, rate)}</output>
            <RemoveButton
              onClick={() => onPatch({ variableCosts: rows.filter((x) => x.id !== v.id) })}
              label={t('list.remove', { name: v.name || t('list.removeFallback') })}
            />
          </>
        )}
      />

      <div className="board__foot board__foot--total">
        <div className="board__total">
          <span>{t('variable.perDay')}</span>
          <strong>{formatMoney(r.variableTag, display, rate)}</strong>
        </div>
      </div>
    </section>
  )
}
