import { useState } from 'react'

import { CurrencyPick, NumInput, RemoveButton, TextInput } from './Field.jsx'
import Recipe from './Recipe.jsx'
import SortableList from './SortableList.jsx'
import { emptyProduct } from '../lib/defaults.js'
import { productCostTRY } from '../lib/calc.js'
import { useT } from '../lib/i18n.js'
import { formatMoney, fromTRY, num, toTRY } from '../lib/money.js'

export default function ProductTable({ state, rate, display, onPatch }) {
  const t = useT()
  const [offen, setOffen] = useState(() => new Set())
  const products = state.products

  const update = (id, patch) =>
    onPatch({ products: products.map((p) => (p.id === id ? { ...p, ...patch } : p)) })

  const toggleOffen = (id) =>
    setOffen((s) => {
      const next = new Set(s)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  /**
   * Beim Wechsel vom Rezept zur Handeingabe wandert der gerechnete Wert ins Feld,
   * damit die Zahl nicht springt und von dort weiterbearbeitet werden kann.
   */
  const setModus = (p, modus) => {
    if (modus === 'manual' && p.costMode === 'recipe') {
      const gerechnet = productCostTRY(p, rate)
      update(p.id, {
        costMode: 'manual',
        cost: Number(fromTRY(gerechnet, p.currency, rate).toFixed(2)),
      })
    } else {
      update(p.id, { costMode: modus })
      if (modus === 'recipe') setOffen((s) => new Set(s).add(p.id))
    }
  }

  const zeile = (p) => {
    const ausRezept = p.costMode === 'recipe'
    const kostenTRY = productCostTRY(p, rate)
    const menge = Math.max(0, num(p.qty))
    const umsatzTRY = toTRY(p.price, p.currency, rate) * menge
    const spanne = (toTRY(p.price, p.currency, rate) - kostenTRY) * menge
    const istOffen = offen.has(p.id)

    return (
      <>
        <TextInput
          value={p.name}
          placeholder={t('products.placeholder')}
          ariaLabel={t('products.name')}
          onChange={(v) => update(p.id, { name: v })}
        />
        <div className="cell-pair">
          <NumInput
            value={p.price}
            ariaLabel={`${t('products.price')} ${p.name}`}
            onChange={(v) => update(p.id, { price: v })}
          />
          <CurrencyPick
            value={p.currency}
            ariaLabel={`${t('products.price')} ${p.name}`}
            onChange={(v) => update(p.id, { currency: v })}
          />
        </div>

        <div className="cost-cell">
          {ausRezept ? (
            <output className="in in--num in--locked" title={t('products.recipeFrom')}>
              {formatMoney(kostenTRY, display, rate, { decimals: 2 })}
            </output>
          ) : (
            <NumInput
              value={p.cost}
              ariaLabel={`${t('products.cost')} ${p.name}`}
              onChange={(v) => update(p.id, { cost: v })}
            />
          )}
          <button
            type="button"
            className={`recipe-btn ${ausRezept ? 'is-on' : ''}`}
            aria-expanded={istOffen}
            title={ausRezept ? t('products.recipeShow') : t('products.recipeUse')}
            onClick={() => (ausRezept ? toggleOffen(p.id) : setModus(p, 'recipe'))}
          >
            {t('products.recipe')}
          </button>
        </div>

        <NumInput
          value={p.qty}
          ariaLabel={`${t('products.qty')} ${p.name}`}
          onChange={(v) => update(p.id, { qty: v })}
        />
        <div className="cell-stack">
          <span
            className="cell-sub"
            title={t('products.revenueTitle', { value: formatMoney(umsatzTRY, display, rate) })}
          >
            {formatMoney(umsatzTRY, display, rate)}
          </span>
          <output className={`cell-out ${spanne < 0 ? 'is-loss' : ''}`}>
            {formatMoney(spanne, display, rate)}
          </output>
        </div>
        <RemoveButton
          onClick={() => onPatch({ products: products.filter((x) => x.id !== p.id) })}
          label={t('list.remove', { name: p.name || t('products.name') })}
        />

        {ausRezept && istOffen && (
          <div className="recipe-wrap">
            <Recipe
              product={p}
              rate={rate}
              display={display}
              onChange={(ingredients) => update(p.id, { ingredients })}
            />
            <button type="button" className="ghost" onClick={() => setModus(p, 'manual')}>
              {t('products.manual')}
            </button>
          </div>
        )}
      </>
    )
  }

  return (
    <section className="board">
      <h2 className="board__title">{t('products.title')}</h2>
      <p className="board__hint">{t('products.hint')}</p>

      <SortableList
        items={products}
        groups={state.groups.products}
        onItems={(products) => onPatch({ products })}
        onGroups={(g) => onPatch({ groups: { ...state.groups, products: g } })}
        gridClass="grid--products"
        addLabel={t('products.add')}
        onAdd={(groupId) => onPatch({ products: [...products, emptyProduct(groupId)] })}
        subtotal={(drin) =>
          formatMoney(
            drin.reduce(
              (a, p) =>
                a +
                (toTRY(p.price, p.currency, rate) - productCostTRY(p, rate)) *
                  Math.max(0, num(p.qty)),
              0,
            ),
            display,
            rate,
          )
        }
        head={
          <>
            <div className="grid__head grid__head--handle" />
            <div className="grid__head">{t('products.name')}</div>
            <div className="grid__head grid__head--num">{t('products.price')}</div>
            <div className="grid__head grid__head--num">{t('products.cost')}</div>
            <div className="grid__head grid__head--num">{t('products.qty')}</div>
            <div className="grid__head grid__head--num grid__head--drop">{t('products.profit')}</div>
            <div />
          </>
        }
        renderItem={zeile}
      />
    </section>
  )
}
