// Reine Rechenfunktionen. Kein React, keine Formatierung, keine Texte.
// Alle Rückgabewerte sind TRY-Beträge (Basiswährung), außer wo anders benannt.

import { num, toTRY } from './money.js'

/**
 * Kosten einer Zutat je Portion.
 * Beispiel: 20 kg Hähnchen für 10.000 ₺ ergibt 500 ₺/kg. Aus einem kg werden
 * 5 Döner, also 100 ₺ Fleisch je Döner.
 */
export function ingredientCostTRY(ing, rate) {
  const gebinde = num(ing.packQty)
  const portionen = num(ing.perUnit)
  // Ohne Gebindemenge oder Ergiebigkeit ist der Stückpreis nicht bestimmt: 0 statt Infinity.
  if (gebinde <= 0 || portionen <= 0) return 0
  return toTRY(ing.packPrice, ing.currency, rate) / gebinde / portionen
}

/** Materialkosten je Stück: entweder aus dem Rezept gerechnet oder von Hand gesetzt. */
export function productCostTRY(p, rate) {
  if (p.costMode !== 'recipe') return toTRY(p.cost, p.currency, rate)
  return (p.ingredients ?? []).reduce((acc, ing) => acc + ingredientCostTRY(ing, rate), 0)
}

/**
 * Was eine Position den Betrieb im Monat kostet: Bruttolohn plus Lohnnebenkosten,
 * mal Anzahl. Die Nebenkosten sind wahlweise ein Anteil vom Lohn oder ein fester Betrag.
 */
export function staffCostTRY(s, rate) {
  const brutto = toTRY(s.wage, s.currency, rate)
  const nebenkosten =
    s.surchargeMode === 'amount'
      ? toTRY(s.surchargeAmount, s.currency, rate)
      : brutto * (Math.max(0, num(s.surcharge)) / 100)
  return (brutto + Math.max(0, nebenkosten)) * Math.max(0, num(s.count))
}

export function staffSurchargeTRY(s, rate) {
  const brutto = toTRY(s.wage, s.currency, rate)
  return staffCostTRY(s, rate) - brutto * Math.max(0, num(s.count))
}

/**
 * Variable Kosten auf einen Tageswert bringen. Der Bezug entscheidet:
 * "unit" hängt an der verkauften Menge und wächst mit der Auslastung,
 * "month" wird über die Öffnungstage verteilt, "day" gilt direkt.
 */
export function variableCostPerDayTRY(v, rate, { openDays, stueckProTag }) {
  const betrag = toTRY(v.amount, v.currency, rate)
  if (v.basis === 'unit') return betrag * stueckProTag
  if (v.basis === 'month') return openDays > 0 ? betrag / openDays : 0
  return betrag
}

export function feePercentTotal(fees) {
  return (fees ?? []).reduce((acc, f) => acc + Math.max(0, num(f.percent)), 0)
}

/**
 * @param {object} state  Der komplette Eingabe-Zustand der App.
 * @param {number} load   Auslastung: 1 = wie geplant, 0.6 = 60 %.
 */
export function calculate(state, load = 1) {
  const rate = num(state.rate)
  const auslastung = Math.max(0, num(load))
  const openDays = Math.max(0, num(state.openDays))

  const products = (state.products ?? []).map((p) => {
    const menge = Math.max(0, num(p.qty)) * auslastung
    const vk = toTRY(p.price, p.currency, rate)
    const ek = productCostTRY(p, rate)
    return {
      id: p.id,
      name: p.name,
      groupId: p.groupId ?? null,
      menge,
      umsatzTag: vk * menge,
      wareneinsatzTag: ek * menge,
      beitragTag: (vk - ek) * menge,
      stueckBeitrag: vk - ek,
    }
  })

  const umsatzTag = sum(products, 'umsatzTag')
  const wareneinsatzTag = sum(products, 'wareneinsatzTag')
  const stueckProTag = sum(products, 'menge')

  const variableTag = (state.variableCosts ?? []).reduce(
    (acc, v) => acc + variableCostPerDayTRY(v, rate, { openDays, stueckProTag }),
    0,
  )

  const gebuehrenProzent = feePercentTotal(state.fees)
  const gebuehrenTag = umsatzTag * (gebuehrenProzent / 100)

  const deckungsbeitragTag = umsatzTag - wareneinsatzTag - variableTag - gebuehrenTag

  const fixkostenMonat = sumAmounts(state.fixedCosts, rate)
  const personalMonat = (state.staff ?? []).reduce((acc, s) => acc + staffCostTRY(s, rate), 0)
  const personalNebenkosten = (state.staff ?? []).reduce(
    (acc, s) => acc + staffSurchargeTRY(s, rate),
    0,
  )
  const gesamtFixMonat = fixkostenMonat + personalMonat
  // Ohne Öffnungstage gibt es keinen sinnvollen Tageswert: nicht durch 0 teilen.
  const gesamtFixTag = openDays > 0 ? gesamtFixMonat / openDays : 0

  const gewinnTag = deckungsbeitragTag - gesamtFixTag
  const gewinnMonat = gewinnTag * openDays
  const gewinnJahr = gewinnMonat * 12

  const dbMarge = umsatzTag > 0 ? deckungsbeitragTag / umsatzTag : 0
  // Bei nicht-positiver Marge trägt kein noch so hoher Umsatz die Fixkosten.
  const breakEvenUmsatzTag = dbMarge > 0 ? gesamtFixTag / dbMarge : null
  const breakEvenLoad =
    breakEvenUmsatzTag !== null && umsatzTag > 0
      ? (breakEvenUmsatzTag / umsatzTag) * auslastung
      : null

  const investitionSumme = sumAmounts(state.investments, rate)
  const amortisationMonate =
    gewinnMonat > 0 && investitionSumme > 0 ? investitionSumme / gewinnMonat : null

  return {
    products,
    umsatzTag,
    umsatzMonat: umsatzTag * openDays,
    wareneinsatzTag,
    wareneinsatzMonat: wareneinsatzTag * openDays,
    variableTag,
    variableMonat: variableTag * openDays,
    gebuehrenProzent,
    gebuehrenTag,
    gebuehrenMonat: gebuehrenTag * openDays,
    stueckProTag,
    deckungsbeitragTag,
    deckungsbeitragMonat: deckungsbeitragTag * openDays,
    fixkostenMonat,
    fixkostenTag: openDays > 0 ? fixkostenMonat / openDays : 0,
    personalMonat,
    personalTag: openDays > 0 ? personalMonat / openDays : 0,
    personalNebenkosten,
    gesamtFixMonat,
    gesamtFixTag,
    gewinnTag,
    gewinnMonat,
    gewinnJahr,
    dbMarge,
    umsatzrendite: umsatzTag > 0 ? gewinnTag / umsatzTag : 0,
    breakEvenUmsatzTag,
    breakEvenLoad,
    // Wie viel Luft zwischen Plan und Nulllinie liegt: 1.45 heißt 145 % über Break-Even.
    breakEvenPuffer:
      breakEvenUmsatzTag !== null && breakEvenUmsatzTag > 0
        ? umsatzTag / breakEvenUmsatzTag - 1
        : null,
    investitionSumme,
    amortisationMonate,
    openDays,
  }
}

function sum(rows, key) {
  return rows.reduce((acc, r) => acc + r[key], 0)
}

function sumAmounts(rows, rate) {
  return (rows ?? []).reduce((acc, r) => acc + toTRY(r.amount, r.currency, rate), 0)
}
