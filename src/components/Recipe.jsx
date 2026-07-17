import { AddButton, CurrencyPick, NumInput, RemoveButton, TextInput } from './Field.jsx'
import { emptyIngredient } from '../lib/defaults.js'
import { ingredientCostTRY } from '../lib/calc.js'
import { useT } from '../lib/i18n.js'
import { formatMoney, formatNumber, num, toTRY } from '../lib/money.js'

const UNIT_CODES = ['kg', 'g', 'l', 'ml', 'piece', 'pack', 'portion']

/**
 * Zutaten sind nicht auf kg festgelegt: Stück (z.B. ein Eisbergsalat), Packung
 * oder Portion sind gleichwertige Einheiten. Die Rechnung braucht nur, dass
 * Gebindemenge und Stück je Einheit zur selben Einheit gehören, welche das ist,
 * ist ihr egal.
 */
function unitLabel(t, code) {
  return t(`recipe.unit.${code}`)
}

/**
 * Zutaten eines Produkts. Gerechnet wird über die Ergiebigkeit: Gebindepreis
 * geteilt durch Gebindemenge ergibt den Preis je Einheit, geteilt durch die
 * Portionen je Einheit die Kosten je Stück.
 */
export default function Recipe({ product, rate, display, onChange }) {
  const t = useT()
  const zutaten = product.ingredients ?? []
  const update = (id, patch) => onChange(zutaten.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  const summe = zutaten.reduce((a, i) => a + ingredientCostTRY(i, rate), 0)

  return (
    <div className="recipe">
      <div className="recipe__grid">
        <div className="grid__head">{t('recipe.ingredient')}</div>
        <div className="grid__head grid__head--num">{t('recipe.packQty')}</div>
        <div className="grid__head">{t('recipe.unit')}</div>
        <div className="grid__head grid__head--num">{t('recipe.packPrice')}</div>
        <div className="grid__head grid__head--num">{t('recipe.perUnit')}</div>
        <div className="grid__head grid__head--num">{t('recipe.cost')}</div>
        <div />

        {zutaten.map((i) => {
          const jeEinheit =
            num(i.packQty) > 0 ? toTRY(i.packPrice, i.currency, rate) / num(i.packQty) : 0
          const presetLabels = UNIT_CODES.map((code) => unitLabel(t, code))
          const istEigene = i.unit === '' || (i.unit && !presetLabels.includes(i.unit))
          return (
            <div className="recipe__row" key={i.id}>
              <TextInput
                value={i.name}
                placeholder={t('recipe.placeholder')}
                ariaLabel={t('recipe.ingredient')}
                onChange={(v) => update(i.id, { name: v })}
              />
              <NumInput
                value={i.packQty}
                ariaLabel={`${t('recipe.packQty')} ${i.name}`}
                onChange={(v) => update(i.id, { packQty: v })}
              />
              <div className="cell-pair unit-pair">
                <select
                  className="in in--pick"
                  value={istEigene ? 'custom' : i.unit || 'kg'}
                  aria-label={`${t('recipe.unitPick')} ${i.name}`}
                  onChange={(e) =>
                    update(i.id, {
                      unit: e.target.value === 'custom' ? '' : e.target.value,
                    })
                  }
                >
                  {UNIT_CODES.map((code) => (
                    <option value={unitLabel(t, code)} key={code}>
                      {unitLabel(t, code)}
                    </option>
                  ))}
                  <option value="custom">{t('recipe.unit.custom')}</option>
                </select>
                {istEigene && (
                  <TextInput
                    value={i.unit}
                    placeholder={t('recipe.unitCustomLabel')}
                    ariaLabel={`${t('recipe.unitCustomLabel')} ${i.name}`}
                    onChange={(v) => update(i.id, { unit: v })}
                  />
                )}
              </div>
              <div className="cell-pair">
                <NumInput
                  value={i.packPrice}
                  ariaLabel={`${t('recipe.packPrice')} ${i.name}`}
                  onChange={(v) => update(i.id, { packPrice: v })}
                />
                <CurrencyPick
                  value={i.currency}
                  ariaLabel={`${t('recipe.packPrice')} ${i.name}`}
                  onChange={(v) => update(i.id, { currency: v })}
                />
              </div>
              <NumInput
                value={i.perUnit}
                ariaLabel={`${t('recipe.perUnit')} ${i.name}`}
                onChange={(v) => update(i.id, { perUnit: v })}
              />
              <output className="cell-out cell-out--calc">
                {formatMoney(ingredientCostTRY(i, rate), display, rate, { decimals: 2 })}
              </output>
              <RemoveButton
                onClick={() => onChange(zutaten.filter((x) => x.id !== i.id))}
                label={t('list.remove', { name: i.name || t('recipe.ingredient') })}
              />
              <p className="recipe__note">
                {num(i.packQty) > 0 && num(i.perUnit) > 0
                  ? t('recipe.note', {
                      price: formatMoney(jeEinheit, display, rate, { decimals: 2 }),
                      unit: i.unit || t('recipe.unit'),
                      count: formatNumber(num(i.perUnit)),
                    })
                  : t('recipe.noteMissing')}
              </p>
            </div>
          )
        })}
      </div>

      <div className="recipe__foot">
        <AddButton onClick={() => onChange([...zutaten, emptyIngredient()])}>
          {t('recipe.add')}
        </AddButton>
        <div className="board__total">
          <span>{t('recipe.total', { name: product.name || t('recipe.totalFallback') })}</span>
          <strong>{formatMoney(summe, display, rate, { decimals: 2 })}</strong>
        </div>
      </div>
    </div>
  )
}
